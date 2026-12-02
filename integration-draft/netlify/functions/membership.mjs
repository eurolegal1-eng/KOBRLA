import { timingSafeEqual, randomUUID } from 'node:crypto';
export class Fault extends Error { constructor(status,message){super(message);this.status=status;} }
const categories=['full','associate','student','institutional'];
export const committees=['member-rights','fellowship','ethics','education','international-cooperation','community-service'];
export function validate(x,c){
 if(!x||typeof x!=='object'||Array.isArray(x))throw new Fault(400,'Invalid application');
 const allowed=['name','email','category','qualification','committee','availability','bio','terms_version','privacy_version','accepted','public_profile','marketing','language','captcha'];
 if(Object.keys(x).some(k=>!allowed.includes(k)))throw new Fault(400,'Unexpected fields');
 for(const [k,max] of [['name',150],['email',254],['qualification',1500],['availability',1000],['bio',3000]]){
  if(x[k]!==undefined&&(typeof x[k]!=='string'||x[k].length>max))throw new Fault(400,'Invalid '+k);
 }
 if(!x.name?.trim()||! /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(x.email||''))throw new Fault(400,'Name and email required');
 if(!categories.includes(x.category))throw new Fault(400,'Invalid category');
 if(x.committee&&!committees.includes(x.committee))throw new Fault(400,'Invalid committee');
 if(x.accepted!==true||x.terms_version!==c.termsVersion||x.privacy_version!==c.privacyVersion)throw new Fault(400,'Current terms and privacy acknowledgement required');
 for(const k of ['public_profile','marketing'])if(x[k]!==undefined&&typeof x[k]!=='boolean')throw new Fault(400,'Invalid consent');
 if(!['ko','en'].includes(x.language))throw new Fault(400,'Invalid language');
 const {captcha,...data}=x;return {...data,name:x.name.trim(),email:x.email.trim().toLowerCase(),public_profile:x.public_profile===true,marketing:x.marketing===true};
}
export function prorata(rate,date){
 if(!Number.isInteger(rate)||rate<0||!/^\d{4}-\d{2}-\d{2}$/.test(date))throw new Fault(400,'Invalid fee or date');
 const day=new Date(date+'T00:00:00Z');if(!Number.isFinite(+day)||day.toISOString().slice(0,10)!==date)throw new Fault(400,'Invalid date');
 const y=day.getUTCFullYear(),start=Date.UTC(y,0,1),end=Date.UTC(y+1,0,1);
 return Math.floor(rate*(end-day)/(end-start));
}
function bearer(header,secret){const a=Buffer.from(header||''),b=Buffer.from('Bearer '+secret);return Boolean(secret)&&a.length===b.length&&timingSafeEqual(a,b);}
export function makeService({config:c,store,verifyCaptcha,now=()=>new Date().toISOString()}){
 return async function(req){
  const headers={'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'};
  const result=(status,data)=>({statusCode:status,headers,body:JSON.stringify(data)});
  try{
   const h=Object.fromEntries(Object.entries(req.headers||{}).map(([k,v])=>[k.toLowerCase(),v]));
   if(!c.enabled)throw new Fault(503,'Intake is not enabled');
   const admin=req.queryStringParameters?.admin==='1';
   if(admin){
    if(!bearer(h.authorization,c.adminToken))throw new Fault(401,'Authentication required');
    if(req.httpMethod==='GET')return result(200,{applications:await store.list()});
    if(req.httpMethod!=='POST')throw new Fault(405,'Method not allowed');
    const x=JSON.parse(req.body||'{}');
    if(!['review','approve','reject'].includes(x.action)||!x.id||!x.reviewer)throw new Fault(400,'Invalid decision');
    if(x.action==='approve'&&(!c.governanceReady||!x.board_resolution||!x.qualification_checked))throw new Fault(409,'Adopted documents, Board resolution and qualification check required');
    const state=x.action==='approve'?'board_approved_notice_pending':x.action==='reject'?'rejected':'under_review';
    const row=await store.decide(x.id,{state,reviewer:String(x.reviewer).slice(0,150),resolution:String(x.board_resolution||'').slice(0,250),at:now()});
    if(!row)throw new Fault(409,'Application missing or decision already recorded');
    return result(200,{id:x.id,state,contract_effective:false});
   }
   if(req.httpMethod!=='POST')throw new Fault(405,'Method not allowed');
   if(h.origin!==c.origin)throw new Fault(403,'Invalid origin');
   if(!(h['content-type']||'').startsWith('application/json'))throw new Fault(415,'JSON required');
   if(Buffer.byteLength(req.body||'')>16000)throw new Fault(413,'Payload too large');
   const x=JSON.parse(req.body||'{}'),data=validate(x,c);
   if(!await verifyCaptcha(x.captcha))throw new Fault(400,'Verification required');
   const key=h['idempotency-key'];if(!/^[0-9a-f-]{36}$/i.test(key||''))throw new Fault(400,'Request key required');
   const row={id:randomUUID(),request_key:key,state:'submitted',data,terms_snapshot:c.termsSnapshot,privacy_snapshot:c.privacySnapshot,received_at:now(),mail_state:'receipt_pending',payment_state:'not_requested',contract_effective:false};
   await store.create(row);
   return result(201,{received:true,contract_effective:false,message:data.language==='ko'?'접수되었습니다. 가입 승인과 계약 확정은 별도로 통지됩니다.':'Received. Membership acceptance will be notified separately.'});
  }catch(e){return result(e.status|| (e instanceof SyntaxError?400:503),{error:e.status?e.message:e instanceof SyntaxError?'Invalid JSON':'Service unavailable; no success is confirmed'});}
 };
}
function envConfig(){return {enabled:process.env.INTAKE_ENABLED==='true',governanceReady:process.env.GOVERNANCE_READY==='true',origin:process.env.SITE_ORIGIN,adminToken:process.env.ADMIN_API_TOKEN,termsVersion:process.env.TERMS_VERSION,privacyVersion:process.env.PRIVACY_VERSION,termsSnapshot:process.env.TERMS_SNAPSHOT,privacySnapshot:process.env.PRIVACY_SNAPSHOT};}
function database(){
 async function call(path,method='GET',body){
  const base=process.env.SUPABASE_URL,key=process.env.SUPABASE_SERVICE_ROLE_KEY;
  if(!base||!key)throw new Fault(503,'Storage not configured');
  const r=await fetch(base+'/rest/v1/'+path,{method,headers:{apikey:key,Authorization:'Bearer '+key,'Content-Type':'application/json',Prefer:'return=representation'},body:body===undefined?undefined:JSON.stringify(body)});
  if(!r.ok)throw new Error('Storage request failed');return r.status===204?[]:await r.json();
 }
 return {create:row=>call('kobrla_applications?on_conflict=request_key','POST',row),list:()=>call('kobrla_applications?select=id,state,data,received_at,decision,mail_state,payment_state&order=received_at.desc&limit=100'),decide:async(id,decision)=>{
  if(!/^[0-9a-f-]{36}$/i.test(id))throw new Fault(400,'Invalid ID');
  const rows=await call('kobrla_applications?id=eq.'+id+'&state=in.(submitted,under_review)','PATCH',{state:decision.state,decision});return rows[0];
 }};
}
export const handler=async event=>{
 const c=envConfig();if(!c.termsVersion||!c.privacyVersion||!c.termsSnapshot||!c.privacySnapshot)c.enabled=false;
 return makeService({config:c,store:database(),verifyCaptcha:async token=>{
  if(!token||!process.env.TURNSTILE_SECRET)return false;
  const r=await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify',{method:'POST',body:new URLSearchParams({secret:process.env.TURNSTILE_SECRET,response:String(token)})});const x=await r.json();return x.success===true&&x.hostname===new URL(c.origin).hostname&&x.action==='membership';
 }})(event);
};
