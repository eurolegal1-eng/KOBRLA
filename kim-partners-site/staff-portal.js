'use strict';
(() => {
const el=id=>document.getElementById(id), show=(id,on=true)=>{el(id).hidden=!on}, status=t=>{el('status').textContent=t};
const clean=()=>{el('records').replaceChildren();el('password').value='';el('otp').value='';el('newPassword').value='';el('confirmPassword').value='';el('qr').removeAttribute('src');el('secret').textContent='';show('qr',false);show('manual',false);};
const screen=id=>{['login','recovery','mfa','dashboard'].forEach(x=>show(x,x===id));show('logout',id!=='login');};
const initialHash=new URLSearchParams(location.hash.slice(1));
const recoveryRequested=new URLSearchParams(location.search).get('mode')==='recovery';
const recoveryToken=initialHash.get('type')==='recovery' && !!initialHash.get('access_token');
let recoveryEvent=false, recoveryAllowed=false, factorId=null, role=null, busy=false, authEpoch=0;
let recoveryNotify;const recoverySignal=new Promise(resolve=>{recoveryNotify=resolve;});
if(location.protocol!=='https:'){status('HTTPS is required. Do not enter credentials. / HTTPS 연결이 필요합니다.');return;}
if(!window.supabase){status('Secure connection unavailable. Reload later; do not enter credentials.');return;}
const sb=window.supabase.createClient('https://asxbppbhvjiflqclpltb.supabase.co','sb_publishable_n9jJwsDvv-Gzs4oK2tBrVQ_GiIUnrUv',{auth:{flowType:'implicit',storage:sessionStorage,persistSession:true,autoRefreshToken:true,detectSessionInUrl:true,storageKey:'kobrla-staff-auth-v1'}});
sb.auth.onAuthStateChange((event)=>{if(event==='PASSWORD_RECOVERY'){recoveryEvent=true;recoveryNotify();}if(event==='SIGNED_OUT'){authEpoch++;clean();role=null;factorId=null;recoveryAllowed=false;screen('login');}});
function clearUrl(){history.replaceState(null,'',location.pathname);}
const run=fn=>async ev=>{if(ev)ev.preventDefault();if(busy)return;busy=true;document.querySelectorAll('button').forEach(b=>b.disabled=true);try{await fn(ev)}catch(e){authEpoch++;clean();role=null;show('dashboard',false);screen('login');status('The operation failed or was not authorised. Sign in again to restore access.');}finally{busy=false;document.querySelectorAll('button').forEach(b=>b.disabled=false);}};
async function rpc(name,args){const {data,error}=await sb.rpc(name,args);if(error)throw Error('Request failed');return data;}
async function deny(){await sb.auth.signOut({scope:'local'});clean();screen('login');status('Access denied. A designated KOBRLA staff account is required.');}
async function enter(){
const epoch=++authEpoch;clean();role=null;show('dashboard',false);
const {data:u,error:ue}=await sb.auth.getUser();if(ue||!u.user||!u.user.email_confirmed_at){await deny();return;}
const {data:a,error:ae}=await sb.auth.mfa.getAuthenticatorAssuranceLevel();if(ae)throw Error('Assurance check failed');
if(a.currentLevel!=='aal2'){
clean();screen('mfa');show('enrol',false);show('mfaForm',false);
const {data:f,error:fe}=await sb.auth.mfa.listFactors();if(fe)throw Error('Factor check failed');
const verified=f.totp.find(x=>x.status==='verified');
if(verified){factorId=verified.id;show('mfaForm');status('Enter your six-digit authenticator code.');}else{factorId=null;show('enrol');status('Set up two-factor authentication before accessing member data.');}
return;}
role=await rpc('kobrla_staff_role');if(!['administrator','secretariat','treasurer'].includes(role)){await deny();return;}
if(epoch!==authEpoch)return;clean();el('role').textContent='Access role: '+role;show('renewForm',['administrator','treasurer'].includes(role));
el('year').value=new Date().getFullYear();el('year').min=new Date().getFullYear();el('year').max=new Date().getFullYear()+1;
await load(epoch);if(epoch===authEpoch)screen('dashboard');
}
function make(tag,value){const x=document.createElement(tag);if(value!==undefined)x.textContent=String(value??'');return x}
function table(title,fields,rows,action){const wrap=make('div');wrap.className='scroll';wrap.append(make('h3',title));const tbl=make('table'),head=make('tr');fields.forEach(k=>head.append(make('th',k)));if(action)head.append(make('th','Action'));const thead=make('thead');thead.append(head);tbl.append(thead);const body=make('tbody');for(const row of rows){const tr=make('tr');fields.forEach(k=>tr.append(make('td',row[k])));if(action){const td=make('td');const node=action(row);if(node)td.append(node);tr.append(td)}body.append(tr)}tbl.append(body);wrap.append(tbl);if(!rows.length)wrap.append(make('p','No records / 기록 없음'));else if(rows.length===200)wrap.append(make('p','First 200 records only.'));return wrap}
function localDate(){const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');}
function input(type,placeholder){const x=make('input');x.type=type;x.placeholder=placeholder;x.setAttribute('aria-label',placeholder);x.required=true;return x}
function approve(row){if(row.status!=='pending')return;const f=make('form'),d=input('date','Admission date'),b=make('button','Approve');d.value=localDate();f.append(d,b);f.addEventListener('submit',run(async()=>{if(!confirm('Approve this application?'))return;await rpc('kobrla_approve',{p_id:row.id,p_date:d.value});await load();}));return f;}
function payment(row){if(Number(row.balance_due)<=0)return;const f=make('form'),a=input('number','Amount GBP'),d=input('date','Payment date'),r=input('text','Payment reference'),b=make('button','Record payment');a.min='0.01';a.max=String(Number(row.balance_due));a.step='0.01';d.value=localDate();r.maxLength=150;f.append(a,d,r,b);f.addEventListener('submit',run(async()=>{if(!f.reportValidity())return;if(!confirm('Record this received payment?'))return;await rpc('kobrla_payment',{p_subscription:row.id,p_amount:Number(a.value),p_date:d.value,p_reference:r.value});await load();}));return f;}
async function load(epoch=authEpoch){el('records').replaceChildren();status('Loading authorised records / 회원정보 조회 중');const nodes=[];const members=await rpc('kobrla_members');nodes.push(table('Members / 회원',['member_number','category','admission_date','status'],members));if(['administrator','secretariat'].includes(role)){const applications=await rpc('kobrla_applications');nodes.push(table('Applications / 신청',['full_name','email','category','status','received_at'],applications,approve))}if(['administrator','treasurer'].includes(role)){const balances=await rpc('kobrla_balances');nodes.push(table('Subscriptions / 회비',['member_id','membership_year','amount_due','amount_received','balance_due'],balances,payment))}if(epoch!==authEpoch)return;el('records').replaceChildren(...nodes);status('Verified staff session / 관리자 인증 완료');}
el('loginForm').addEventListener('submit',run(async()=>{const email=el('email').value.trim();const password=el('password').value;el('password').value='';const {error}=await sb.auth.signInWithPassword({email,password});if(error){status('Sign-in failed. Check your details or reset your password.');return;}await enter();}));
el('reset').addEventListener('click',run(async()=>{if(!el('email').reportValidity())return;const until=Number(sessionStorage.getItem('kobrla-recovery-cooldown')||0);if(Date.now()<until){status('Please wait '+Math.ceil((until-Date.now())/60000)+' minutes before requesting another reset. / 재발송 대기 중');return;}const email=el('email').value.trim();const redirectTo=new URL(location.pathname+'?mode=recovery',location.origin).href;const {error}=await sb.auth.resetPasswordForEmail(email,{redirectTo});if(error){if(error.code==='over_email_send_rate_limit'||error.code==='over_request_rate_limit'||error.status===429){sessionStorage.setItem('kobrla-recovery-cooldown',String(Date.now()+3600000));status('Email sending limit reached. Do not request another reset for at least one hour. / 이메일 발송 한도 초과: 최소 1시간 후 다시 요청하세요.');}else{status('Recovery request failed. Please contact the administrator. / 재설정 요청 실패');}return;}sessionStorage.setItem('kobrla-recovery-cooldown',String(Date.now()+60000));status('If this address is eligible, a reset email will be sent. Check spam and allow at least 60 seconds before retrying.');}));
el('recoveryForm').addEventListener('submit',run(async()=>{if(!recoveryAllowed)throw Error('No recovery');const p=el('newPassword').value;if(p.length<12||p!==el('confirmPassword').value){status('Use matching passwords with at least 12 characters.');return;}const {error}=await sb.auth.updateUser({password:p});if(error){status('Password could not be changed. Request a fresh link or complete required verification.');return;}recoveryAllowed=false;await sb.auth.signOut();clean();clearUrl();screen('login');status('Password saved. Sign in and complete two-factor authentication.');}));
el('enrol').addEventListener('click',run(async()=>{const {data,error}=await sb.auth.mfa.enroll({factorType:'totp',friendlyName:'KOBRLA '+Date.now()});if(error)throw Error('Enrol failed');factorId=data.id;if(!data.totp.qr_code.startsWith('data:image/'))throw Error('Invalid QR');el('qr').src=data.totp.qr_code;el('secret').textContent=data.totp.secret;show('qr');show('manual');show('enrol',false);show('mfaForm');status('Scan the QR code in your authenticator app and enter its six-digit code.');}));
el('mfaForm').addEventListener('submit',run(async()=>{if(!factorId)throw Error('No factor');const code=el('otp').value;el('otp').value='';const {error}=await sb.auth.mfa.challengeAndVerify({factorId,code});if(error){status('Verification failed. Enter a fresh six-digit code.');return;}await enter();}));
el('refresh').addEventListener('click',run(enter));
el('renewForm').addEventListener('submit',run(async()=>{const year=Number(el('year').value);if(!confirm('Prepare annual renewals for '+year+'?'))return;await rpc('kobrla_renew',{p_year:year});await load();}));
let idleTimer;const resetIdle=()=>{clearTimeout(idleTimer);idleTimer=setTimeout(async()=>{authEpoch++;clean();role=null;recoveryAllowed=false;screen('login');status('Session locked due to inactivity. Sign in again. / 비활동으로 세션이 잠겼습니다.');try{await sb.auth.signOut({scope:'local'});}catch{}},10*60*1000);};['pointerdown','keydown'].forEach(event=>document.addEventListener(event,resetIdle,{passive:true}));resetIdle();
el('logout').addEventListener('click',run(async()=>{await sb.auth.signOut();clean();clearUrl();screen('login');status('Signed out / 로그아웃 완료');}));
(async()=>{try{
const {data,error}=await sb.auth.getSession();
if(recoveryRequested||initialHash.get('type')==='recovery'){
clearUrl();if(recoveryToken&&!recoveryEvent)await Promise.race([recoverySignal,new Promise(resolve=>setTimeout(resolve,1500))]);const verifiedRecovery=!error&&recoveryToken&&recoveryEvent&&data.session?.access_token===initialHash.get('access_token');if(verifiedRecovery){recoveryAllowed=true;screen('recovery');status('Recovery verified. Set a new password.');}else{await sb.auth.signOut({scope:'local'});screen('login');status('Invalid or expired recovery link. Request a fresh link.');}return;
}
if(location.hash)clearUrl();if(error||!data.session){screen('login');status('Sign in using your designated KOBRLA account.');return;}await enter();
}catch(e){clean();status('Unable to verify a secure session. Please reload or contact the administrator.');screen('login');}})();
})();