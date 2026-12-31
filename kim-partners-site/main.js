document.addEventListener('DOMContentLoaded', () => {
    const originalTitle = document.title;
    const translations = {
        "UK–Korea Legal Training and Professional Exchange": "한영 법무연수 및 전문직 교류",
        "These proposed tracks are open for expressions of interest from individuals and partner institutions. Please tell us your preferred track and how you would like to participate.": "개인과 협력기관의 참여 의향을 받습니다. 희망 분야와 참여 또는 협력 방식을 알려주세요.",
        "Express interest in training or partnership": "연수 참여·협력 문의",
        "Law schools and early careers": "로스쿨과 예비 법조인",
        "Explore joint seminars, mentoring and study visits for law students and trainees.": "로스쿨 학생과 수습 법조인을 위한 공동 세미나, 멘토링 및 방문연수를 추진합니다.",
        "Lawyers and legal professionals": "변호사와 법률 전문직",
        "Develop comparative practice workshops and peer exchanges for solicitors, barristers, Korean lawyers and judicial scriveners.": "영국과 한국의 변호사 및 법무사를 대상으로 비교법 실무 워크숍과 교류를 추진합니다.",
        "Judges and prosecutors": "판사와 검사",
        "Explore court visits and professional exchanges with the relevant institutions.": "관련 기관과 법원 방문 및 판사·검사 교류를 협의합니다.",
        "Professionals and businesses": "전문직과 기업",
        "Explore UK study and business opportunities with Korean professionals, including estate agents, and with UK and Korean businesses.": "공인중개사 등 한국 전문직 및 한영 기업과 영국 연수·유학·사업 협력 기회를 모색합니다.",
        'Home': '홈',
        'About': '협회소개',
        'Membership': '회원가입',
        'Activities': '주요사업',
        'Resources': '자료실',
        'Contact': '문의',
        'Korean British Lawyers Association': '한영변호사협회',
        'Bridging Legal Excellence': '법률 전문성으로 한국과 영국을 잇습니다',
        'Join KOBRLA': 'KOBRLA 가입하기',
        'Learn More': '자세히 보기',
        'Welcome to KOBRLA': 'KOBRLA에 오신 것을 환영합니다',
        'KOBRLA is dedicated to fostering collaboration and professional growth between legal communities in the UK and Korea. We protect our members\' rights, share legal knowledge, and promote diversity and inclusion.': 'KOBRLA는 영국과 한국의 법률 공동체 간 협력과 전문적 성장을 촉진합니다. 회원의 권익을 보호하고 법률 지식을 공유하며 다양성과 포용성을 증진합니다.',
        'About Us': '협회 소개',
        'Learn about our mission, history, and organizational structure.': '협회의 사명, 비전과 조직 체계를 소개합니다.',
        'Explore membership tiers, benefits, and join our network.': '회원 유형과 혜택을 살펴보고 전문 네트워크에 참여하세요.',
        'Discover our seminars, networking events, and pro bono work.': '세미나, 네트워킹, 지역사회 법률교육 활동을 확인하세요.',
        'Latest News': '최근 소식',
        'Coming Soon': '준비 중',
        'Website Launch': '공식 홈페이지 개설',
        'Welcome to the new official website of the Korean British Lawyers Association.': '한영변호사협회 공식 홈페이지에 오신 것을 환영합니다.',
        'About KOBRLA': '한영변호사 협회 소개',
        'Our Mission & Vision': '사명과 비전',
        'Guided by our motto "Collaboratio et Pax per Legem", KOBRLA is established to achieve the following objectives (Article 4 of Articles of Association):': 'KOBRLA는 “법을 통한 협력과 평화”라는 기치 아래 다음 목적을 실현하기 위해 설립되었습니다.',
        'Facilitate exchange and networking among members.': '회원 간 교류와 전문 네트워크를 촉진합니다.',
        'Protect members\' professional legal rights and promote welfare.': '회원의 전문적 권익을 보호하고 복지를 증진합니다.',
        'Share knowledge on UK-Korea legal practices and systems.': '영국과 한국의 법률제도 및 실무 지식을 공유합니다.',
        'Provide education to enhance legal expertise.': '법률 전문성을 높이기 위한 교육을 제공합니다.',
        'Promote diversity, inclusion, and non-discrimination.': '다양성, 포용성과 차별금지를 증진합니다.',
        'Support the Korean community through pro bono activities.': '공익활동과 법률교육을 통해 한인사회를 지원합니다.',
        'Organization': '조직',
        'President': '회장',
        'Vice-Presidents': '부회장',
        'Auditors': '감사',
        'Directors': '이사',
        'Committees': '위원회',
        'Education Committee': '교육위원회',
        'Developing seminars and CPD programs.': '세미나와 전문교육 프로그램을 기획합니다.',
        'Fellowship Committee': '회원교류위원회',
        'Organizing networking and cultural events.': '네트워킹과 문화교류 행사를 운영합니다.',
        'Rights Protection Committee': '권익보호위원회',
        'Handling grievances and providing legal counsel for members.': '회원의 고충을 접수하고 권익 보호를 지원합니다.',
        'Ethics Committee': '윤리위원회',
        'Overseeing ethical compliance and disciplinary matters.': '윤리 준수와 관련 절차를 감독합니다.',
        "Int'l Cooperation Committee": '국제협력위원회',
        'Partnering with global legal organizations.': '국내외 법률·학술기관과 협력합니다.',
        'Ethics & Conduct': '윤리와 행동규범',
        'KOBRLA members are bound by a strict Code of Ethics. We uphold professionalism, integrity, and mutual respect.': 'KOBRLA 회원은 전문성, 청렴성 및 상호 존중의 원칙을 준수합니다.',
        'View Full Code of Ethics': '윤리규정 보기',
        'Join our network of legal professionals': '한영 법률 전문가 네트워크에 함께하세요',
        'Membership Types': '회원 유형',
        'Full Member (정회원)': '정회원',
        'Associate Member (준회원)': '준회원',
        'Student Member (학생회원)': '학생회원',
        'Institutional Member (기관회원)': '기관회원',
        'Korean Attorneys (Byeonhosa)': '대한민국 변호사',
        'UK Solicitors & Barristers': '영국 사무변호사 및 법정변호사',
        'CILEX Fellows': 'CILEX 회원',
        'Dual Qualified Lawyers': '복수 자격 변호사',
        'Foreign Lawyers (involved in UK-Korea work)': '한영 업무에 참여하는 외국 변호사',
        'Patent Attorneys, Accountants': '변리사 및 회계사',
        'Translators/Interpreters in legal field': '법률 전문 번역·통역인',
        'UK Law Students (LLB, BA Law)': '영국 법학과 학생',
        'GDL, LPC, BPTC, SQE Candidates': '법조자격 준비생',
        'Korean Law School Students': '한국 법학전문대학원생',
        'Trainee Solicitors & Pupil Barristers': '수습 사무변호사 및 법정변호사',
        'Law Firms': '법률사무소 및 로펌',
        'Legal Institutions': '법률·학술기관',
        'Related Organizations': '관련 기업 및 단체',
        'Member Welfare & Rights': '회원 권익과 지원',
        'Grievance System': '고충처리제도',
        'Members may raise concerns about discrimination, harassment or unfair treatment through the Association\'s contact channel. Reports will be handled with appropriate care, access controls and safeguards under the applicable grievance procedure. Please do not submit confidential client information through the general enquiry form.': '회원은 차별, 괴롭힘 또는 부당한 대우에 관한 우려를 협회 문의 채널을 통해 제기할 수 있습니다. 신고는 적용되는 고충처리 절차에 따라 적절한 주의와 접근 제한 및 보호조치를 적용하여 처리합니다. 일반 문의 양식에는 의뢰인의 비밀정보를 입력하지 마십시오.',
        'Report a Grievance →': '고충 신고하기 →',
        'Ready to Join?': '함께하시겠습니까?',
        'Apply for membership today and be part of the community.': '지금 회원으로 가입하여 한영 법률 전문가 공동체에 참여하세요.',
        'Apply Now': '가입 신청',
        'Education, Networking, and Community Service': '교육, 전문교류와 지역사회 기여',
        'Education & CPD': '법률교육 및 전문연수',
        'Regular Seminars': '정기 세미나',
        'Analysis of latest legal trends in UK and Korea. Specialized deep-dive sessions.': '영국과 한국의 최신 법률·규제 동향을 분석하고 분야별 심화 세션을 개최합니다.',
        'Continuing Professional Development': '지속적 전문역량 개발',
        'Practical workshops and online courses to maintain and enhance professional competence.': '실무 워크숍과 온라인 교육으로 회원의 전문역량을 강화합니다.',
        'Networking': '전문 네트워킹',
        'Monthly Networking Dinners: Casual gatherings for members.': '월례 네트워킹: 회원 간 교류를 위한 정기 모임입니다.',
        "Annual Gala: A formal evening celebrating the year's achievements.": '연례행사: 한 해의 성과와 협력을 함께 기념합니다.',
        'Cultural Events: Golf outings and cultural experiences for families.': '문화교류: 회원과 가족이 함께하는 다양한 교류 행사를 진행합니다.',
        'Public Interest & Pro Bono': '공익 및 지역사회 법률교육',
        'KOBRLA is committed to giving back to the community.': 'KOBRLA는 전문성을 바탕으로 지역사회에 기여합니다.',
        'Legal Clinics': '법률정보 세미나',
        'Free legal consultation sessions for the Korean community.': '한인사회를 위한 이중언어 법률정보 세미나와 안내자료를 제공합니다.',
        'Social Support': '지역사회 지원',
        'Supporting the underprivileged and promoting social justice.': '취약계층을 지원하고 공정한 법률 접근성을 증진합니다.',
        'Project Pro Bono': '공익 협력사업',
        'Collaborative pro bono projects with partner organizations.': '파트너 기관과 공익 목적의 공동 프로젝트를 추진합니다.',
        'Career Centre, Publications, and Governance': '진로지원, 간행물과 협회 운영자료',
        'Career Centre': '진로지원센터',
        'For Job Seekers': '구직자 지원',
        'Law Firm Positions': '로펌 채용정보',
        'In-house Counsel Roles': '사내변호사 채용정보',
        'Training Contracts': '트레이닝 컨트랙트 정보',
        'Student Support': '학생·청년법조인 지원',
        'SQE & Bar Course Info': 'SQE 및 Bar 과정 안내',
        'CV Writing Workshops': 'CV 및 면접 워크숍',
        'Mentoring Programs': '멘토링 프로그램',
        'Governance Documents': '협회 운영자료',
        'Articles of Association': '정관',
        'Download the full KOBRLA Constitution.': 'KOBRLA 정관을 확인하세요.',
        'Code of Ethics': '윤리규정',
        'Standards of professional conduct for members.': '회원이 준수해야 할 전문직 행동기준입니다.',
        'Download': '다운로드',
        'Privacy & Data Protection': '개인정보 및 데이터 보호',
        'KOBRLA respects your privacy. We collect data for membership management and association activities strictly in accordance with our Articles (Chapter 7).': 'KOBRLA는 개인정보를 존중하며 회원관리와 협회활동에 필요한 정보만 관련 법령과 내부 규정에 따라 처리합니다.',
        'Right to access personal data': '개인정보 열람권',
        'Right to rectification': '정정 요구권',
        'No third-party data sharing without consent': '동의 없는 제3자 제공 금지',
        'Contact Us': '문의하기',
        'Get in touch with KOBRLA': 'KOBRLA에 연락해 주세요',
        'Get in Touch': '연락처',
        'Have questions about membership, events, or our organization? Reach out to us.': '회원가입, 행사 또는 협회와의 협력에 관한 문의를 보내주세요.',
        'Email': '이메일',
        'Website': '웹사이트',
        'Social Media': '소셜미디어',
        'Send us a Message': '메시지 보내기',
        'Name': '이름',
        'Subject': '문의 유형',
        'General Inquiry': '일반 문의',
        'Membership Application': '회원가입 문의',
        'Grievance Report (Confidential)': '고충 신고(비공개)',
        'Partnership Proposal': '협력 제안',
        'Message': '메시지',
        'Send Message': '보내기',
        'Privacy choices': '개인정보 동의 선택',
        'Required:': '필수:',
        'I have read the': '다음 문서를 확인했습니다:',
        'Privacy Policy': '개인정보처리방침',
        'and agree that KOBRLA may use my information to respond to this enquiry.': '문의에 답변하기 위해 KOBRLA가 제 정보를 처리하는 데 동의합니다.',
        'Optional:': '선택:',
        'I would like to receive KOBRLA news, event invitations and professional updates. I can unsubscribe at any time.': 'KOBRLA 소식, 행사 초청 및 전문 정보를 이메일로 받겠습니다. 언제든지 수신을 철회할 수 있습니다.',
        'Please do not include unnecessary sensitive or confidential information. Submitting this form does not create a solicitor-client relationship.': '불필요한 민감정보나 비밀정보는 입력하지 마십시오. 이 양식을 제출해도 변호사와 의뢰인의 관계가 성립하지 않습니다.',
        'Legal & Privacy': '법적 고지 및 개인정보 보호',
        'Important information about using this website and your data': '웹사이트 이용 및 개인정보 처리에 관한 중요 안내',
        'Legal Notice': '법적 고지',
        'Terms of Use': '이용약관',
        'Cookie Notice': '쿠키 안내',
        'Cookie Settings': '쿠키 설정',
        'Marketing Consent': '마케팅 수신 동의',
        'Forms & Self-assessment': '문의·자가진단 양식',
        'Open Cookie Settings': '쿠키 설정 열기',
        'Legal page sections': '법적·개인정보 보호 항목',
        'Effective date:': '시행일:',
        '21 July 2026': '2026년 7월 21일',
        'Korean British Lawyers Association (“KOBRLA”) is an independent, non-profit, unincorporated association established and governed under its Constitution. It is not a company, registered charity or statutory legal regulator. It promotes legal, educational and professional cooperation between the United Kingdom and the Republic of Korea. Contact:': '한영변호사협회(“KOBRLA”)는 영국과 대한민국 간 법률·교육·전문 분야의 협력을 증진하는 독립적인 비영리 전문 네트워크입니다. 문의:',
        'Website material is general information only. It is not legal advice and does not create a solicitor-client, adviser-client or other professional relationship. KOBRLA does not guarantee that general information is complete or suitable for a particular matter. Obtain advice from an appropriately qualified and regulated professional before acting.': '이 웹사이트의 자료는 일반적인 정보 제공만을 목적으로 합니다. 법률자문이 아니며 변호사와 의뢰인, 자문인과 고객 또는 그 밖의 전문적 관계를 형성하지 않습니다. KOBRLA는 일반 정보가 완전하거나 특정 사안에 적합하다고 보장하지 않습니다. 어떤 조치를 취하기 전 적절한 자격과 규제를 받는 전문가의 자문을 받으시기 바랍니다.',
        'KOBRLA is an independent platform and does not give improper preference to any member, law firm or business. Links to external sites are provided for convenience; KOBRLA does not control or endorse their content.': 'KOBRLA는 독립적인 플랫폼이며 특정 회원, 로펌 또는 기업에 부당한 우대를 제공하지 않습니다. 외부 웹사이트 링크는 편의를 위해 제공되며, KOBRLA는 해당 사이트의 내용을 통제하거나 보증하지 않습니다.',
        'By using this website, you agree to use it lawfully and not to interfere with its security, availability or operation; submit unlawful, misleading, defamatory or infringing material; impersonate another person; or attempt unauthorised access.': '이 웹사이트를 이용함으로써 귀하는 이를 적법하게 사용하고, 보안·접근성·운영을 방해하거나, 불법·오해 유발·명예훼손·권리침해 자료를 제출하거나, 타인을 사칭하거나, 무단 접근을 시도하지 않을 것에 동의합니다.',
        'Unless otherwise stated, KOBRLA owns or is licensed to use the website content. You may download or print reasonable extracts for personal, educational and non-commercial use with attribution. Commercial republication, systematic copying or alteration requires prior written permission.': '별도의 표시가 없는 한 웹사이트 콘텐츠는 KOBRLA가 소유하거나 적법한 사용권을 보유합니다. 출처를 표시하는 경우 개인적·교육적·비상업적 목적으로 합리적인 범위의 내용을 내려받거나 인쇄할 수 있습니다. 상업적 재게시, 체계적인 복제 또는 변경에는 사전 서면 허가가 필요합니다.',
        'The website is provided on an “as available” basis. Nothing excludes liability that cannot lawfully be excluded. These terms are governed by the laws of England and Wales, and its courts have jurisdiction, subject to any mandatory consumer rights.': '이 웹사이트는 “제공 가능한 상태”를 기준으로 제공됩니다. 법률상 배제할 수 없는 책임은 어떠한 내용으로도 배제되지 않습니다. 강행적인 소비자 권리를 전제로, 본 약관은 잉글랜드 및 웨일스 법률의 적용을 받으며 해당 법원이 관할합니다.',
        'KOBRLA is the controller of personal data collected through this website. We may collect your name, contact details, organisation, professional information, enquiry or application content, consent choices, event preferences and technical form-submission data.': 'KOBRLA는 이 웹사이트를 통해 수집되는 개인정보의 컨트롤러입니다. 성명, 연락처, 소속기관, 전문 분야 정보, 문의·신청 내용, 동의 선택, 행사 선호 정보 및 양식 제출과 관련된 기술정보를 수집할 수 있습니다.',
        'How and why we use data': '개인정보 이용 목적과 방법',
        'To answer enquiries, administer membership, events and professional activities, and keep appropriate records.': '문의에 답변하고 회원, 행사 및 전문 활동을 운영하며 필요한 기록을 보관하기 위해 이용합니다.',
        'To protect the website, prevent spam and handle complaints or legal obligations.': '웹사이트를 보호하고 스팸을 방지하며 민원 또는 법적 의무를 처리하기 위해 이용합니다.',
        'To send news and event updates only where you have opted in or another lawful basis applies.': '귀하가 수신에 동의했거나 다른 적법한 근거가 있는 경우에만 소식과 행사 정보를 발송합니다.',
        'Our lawful bases may include consent, steps taken at your request, legitimate interests in operating the Association, and compliance with legal obligations. Please avoid submitting unnecessary special-category, criminal-offence or confidential client information. Where such information is necessary, we will apply an appropriate legal condition and safeguards.': '처리의 적법한 근거에는 동의, 귀하의 요청에 따른 사전 조치, 협회 운영에 관한 정당한 이익 및 법적 의무 준수가 포함될 수 있습니다. 불필요한 특별범주 개인정보, 범죄 관련 정보 또는 의뢰인의 비밀정보는 제출하지 마십시오. 이러한 정보가 필요한 경우에는 적절한 법적 요건과 보호조치를 적용합니다.',
        'Sharing, storage and retention': '공유·보관 및 보유기간',
        'Data may be processed by trusted website hosting, form, email and IT providers acting under appropriate safeguards, and by professional advisers or authorities where legally necessary. Website forms are hosted by Netlify. International transfers, if any, will use a lawful UK transfer mechanism. Enquiries are normally retained only as long as reasonably necessary for their purpose and legal or governance requirements; marketing records are kept until you unsubscribe or the data is no longer needed.': '개인정보는 적절한 보호조치 아래 업무를 수행하는 신뢰할 수 있는 웹 호스팅, 양식, 이메일 및 IT 서비스 제공자와, 법적으로 필요한 경우 전문 자문인 또는 관계기관에 의해 처리될 수 있습니다. 웹사이트 양식은 Netlify가 호스팅합니다. 국제 이전이 발생하는 경우 영국법상 적법한 이전 장치를 사용합니다. 문의 기록은 통상 그 목적과 법률·거버넌스 요건에 합리적으로 필요한 기간만 보관하며, 마케팅 기록은 수신을 철회하거나 더 이상 필요하지 않을 때까지 보관합니다.',
        'Your rights': '귀하의 권리',
        'Depending on the circumstances, you may ask for access, correction, deletion, restriction, portability, or object to processing, and may withdraw consent at any time without affecting earlier lawful processing. Email': '상황에 따라 개인정보의 열람, 정정, 삭제, 처리 제한, 이동을 요구하거나 처리에 반대할 수 있으며, 이전의 적법한 처리에 영향을 주지 않고 언제든지 동의를 철회할 수 있습니다. 이메일:',
        'You may also complain to the UK Information Commissioner’s Office at': '또한 영국 정보위원회(ICO)에 민원을 제기할 수 있습니다:',
        'Cookie Notice & Choices': '쿠키 안내 및 선택',
        'This website uses essential browser storage for language, security, form operation and your cookie choice. Essential storage cannot be disabled through our banner because it is needed to provide the service. Analytics or marketing technologies will be activated only after consent if they are introduced.': '이 웹사이트는 언어 설정, 보안, 양식 작동 및 쿠키 선택을 위해 필수 브라우저 저장기술을 사용합니다. 필수 저장기술은 서비스 제공에 필요하므로 배너에서 비활성화할 수 없습니다. 향후 분석 또는 마케팅 기술을 도입하는 경우 동의를 받은 뒤에만 활성화합니다.',
        'You can choose “Essential only” or “Accept all”, change your selection using “Cookie Settings” in the footer, and clear stored choices in your browser. Blocking essential technology may affect site functions.': '“필수 항목만” 또는 “모두 허용”을 선택할 수 있고, 풋터의 “쿠키 설정”에서 선택을 변경하거나 브라우저에서 저장된 선택을 삭제할 수 있습니다. 필수 기술을 차단하면 일부 사이트 기능에 영향을 줄 수 있습니다.',
        'Marketing consent is optional and separate from permission to answer an enquiry. Leaving it unticked does not prevent you from contacting or joining KOBRLA. If selected, KOBRLA may email news, professional updates and event invitations. Every marketing message should offer an unsubscribe method, and you may withdraw consent at any time by emailing': '마케팅 수신 동의는 선택사항이며 문의 답변을 위한 개인정보 처리 동의와 별개입니다. 선택하지 않아도 KOBRLA에 문의하거나 가입하는 데 지장이 없습니다. 동의한 경우 KOBRLA는 소식, 전문 정보 및 행사 초청을 이메일로 보낼 수 있습니다. 모든 마케팅 메시지에는 수신 거부 방법이 제공되며, 다음 이메일로 언제든지 동의를 철회할 수 있습니다:',
        'Enquiry & Self-assessment Forms': '문의 및 자가진단 양식',
        'Before an enquiry or self-assessment form can be submitted, you must confirm that you have read this policy and agree to processing necessary to respond. Marketing consent remains optional and unticked by default. Self-assessment results, if offered, are general guidance only and are not a legal opinion, eligibility decision or professional advice.': '문의 또는 자가진단 양식을 제출하기 전에 본 방침을 읽고 답변에 필요한 개인정보 처리에 동의했음을 확인해야 합니다. 마케팅 동의는 선택사항이며 기본적으로 선택되어 있지 않습니다. 자가진단 결과가 제공되는 경우에도 이는 일반적인 안내일 뿐 법률 의견, 자격 결정 또는 전문 자문이 아닙니다.',
        'Legal Status & Independence': '법적 지위와 독립성',
        'KOBRLA is an independent, non-profit, unincorporated association established and governed under its Constitution. It is not a company, registered charity or statutory legal regulator. The Association promotes UK–Korea professional cooperation, education and community engagement and does not operate as a commercial referral service for any particular firm or business.': 'KOBRLA는 정관에 따라 설립·운영되는 독립적인 비영리 비법인협회입니다. 회사나 등록 자선단체 또는 법정 법률규제기관이 아닙니다. 협회는 한영 전문협력·교육·지역사회 참여를 증진하며 특정 로펌이나 기업을 위한 상업적 소개 서비스를 운영하지 않습니다.',
        'Information published by KOBRLA is general legal information, not advice on an individual case. Any separately organised legal clinic or pro bono service must have its own appropriate professional arrangements and clear terms of engagement.': 'KOBRLA가 게시하는 내용은 일반 법률정보이며 개별 사건에 대한 법률자문이 아닙니다. 별도로 운영되는 법률상담 클리닉 또는 프로보노 서비스에는 적절한 전문직 운영체계와 명확한 위임 조건이 마련되어야 합니다.',
        'Annual Membership Fees': '연회비 안내',
        'Membership subscriptions are charged annually, not monthly. The current annual fee schedule is:': '회원 회비는 월회비가 아닌 연회비로 납부합니다. 현재 연회비표는 다음과 같습니다.',
        '£30 per year': '연 £30',
        '£20 per year': '연 £20',
        '£5 per year': '연 £5',
        "Membership applications are subject to approval under the Association's Constitution. The membership year runs from 1 January to 31 December, and annual membership renews on 1 January. For members joining part-way through the year, the first-year fee is calculated by calendar days remaining from the admission date (inclusive) to 31 December, divided by the actual number of days in that year (365 or 366), and rounded down to the nearest whole pound. The payment due date, cancellation process and any refund terms will be confirmed before payment. Members may choose to arrange a standing order after receiving verified Association bank details; a standing order is optional and is not a condition of membership. Institutional membership fees are agreed separately. Please contact us to apply; this website does not currently collect membership payments.": '회원가입은 협회 정관에 따른 승인을 거칩니다. 회원연도는 1월 1일부터 12월 31일까지이며, 매년 1월 1일 갱신됩니다. 연도 중 가입자의 첫해 회비는 가입일을 포함하여 12월 31일까지 남은 일수를 해당 연도의 총일수(365일 또는 366일)로 나누어 일할 계산하고, 소수점 이하를 절사하여 파운드 정수 금액으로 정합니다. 납부기한과 탈퇴 및 환불 조건은 결제 전에 안내합니다. 회원은 협회의 확인된 은행계좌 안내를 받은 후 자동이체(Standing Order)를 선택할 수 있으나, 이는 선택사항이며 회원가입의 필수조건이 아닙니다. 기관회원 회비는 별도로 정합니다. 가입 신청은 협회에 문의해 주십시오. 현재 이 웹사이트에서는 회비를 결제받지 않습니다.',
        'Membership category (for membership enquiries)': '회원 구분 (가입 문의 시)',
        'Not applicable / please select': '해당 없음 / 선택해 주세요',
        'Full Member — £30/year': '정회원 — 연 £30',
        'Associate Member — £20/year': '준회원 — 연 £20',
        'Student Member — £5/year': '학생회원 — 연 £5',
        'Institutional membership enquiry': '기관회원 가입 문의',
        'Unsure / eligibility enquiry': '자격 확인 문의',
        'Committee preference (if any; optional)': '희망 위원회 (있는 경우에만 선택)',
        'No preference': '희망 위원회 없음',
        'Education and mentoring': '교육 및 멘토링',
        'Networking and fellowship': '네트워킹 및 친목',
        'UK–Korea business and international cooperation': '한영 비즈니스 및 국제협력',
        'Community legal education': '커뮤니티 법률교육',
        'Legal and policy forum': '법률 및 정책 포럼',
        'Membership and welfare': '회원관리 및 복지',
        'Events and communications': '행사 및 홍보',
        'A committee preference does not guarantee appointment. Membership enquiries are subject to eligibility review and approval; no payment is taken through this form.': '희망 위원회 선택이 위원 선임을 보장하지는 않습니다. 회원가입 문의는 자격 심사 및 승인을 거치며, 이 양식에서는 회비를 결제받지 않습니다.',
        'Benefits:': '혜택:',
        'Voting rights, eligibility for office, full access to events.': '의결권, 임원 선임자격 및 전체 행사 참여권',
        'Access to seminars and networking events.': '세미나와 네트워킹 행사 참여',
        'Mentoring, career support, discounted fees.': '멘토링, 진로지원 및 참가비 할인',
        'Monthly Networking Dinners': '월례 네트워킹 모임',
        ': Casual gatherings for members.': ': 회원 간 교류를 위한 정기 모임입니다.',
        'Annual Gala': '연례행사',
        ": A formal evening celebrating the year's achievements.": ': 한 해의 성과와 협력을 함께 기념합니다.',
        'Cultural Events': '문화교류 행사',
        ': Golf outings and cultural experiences for families.': ': 회원과 가족이 함께하는 다양한 교류 행사를 진행합니다.',
        'All rights reserved.': '모든 권리 보유.',
        '© 2026 Korean British Lawyers Association. All rights reserved.': '© 2026 한영변호사협회. 모든 권리 보유.'
    };

    Object.assign(translations, {
    "Guided by our motto \"Collaboratio et Pax per Legem\", KOBRLA pursues the following objectives:": "KOBRLA는 “법을 통한 협력과 평화”라는 기치 아래 다음 목적을 추구합니다.",
    "The following areas describe the Association’s intended committee work; appointments and programmes are subject to confirmation.": "다음은 협회 위원회의 예정된 활동 분야입니다. 위원 선임 및 프로그램은 별도 확정을 거칩니다.",
    "Supporting member welfare and appropriate handling of concerns.": "회원의 권익 보호와 적절한 고충 처리를 지원합니다.",
    "KOBRLA promotes professionalism, integrity, independence and mutual respect.": "KOBRLA는 전문성, 청렴성, 독립성 및 상호 존중의 원칙을 지향합니다.",
    "Governance documents": "협회 운영자료",
    "Estimate your first-year fee": "첫해 회비 계산기",
    "Illustrative estimate only; your actual admission date and fee will be confirmed by the Association.": "참고용 예상 금액입니다. 실제 가입일과 회비는 협회에서 확정합니다.",
    "Membership category": "회원 유형",
    "Expected admission date": "예상 가입일",
    "Estimated first-year fee:": "예상 첫해 회비:",
    "Membership applications are subject to approval under the Association’s Constitution. The membership year runs from 1 January to 31 December and renews on 1 January.": "회원가입은 협회 정관에 따른 승인을 거칩니다. 회원연도는 1월 1일부터 12월 31일까지이며 매년 1월 1일 갱신됩니다.",
    "First-year fee = annual fee × calendar days remaining (including the admission date) ÷ actual days in that year (365 or 366). Discard the fractional pound; a result below £1 is £0.": "첫해 회비 = 연회비 × (가입일을 포함한 12월 31일까지의 남은 일수) ÷ 해당 연도의 총일수(365일 또는 366일). 소수점 이하를 절사하며 £1 미만이면 £0입니다.",
    "Payment due dates, cancellation and refund terms will be confirmed before payment. A standing order is optional after receiving verified Association bank details. Institutional membership fees are agreed separately. This website does not collect payments.": "납부기한, 탈퇴 및 환불 조건은 납부 전에 안내합니다. 확인된 협회 계좌 정보를 받은 뒤 자동이체(Standing Order)를 선택할 수 있습니다. 기관회원 회비는 별도 협의하며 웹사이트에서 결제받지 않습니다.",
    "Request a welfare contact →": "회원 권익 보호 담당자 연락 요청 →",
    "Members may request contact about discrimination, harassment or unfair treatment. Please use the general enquiry form only to request a suitable channel for a discussion; do not include sensitive allegations, documents or confidential client information.": "회원은 차별, 괴롭힘 또는 부당대우 관련 연락을 요청할 수 있습니다. 일반 문의 양식에는 별도 연락 요청만 남기고 민감한 신고 내용, 문서 또는 의뢰인 비밀정보는 입력하지 마십시오.",
    "These are programme areas and intended activities, not a confirmed events calendar. Dates and participation details will be announced when arrangements are confirmed.": "아래는 사업 분야와 추진 예정 활동입니다. 확정된 행사 일정은 아니며 세부 일정과 참여 방법은 확정 후 공지합니다.",
    "Community Legal Information": "지역사회 법률정보",
    "Bilingual general legal information sessions, not advice on individual cases.": "개별 사건 자문이 아닌 이중언어 일반 법률정보 세미나입니다.",
    "Public Interest & Community Education": "공익 및 지역사회 법률교육",
    "UK–Korea Cooperation": "한영 국제협력",
    "Next-generation programme": "차세대 법조인 프로그램",
    "Mentoring, career guidance and potential work experience and educational exchanges.": "멘토링, 진로지원 및 실무 경험·교육 교류 기회를 추진합니다.",
    "Business, legal and policy forum": "비즈니스·법률·정책 포럼",
    "Independent discussion of legal, regulatory and policy issues affecting UK–Korea cooperation.": "한영 협력 관련 법률·규제·정책 현안을 독립적으로 논의합니다.",
    "Discuss collaboration": "협력 문의",
    "The approved version will be made available after confirmation.": "확정된 정관은 승인 확인 후 공개할 예정입니다.",
    "The approved code will be made available after confirmation.": "승인된 윤리규정은 확정 후 공개할 예정입니다.",
    "Request information": "자료 문의",
    "KOBRLA respects your privacy. Please see our Privacy Policy for details of how information is processed.": "KOBRLA는 개인정보를 존중합니다. 자세한 개인정보 처리 내용은 개인정보처리방침을 확인하십시오.",
    "Information is shared only on an appropriate lawful basis.": "개인정보는 적절한 적법 근거가 있는 경우에만 공유됩니다.",
    "Welfare / grievance contact request": "회원 권익·고충 관련 연락 요청",
    "For welfare concerns, leave only a request for contact. Do not provide sensitive details, documents or client information.": "권익·고충 사항은 연락 요청만 남겨 주십시오. 민감한 내용, 문서 또는 의뢰인 정보는 입력하지 마십시오.",
    "If the form is unavailable, email": "양식 이용이 어려우면 이메일로 연락해 주십시오:",
    "Thank you": "감사합니다",
    "If you have just sent an enquiry, thank you for contacting KOBRLA. This page is not confirmation of membership approval or payment.": "방금 문의를 보내셨다면 KOBRLA에 연락해 주셔서 감사합니다. 이 페이지는 회원 승인이나 회비 납부 확인서가 아닙니다.",
    "If you do not receive a reply, please contact": "회신을 받지 못한 경우 다음 이메일로 연락해 주십시오:",
    "Skip to main content": "본문으로 바로가기",
    "Toggle navigation": "메뉴 열기/닫기",
    "Main navigation": "주 메뉴",
    "Language selection": "언어 선택",
    "Legal information": "법적 안내",
    "KOBRLA Logo": "한영변호사협회 로고",
    "KOBRLA Logo Small": "한영변호사협회 로고",
    "KOBRLA Members Meeting": "협회 회원 모임",
    "Professional networking event": "전문가 교류 행사",
    "Korean British Lawyers Association (“KOBRLA”) is an independent, non-profit, unincorporated association established and governed under its Constitution. It is not a company, registered charity or statutory legal regulator. It promotes legal, educational and professional cooperation between the United Kingdom and the Republic of Korea. Contact:": "한영변호사협회(“KOBRLA”)는 정관에 따라 설립·운영되는 독립적인 비영리 비법인협회입니다. 회사, 등록 자선단체 또는 법정 법률규제기관이 아닙니다. 영국과 대한민국 간 법률·교육·전문 분야의 협력을 증진합니다. 문의:"
});

    Object.assign(translations, {
        'Bridging Legal Excellence': '법률 전문성으로 한국과 영국을 잇습니다',
        'A network for UK–Korea legal professionals': '한국과 영국을 잇는 법률 전문가 네트워크',
        'Cooperation and peace through law': '법을 통한 협력과 평화'
    });
    Object.assign(translations, {
    "2027 UK–Korea Legal Training & Professional Exchange": "2027 한영 법률실무 연수 및 전문인 교류",
    "London · 7–14 February 2027 (proposed)": "런던 · 2027년 2월 7~14일(잠정)",
    "A proposed pilot programme for legal education, comparative practice, mentoring and long-term cooperation between the UK and Korea.": "한영 법률교육, 비교법 실무, 멘토링 및 장기 교류를 위한 시범 연수 프로그램입니다.",
    "Programme details": "프로그램 안내",
    "Register your interest": "참가 의향 등록",
    "Programme in development": "프로그램 준비 중",
    "All dates, visits, participation arrangements and fees are provisional. This is an expression of interest, not a confirmed booking or a request for payment.": "일정, 방문기관, 참여 조건 및 참가비는 모두 잠정적입니다. 참가 의향을 확인하는 절차이며, 참가 확정이나 결제 요청이 아닙니다.",
    "Who it is for": "참가 대상",
    "Law students and trainees": "로스쿨·법학과 학생 및 수습 법조인",
    "Students, trainees and future legal professionals interested in comparative law and professional development.": "비교법과 전문성 개발에 관심 있는 학생, 수습 법조인 및 예비 법조인.",
    "Practising legal professionals": "현직 법률전문가",
    "Lawyers and other legal professionals interested in cross-border legal practice and peer exchange.": "국경 간 법률실무와 전문가 교류에 관심 있는 변호사 및 법률전문가.",
    "Partner institutions": "협력기관",
    "Law schools, professional bodies and legal organisations interested in education, mentoring or institutional exchange.": "교육·멘토링·기관 교류에 관심 있는 로스쿨, 법조 전문단체 및 법률기관.",
    "Proposed programme outline": "잠정 프로그램 구성",
    "Sunday 7 February": "2월 7일(일)",
    "Arrival and orientation": "도착 및 오리엔테이션",
    "Monday 8 February": "2월 8일(월)",
    "Justice system and legal professions": "영국 사법제도 및 법조 직역",
    "Tuesday 9 February": "2월 9일(화)",
    "Professional regulation and qualification routes": "전문직 규제 및 법조자격 취득 과정",
    "Wednesday 10 February": "2월 10일(수)",
    "Courts, advocacy and comparative practice": "법원, 변론 및 비교법 실무",
    "Thursday 11 February": "2월 11일(목)",
    "International commercial law and legal education": "국제 기업법 및 법률교육",
    "Friday 12 February": "2월 12일(금)",
    "Dispute resolution and professional exchange": "분쟁해결 실무 및 전문가 교류",
    "Saturday 13 February": "2월 13일(토)",
    "Mentoring, comparative law discussions and networking": "멘토링, 비교법 토론 및 네트워킹",
    "Sunday 14 February": "2월 14일(일)",
    "Departure": "출국",
    "How to take part": "참여 방법",
    "Individuals": "개인 참가자",
    "Please tell us your institution, professional or student status, interests and preferred participation dates.": "소속기관, 전문직 또는 학생 여부, 관심 분야, 희망 참가 일정을 알려 주세요.",
    "Institutions": "기관 참가자",
    "Please tell us about your organisation, anticipated group size and areas of potential collaboration.": "소속기관, 예상 참가 인원 및 희망 협력 분야를 알려 주세요.",
    "Express institutional interest": "기관 참여 의향 등록",
    "Programme arrangements, participation requirements, costs and any partner involvement will be announced once confirmed. Do not book travel or send payment on the basis of this provisional outline.": "세부 운영방식, 참여요건, 참가비 및 협력기관은 확정 후 공지합니다. 본 잠정 일정만을 근거로 항공·숙박을 예약하거나 비용을 송금하지 마십시오.",
    "Legal training and exchange programme 2027": "2027 국제법률연수 및 교류 프로그램",
    "Explore the proposed London programme and express interest as an individual or institution.": "런던에서 추진하는 잠정 연수 프로그램을 살펴보고 개인 또는 기관으로 참가 의향을 등록하세요.",
    "View the 2027 programme": "2027년 연수 안내 보기",
    "Legal Training 2027": "2027 국제법률연수",
    "For legal training enquiries, please include your organisation or university, professional or student status, your interests, and whether you are enquiring on behalf of a group. Please do not send passport details or payment.": "국제법률연수 문의 시 소속기관 또는 대학, 전문직·학생 여부, 관심 분야 및 단체 참가 여부를 알려 주세요. 여권 정보나 참가비를 보내지 마십시오."
});
    Object.assign(translations, {
  "Leadership": "운영진",
  "Robert Dongsung Kim": "김동성 (Robert Dongsung Kim)",
  "Chair of KOBRLA": "한영변호사협회 회장",
  "Other officer and committee profiles will be published when their appointments and public profile details have been confirmed.": "다른 임원 및 위원회 구성원은 임명 및 공개 약력 확인 후 게시합니다.",
  "Committees and governance": "위원회 및 운영체계",
  "Learn about the Association’s governance and committee responsibilities, or enquire about contributing to its work.": "협회의 조직 및 위원회 담당 업무를 확인하고 활동 참여를 문의하세요.",
  "Association governance": "협회 운영체계",
  "Enquire about membership": "회원 가입 문의",
  "Association announcements": "협회 공지사항",
  "31 December 2026": "2026년 12월 31일",
  "2027 legal training and professional exchange": "2027 한영 법률실무 연수 및 전문인 교류",
  "The proposed London programme for 7–14 February 2027 is now available. Individual and institutional expressions of interest are invited; arrangements remain provisional.": "2027년 2월 7~14일 런던 잠정 연수 프로그램을 공개했습니다. 개인과 기관의 참가 의향을 받고 있으며 세부 일정은 잠정적입니다.",
  "View programme": "프로그램 보기",
  "Official website launch": "공식 홈페이지 개설",
  "Explore the Association’s mission, membership, activities and contact routes.": "협회 설립 목적, 회원 안내, 주요 활동 및 문의 방법을 살펴보세요.",
  "Share an update": "소식 제안",
  "Members and partner organisations may suggest relevant announcements, event reports and educational opportunities for editorial review.": "회원과 협력기관은 관련 공지, 행사 결과 및 교육 기회를 검토용으로 제안할 수 있습니다.",
  "Submit a news suggestion": "소식 제안하기",
  "Take part in UK–Korea legal cooperation": "한영 법률교류 참여",
  "Build lasting professional relationships, share expertise and develop practical experience through continued cooperation.": "지속적인 협력을 통해 전문적 관계를 형성하고 전문성을 공유하며 실무 경험을 쌓습니다.",
  "Legal professionals and mentors": "법률 전문가 및 멘토",
  "Offer mentoring, comparative-law seminars, research or peer exchange.": "멘토링, 비교법 세미나, 연구 및 전문가 교류를 제안합니다.",
  "Students and early-career professionals": "학생 및 예비 법조인",
  "Express interest in mentoring, training, research projects and career development.": "멘토링, 교육, 연구 프로젝트 및 진로 개발에 참가 의향을 등록합니다.",
  "Law schools and institutions": "로스쿨 및 협력기관",
  "Propose joint visits, workshops, educational exchanges and long-term partnerships.": "공동 방문, 워크숍, 교육교류 및 장기 협력을 제안합니다.",
  "Project proposals": "공동 프로젝트 제안",
  "Suggest a seminar, comparative-law study, public legal education or joint professional project.": "세미나, 비교법 연구, 공익 법률교육 또는 공동 전문 프로젝트를 제안합니다.",
  "How it works": "참여 절차",
  "Express interest or describe your project idea.": "참여 의향 또는 프로젝트 아이디어를 제출합니다.",
  "The Association reviews suitability and potential collaborators.": "협회가 적합성과 협력 가능성을 검토합니다.",
  "For agreed projects, participants receive a defined scope and confirmed arrangements.": "합의된 프로젝트의 범위와 참여 조건을 확정합니다.",
  "Completed projects may support future learning and development, subject to confidentiality and permissions.": "완료한 활동은 기밀유지와 공개 허용 범위에서 학습 및 전문성 개발에 활용할 수 있습니다.",
  "Expression of interest does not guarantee membership, employment, work experience or funding. Do not submit confidential client material, identification documents or payment.": "참여 의향 등록이 회원 승인, 취업, 실무 경험 또는 자금 지원을 보장하지 않습니다. 의뢰인 기밀자료, 신분증 또는 비용을 제출하지 마십시오.",
  "Join the talent network": "인재 네트워크 참여 신청",
  "Propose a project": "프로젝트 제안하기",
  "Our team": "운영진 소개",
  "Leadership and governance": "운영진 및 협회 운영체계",
  "News & updates": "뉴스 및 공지",
  "Association news and opportunities": "협회 소식 및 전문 교류 기회",
  "Legal talent & project network": "법률 인재풀 및 프로젝트 네트워크",
  "Mentoring, education and professional collaboration": "멘토링, 교육 및 전문 프로젝트 협력",
  "All news & updates": "모든 뉴스 및 공지",
  "Meet our team": "운영진 소개",
  "Explore the legal talent network": "법률 인재 네트워크 살펴보기",
  "Discover the continuing UK–Korea legal talent and project network.": "지속적인 한영 법률 인재풀 및 프로젝트 네트워크를 확인하세요.",
  "Legal Talent Network": "법률 인재풀 참여",
  "Legal Project Proposal": "공동 법률 프로젝트 제안",
  "News Suggestion": "뉴스 및 공지 제안",
  "For talent, project or news enquiries, please include your organisation or role, your idea or interests, and how you wish to contribute. Do not send confidential case information or identification documents.": "인재풀·프로젝트·뉴스 문의 시 소속 또는 역할, 관심 분야 또는 제안 내용, 희망 참여 방식을 알려 주세요. 사건 기밀정보나 신분증을 보내지 마십시오."
});
    const normalize = value => value.replace(/\s+/g, ' ').trim();
    document.documentElement.classList.add('js-enabled');
    const stored = key => { try { return localStorage.getItem(key); } catch { return null; } };
    const save = (key,value) => { try { localStorage.setItem(key,value); } catch {} };
    const textNodes = [];
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
        acceptNode(node) {
            const parent = node.parentElement;
            if (!parent || ['SCRIPT', 'STYLE'].includes(parent.tagName) || !normalize(node.nodeValue)) {
                return NodeFilter.FILTER_REJECT;
            }
            return NodeFilter.FILTER_ACCEPT;
        }
    });

    while (walker.nextNode()) {
        const node = walker.currentNode;
        textNodes.push({ node, original: node.nodeValue, key: normalize(node.nodeValue) });
    }

    const nav = document.querySelector('.nav');
    let switcher = document.querySelector('.lang-switch');
    if (!switcher && nav) {
        switcher = document.createElement('div');
        switcher.className = 'lang-switch';
        switcher.setAttribute('role', 'group');
        switcher.setAttribute('aria-label', 'Language selection');
        switcher.innerHTML = '<button class="lang-btn" type="button" data-lang="ko">한국어</button><span class="divider" aria-hidden="true">|</span><button class="lang-btn" type="button" data-lang="en">EN</button>';
        nav.appendChild(switcher);
    } else if (switcher) {
        const buttons = switcher.querySelectorAll('.lang-btn');
        if (buttons[0]) { buttons[0].dataset.lang = 'ko'; buttons[0].textContent = '한국어'; }
        if (buttons[1]) { buttons[1].dataset.lang = 'en'; buttons[1].textContent = 'EN'; }
        switcher.setAttribute('role', 'group');
        switcher.setAttribute('aria-label', 'Language selection');
    }

    const attrTranslations = [...document.querySelectorAll('[aria-label], img[alt]')].flatMap(el =>
        ['aria-label','alt'].filter(attr=>el.hasAttribute(attr)).map(attr=>[el,attr,el.getAttribute(attr)]));
    let currentLanguage = 'en';
    let refreshDynamic = () => {};
    const koreanTitles = {'index':'한영변호사협회','about':'협회소개','membership':'회원가입','activities':'주요사업','resources':'자료실','contact':'문의','legal':'법적 고지 및 개인정보 보호','thank-you':'감사합니다','training-2027':'2027 한영 법률실무 연수 및 전문인 교류','team':'운영진 소개','news':'뉴스 및 공지','talent':'법률 인재풀 및 프로젝트 네트워크'};
    const setLanguage = language => {
        language = language === 'en' ? 'en' : 'ko';
        currentLanguage = language;
        document.documentElement.lang = language;
        document.body.classList.toggle('lang-ko', language === 'ko');
        textNodes.forEach(({ node, original, key }) => {
            const translated = language === 'ko' && Object.hasOwn(translations,key) ? translations[key] : null;
            node.nodeValue = translated === null ? original : original.match(/^\s*/)[0] + translated + original.match(/\s*$/)[0];
        });
        attrTranslations.forEach(([el,attr,original]) => el.setAttribute(attr, language === 'ko' && translations[original] ? translations[original] : original));
        document.querySelectorAll('.lang-btn').forEach(button => {
            const active = button.dataset.lang === language;
            button.classList.toggle('active', active);
            button.setAttribute('aria-pressed', String(active));
        });
        const page = location.pathname.split('/').pop().replace(/\.html$/, '') || 'index';
        document.title = language === 'ko' ? (koreanTitles[page] || '한영변호사협회') + ' | KOBRLA' : originalTitle;
        save('kobrla-language', language);
        refreshDynamic();
    };

    document.querySelectorAll('.lang-btn').forEach(button => {
        button.addEventListener('click', () => setLanguage(button.dataset.lang));
    });

    setLanguage(stored('kobrla-language') || 'ko');

    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const closeMobileMenu = () => {
        if (!mobileBtn || !nav) return;
        nav.classList.remove('nav-active');
        mobileBtn.setAttribute('aria-expanded', 'false');
        const icon = mobileBtn.querySelector('i');
        if (icon) {
            icon.classList.add('fa-bars');
            icon.classList.remove('fa-times');
        }
    };

    if (mobileBtn && nav) {
        mobileBtn.setAttribute('aria-expanded', 'false');
        mobileBtn.addEventListener('click', () => {
            nav.classList.toggle('nav-active');
            mobileBtn.setAttribute('aria-expanded', String(nav.classList.contains('nav-active')));
            const icon = mobileBtn.querySelector('i');
            if (icon) {
                icon.classList.toggle('fa-bars', !nav.classList.contains('nav-active'));
                icon.classList.toggle('fa-times', nav.classList.contains('nav-active'));
            }
        });

        document.addEventListener('keydown', event => {
            if (event.key === 'Escape' && nav.classList.contains('nav-active')) { closeMobileMenu(); mobileBtn.focus(); }
        });
        nav.querySelectorAll('.nav-list a').forEach(link => {
            link.addEventListener('click', closeMobileMenu);
        });
    }

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', event => {
            const targetId = anchor.getAttribute('href');
            if (targetId === '#') return;
            closeMobileMenu();
        });
    });

    const subject = document.getElementById('subject');
    const topic = new URLSearchParams(location.search).get('topic');
    const mappedTopic = {membership:'Membership Application', welfare:'Welfare / grievance contact request', partnership:'Partnership Proposal',training:'Legal Training 2027',talent:'Legal Talent Network',project:'Legal Project Proposal',editorial:'News Suggestion'}[topic];
    if (subject && mappedTopic) subject.value = mappedTopic;
    const trainingGuidance = document.getElementById('training-guidance');
    if (subject && trainingGuidance) {
        const updateTrainingGuidance = () => {
            const active = subject.value === 'Legal Training 2027';
            trainingGuidance.hidden = !active;
            document.getElementById('message').setAttribute('aria-describedby', active ? 'training-guidance' : 'message-guidance');
        };
        subject.addEventListener('change', updateTrainingGuidance);
        updateTrainingGuidance();
    }
    const networkGuidance = document.getElementById('network-guidance');
    if (subject && networkGuidance) {
        const updateNetworkGuidance = () => {
            const active = ['Legal Talent Network','Legal Project Proposal','News Suggestion'].includes(subject.value);
            networkGuidance.hidden = !active;
            if (active) document.getElementById('message').setAttribute('aria-describedby','network-guidance');
        };
        subject.addEventListener('change',updateNetworkGuidance);updateNetworkGuidance();
    }
    const membershipCategory = document.getElementById('membership-category');
    if (subject && membershipCategory) {
        const updateRequired = () => { membershipCategory.required = subject.value === 'Membership Application'; };
        subject.addEventListener('change', updateRequired);
        updateRequired();
    }
    const feeDate = document.getElementById('admission-date');
    const feeCategory = document.getElementById('fee-category');
    const feeResult = document.getElementById('fee-result');
    const feeDays = document.getElementById('fee-days');
    const updateFee = () => {
        if (!feeDate || !feeCategory || !feeResult) return;
        const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(feeDate.value);
        if (!match || !feeDate.validity.valid) { feeResult.textContent = '—'; feeDays.textContent = ''; return; }
        const [year, month, day] = match.slice(1).map(Number);
        const start = Date.UTC(year,0,1);
        const next = Date.UTC(year+1,0,1);
        const admission = Date.UTC(year,month-1,day);
        const total = (next-start)/86400000;
        const remaining = (next-admission)/86400000;
        const fee = Math.floor(Number(feeCategory.value)*remaining/total);
        feeResult.textContent = '£'+fee;
        feeDays.textContent = currentLanguage === 'ko' ? '남은 일수: '+remaining+'일 / 총 '+total+'일' : 'Days remaining: '+remaining+' / '+total;
    };
    if (feeDate) {
        const date = new Date();
        feeDate.value = [date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-');
        feeDate.addEventListener('input',updateFee);
        feeCategory.addEventListener('change',updateFee);
        updateFee();
    }

    const cookieKey = 'kobrla-cookie-preferences';
    const cookieText = () => document.documentElement.lang === 'ko' ? {
        title: '쿠키 설정', message: '사이트 운영에 필요한 필수 저장기술을 사용합니다. 선택적 분석 쿠키는 동의한 경우에만 사용합니다.',
        essential: '필수만 허용', accept: '모두 허용', settings: '설정', save: '선택 저장', analytics: '선택적 분석 쿠키 허용', close: '닫기'
    } : {
        title: 'Cookie choices', message: 'We use essential storage to operate this site. Optional analytics cookies are used only with your consent.',
        essential: 'Essential only', accept: 'Accept all', settings: 'Settings', save: 'Save choices', analytics: 'Allow optional analytics cookies', close: 'Close'
    };
    let choiceSaved = false;
    let cookieOpener = null;
    const closeCookieModal = () => { document.querySelector('.cookie-modal')?.remove(); cookieOpener?.focus(); };
    const saveCookieChoice = analytics => {
        choiceSaved = true;
        save(cookieKey, JSON.stringify({ essential: true, analytics, updated: new Date().toISOString() }));
        document.querySelector('.cookie-consent')?.remove();
        closeCookieModal();
    };
    const openCookieSettings = () => {
        document.querySelector('.cookie-modal')?.remove();
        cookieOpener = document.activeElement;
        const text = cookieText();
        let saved = null; try { saved = JSON.parse(stored(cookieKey) || 'null'); } catch {}
        const modal = document.createElement('div');
        modal.className = 'cookie-modal';
        modal.setAttribute('role', 'dialog');
        modal.setAttribute('aria-modal', 'true');
        modal.setAttribute('aria-labelledby', 'cookie-modal-title');
        modal.innerHTML = `<div class="cookie-modal-card"><button type="button" class="cookie-close" aria-label="${text.close}">&times;</button><h2 id="cookie-modal-title">${text.title}</h2><p>${text.message}</p><label class="cookie-toggle"><input type="checkbox" disabled checked> <span>${document.documentElement.lang === 'ko' ? '필수 쿠키 및 저장기술 (항상 사용)' : 'Essential cookies and storage (always active)'}</span></label><label class="cookie-toggle"><input id="cookie-analytics" type="checkbox" ${saved?.analytics ? 'checked' : ''}> <span>${text.analytics}</span></label><div class="cookie-actions"><button type="button" class="btn btn-secondary cookie-essential">${text.essential}</button><button type="button" class="btn btn-primary cookie-save">${text.save}</button></div></div>`;
        document.body.appendChild(modal);
        modal.querySelector('.cookie-close').addEventListener('click', closeCookieModal);
        modal.addEventListener('keydown', event => {
            if (event.key === 'Escape') { event.preventDefault(); closeCookieModal(); }
            if (event.key !== 'Tab') return;
            const focusable = [...modal.querySelectorAll('button, input:not([disabled])')];
            if (event.shiftKey && document.activeElement === focusable[0]) { event.preventDefault(); focusable.at(-1).focus(); }
            else if (!event.shiftKey && document.activeElement === focusable.at(-1)) { event.preventDefault(); focusable[0].focus(); }
        });
        modal.querySelector('.cookie-essential').addEventListener('click', () => saveCookieChoice(false));
        modal.querySelector('.cookie-save').addEventListener('click', () => saveCookieChoice(modal.querySelector('#cookie-analytics').checked));
        modal.querySelector('.cookie-close').focus();
    };
    const showCookieBanner = () => {
        if (stored(cookieKey) || document.querySelector('.cookie-consent') || choiceSaved) return;
        const text = cookieText();
        const banner = document.createElement('aside');
        banner.className = 'cookie-consent';
        banner.setAttribute('aria-label', text.title);
        banner.innerHTML = `<div><strong>${text.title}</strong><p>${text.message} <a href="legal.html#cookies">${document.documentElement.lang === 'ko' ? '자세히 보기' : 'Learn more'}</a></p></div><div class="cookie-actions"><button type="button" class="btn btn-secondary cookie-essential">${text.essential}</button><button type="button" class="btn btn-secondary cookie-open-settings">${text.settings}</button><button type="button" class="btn btn-primary cookie-accept">${text.accept}</button></div>`;
        document.body.appendChild(banner);
        banner.querySelector('.cookie-essential').addEventListener('click', () => saveCookieChoice(false));
        banner.querySelector('.cookie-accept').addEventListener('click', () => saveCookieChoice(true));
        banner.querySelector('.cookie-open-settings').addEventListener('click', openCookieSettings);
    };
    document.querySelectorAll('[data-cookie-settings]').forEach(button => button.addEventListener('click', openCookieSettings));
    refreshDynamic = () => {
        updateFee();
        if (document.querySelector('.cookie-consent')) { document.querySelector('.cookie-consent').remove(); showCookieBanner(); }
    };
    showCookieBanner();
});
