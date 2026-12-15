/* =========================================================
   Yash Pandey Portfolio — "Aurora Grid" v5
   ========================================================= */
function setHTML(id,h){const e=document.getElementById(id);if(e&&typeof h==="string")e.innerHTML=h}
function setText(id,t){const e=document.getElementById(id);if(e&&typeof t==="string")e.textContent=t}
function setList(id,items){const e=document.getElementById(id);if(e&&Array.isArray(items))e.innerHTML=items.map((i,n)=>`<li data-i="${String(n+1).padStart(2,"0")}">${i}</li>`).join("")}
function setDocLang(l){document.documentElement.setAttribute("lang",l||"en")}
const reduceMotion=window.matchMedia("(prefers-reduced-motion:reduce)").matches;

const publications=[
  {type:"chapter",year:"2026",title:"Revolutionizing Consumer Experience With Digital Twins and the Metaverse",authors:"Y. Pandey, D.S. Simatupang, A.M. Widodo, P. Setiawati, R. Isad",venue:"IGI Global",doi:""},
  {type:"conference",year:"2025",title:"A Unified PV–BESS Capacity Estimation Framework for Rural Microgrids: From Equatorial Roots to Global Regions",authors:"H. Matsuo, Y. Pandey",venue:"IEEE Xplore",doi:""},
  {type:"journal",year:"2025",title:"Bridging Complexity and Accessibility: A Novel Model for PV and BESS Capacity Estimation in Rural Microgrids Near the Equatorial Region",authors:"H. Matsuo, Y. Pandey, Md I. Kabir, S. Chattopadhyay",venue:"Elsevier — e-Prime",doi:"https://doi.org/10.1016/j.prime.2025.100890"},
  {type:"chapter",year:"2025",title:"Importance of Perovskite Solar Cells in Sustainable Energy Solutions",authors:"P.K. Singh, Y. Pandey, U. Kulshrestha",venue:"De Gruyter",doi:""},
  {type:"conference",year:"2025",title:"Impact of Load Profile Variability on Optimal PV and BESS Capacities of Diesel Generator based Microgrid",authors:"Y. Pandey, H. Matsuo",venue:"JSES — Sapporo, Japan",doi:""},
  {type:"conference",year:"2025",title:"Accelerating the Global Shift to Renewable Energy: Strategic Pathways for Achieving Net-Zero Emissions",authors:"Y. Pandey, H. Matsuo, S. Chattopadhyay",venue:"Conference — Extended Abstract",doi:""},
  {type:"journal",year:"2024",title:"Advancing Sustainable Energy: Exploring New Frontiers and Opportunities in the Green Transition",authors:"N. Soni, P.K. Singh, S. Mallick, Y. Pandey, S. Tiwari, A. Mishra, A. Tiwari",venue:"Wiley — Advanced Sustainable Systems",doi:"https://doi.org/10.1002/adsu.202400160"}
];

const content={
  en:{
    docLang:"en",
    nav:{about:"About",education:"Education",experience:"Experience",skills:"Skills",research:"Research",volunteer:"Volunteer",references:"References",contact:"Contact"},
    heroEyebrow:"Ph.D. Researcher · Shizuoka University, Japan",
    heroTitle:"Yash Pandey",
    heroSubtitle:"Engineering sustainable energy solutions through hybrid renewable microgrids, AI-driven optimization, and data-driven rural electrification",
    heroCta:"Explore My Work",heroCtaScholar:"Google Scholar",
    stats:{pubs:"7",pubsL:"Publications",citations:"47",citationsL:"Citations",countries:"4",countriesL:"Countries",years:"6+",yearsL:"Years Research"},
    aboutTitle:"About Me",
    aboutText:"I am Yash Pandey, a Ph.D. student (Electrical & Electronic Engineering) at National Shizuoka University, Japan. My work focuses on hybrid renewable energy microgrids and sustainable rural electrification. I combine HOMER Pro simulations, MATLAB analysis, and regression-based modeling to deliver practical, scalable solutions for underserved communities.",
    aboutHobbies:"<strong>Hobbies:</strong> Playing Football, Poetry Writing, Guitar Playing, Novel Reading, Travelling, Photography, Cooking",
    aboutAffiliations:"<strong>Affiliations:</strong>",aboutAffiliationsList:["IAAM: International Association of Advanced Materials, Sweden."],
    aboutFreelance:"<strong>Freelance Consulting:</strong>",aboutFreelanceList:["Japan Development Private Limited, Lucknow, India.","SALA Energy Corporation, Hamamatsu, Japan.","Akamatsu Electric Company Limited, Iwata, Japan."],
    aboutAddress:"<strong>Current Address:</strong> Room No. 102, Akebono Ryo, Shizuoka University Dormitory, Shijimizuka, Hamamatsu, Shizuoka, Japan.",
    educationTitle:"Education",
    educationList:[
      "<strong>Ph.D. in Electrical & Electronic Engineering</strong><br>National University Corporation Shizuoka University, Hamamatsu, Japan<br><em>Expected Graduation:</em> September 2028<br><em>Research Topic:</em> A Dynamic Framework for Adaptive Hybrid Renewable Energy Microgrids: Integrating Socio-Economic Growth, Techno-Economic Optimization, and Resilience in Rural Electrification.",
      "<strong>Master's degree in Electrical & Electronic Engineering</strong><br>National University Corporation Shizuoka University, Hamamatsu, Japan<br><em>Graduation:</em> September 2025<br><em>Research Topic:</em> A Study of Optimal Capacity and Planning for Rural Electrification using Hybrid Microgrid Across Load Variability and Climatic Zones.<br><em>Remarks:</em> Recipient of ABP Full Scholarship (2023–2025), GPA: 2.9.",
      "<strong>Advance Diploma in Industrial Safety (ADIS)</strong><br>Regional Labour Institute, Kolkata, India — June 2022 (1st Class).",
      "<strong>B.Tech. in Electrical Engineering</strong><br>KIIT, Bhubaneswar, India — July 2020 (CGPA: 7.77).",
      "<strong>12th Standard (SSCE)</strong><br>Sir Padampat Singhania Education Centre, Kanpur — May 2016 (70%).",
      "<strong>10th Standard (SSE)</strong><br>Puranchandra Vidya Niketan, Kanpur — May 2014 (CGPA: 6.8)."
    ],
    experienceTitle:"Experience",
    experienceList:[
      "<strong>Research Assistant (RA)</strong><br>National Shizuoka University — <em>Current</em><br>Hybrid renewable energy microgrids research: HOMER Pro simulations for PV/BESS/DG sizing, GHI & load analysis, regression models, manuscript drafting. Supervisor: Prof. Hitoshi Haga.",
      "<strong>Teaching Assistant (TA)</strong><br>National Shizuoka University — Aug 2023 – Sep 2025<br>Glow Discharge and Arc Discharge lectures. Supervisor: Assoc. Prof. Hironobu Matsuo.",
      "<strong>Research Intern</strong><br>Nanhua University, Taiwan — Sep 2019 – Feb 2020 (Prof. Shin Chi Lai).",
      "<strong>Research Intern</strong><br>Asia University, Taiwan — Nov 2019 – Dec 2019 (Prof. T. Chen).",
      "<strong>Summer Intern</strong><br>TATA POWER, Odisha, India — May 2018 – Jun 2018.",
      "<strong>Research Intern</strong><br>KIIT University, India — Jun 2017 – Aug 2018 (Prof. B. B. Kar)."
    ],
    skillsTitle:"Skills",
    skillsLanguagesTitle:"Languages",skillsLanguagesList:["English","Japanese (Basic)","Hindi","Bhojpuri","Bengali","Odia"],
    skillsCoursesTitle:"Courses",skillsCoursesList:["TCS iON — Making Impactful Presentations","TCS iON — Corporate Etiquette","TCS iON — Writing an Effective Email","TCS iON — Being Prepared for Group Discussions","TCS iON — Developing Soft Skills Industry Needs","IIT Kanpur — Potential Utility of Fly Ash"],
    skillsCertificationsTitle:"Certifications",skillsCertificationsList:["VV Giri National Labour Institute — OSH Code","VV Giri — Distress Migration & Trafficking","VV Giri — Prevention of Bonded Labour","DGFASLI — Housekeeping & Cleanliness","VV Giri — Good Governance Through Labour Inspection","TATA-POWER Summer Internship","KITT FEST 2017","IIT Kanpur — Fly Ash Certificate","Texas Instruments IICDC-2019","Nanhua University — Semester Completion","ITRI Taiwan — Industry Interface","Chung Cheng University — Winter School","Nanhua University — Research Internship","NHU — Teaching (Taiwan)","Nanhua — Outstanding Life Education Award","Nanhua — New Southbound Life Education","IEEE — IoT; Graduate Member","CVC India — Integrity Pledge","Ministry of Labour (India) — No Child Labour Pledge"],
    researchTitle:"Research & Publications",researchAreasTitle:"Research Areas",
    conferencesTitle:"Conferences",conferencesList:["International Conference on Green Technology & Sustainability — Nanhua University, Taiwan.","KOSMOS — AR/VR for Industry, Kaohsiung, Taiwan.","JSES 2024 — Load Variability impacts, Sapporo City University, Japan.","9th International Congress on Arsenic in the Environment — KIIT, India."],
    volunteerTitle:"Volunteer Work",volunteerText:"ATTAC NGO: Built website content and worked as Campaign Coordinator & Social Media Manager.",
    referencesTitle:"References",referencesList:["Prof. Hitoshi Haga — Shizuoka University.","Assoc. Prof. Hironobu Matsuo — Shizuoka University.","Dr. Sushil Yadav Yamamoto — MAFF Consultant (Japan).","Prof. Satyendra Patnaik — KIIT & KISS.","Prof. (Dr.) Jyoti Prakash Maity — NCCU / KIIT.","Prof. Byomkesh Nayak — Dean, KIIT.","Prof. Congo Tak Shing CHING — NCHU.","Mr. Sanatan — Ministry of Skill Development (India)."],
    contactTitle:"Contact",contactEmail:"Email: yashpdelhi@gmail.com, yashpjapan@yahoo.com",contactInstitutionalEmail:"Institutional Email: pandey.yash.23@shizuoka.ac.jp",contactPhone:"Mobile: +81-7090976618, +91-9455918918"
  },
  ja:{docLang:"ja",nav:{about:"私について",education:"学歴",experience:"経験",skills:"スキル",research:"研究",volunteer:"ボランティア",references:"参考",contact:"連絡先"},heroEyebrow:"博士課程研究者 · 静岡大学",heroTitle:"ヤシュ・パンディ",heroSubtitle:"ハイブリッド再エネマイクログリッド・AI最適化・データ駆動型農村電化で持続可能なエネルギーを設計",heroCta:"もっと見る",heroCtaScholar:"Google Scholar",stats:{pubs:"7",pubsL:"出版物",citations:"47",citationsL:"引用",countries:"4",countriesL:"国",years:"6+",yearsL:"年の研究"},aboutTitle:"私について",aboutText:"静岡大学 電気電子工学 博士課程在籍。ハイブリッド再エネ農村電化を研究。",aboutHobbies:"<strong>趣味:</strong> サッカー・詩・ギター・読書・旅行・写真・料理",aboutAffiliations:"<strong>所属:</strong>",aboutAffiliationsList:["IAAM（スウェーデン）"],aboutFreelance:"<strong>フリーランス:</strong>",aboutFreelanceList:["Japan Development","SALA Energy","Akamatsu Electric"],aboutAddress:"<strong>現住所:</strong> 曙寮 102号室",educationTitle:"学歴",educationList:["<strong>博士</strong> — 静岡大学（2028年予定）","<strong>修士</strong> — 静岡大学（2025年・GPA 2.9）","<strong>ADIS</strong> — コルカタ（首席）","<strong>学士</strong> — KIIT（CGPA 7.77）","12年生（70%）","10年生（CGPA 6.8）"],experienceTitle:"経験",experienceList:["<strong>RA</strong> — 静岡大学","<strong>TA</strong> — 静岡大学","南華大学","亜洲大学","TATA POWER","KIIT大学"],skillsTitle:"スキル",skillsLanguagesTitle:"言語",skillsLanguagesList:["英語","日本語","ヒンディー語","ボージュプリー語","ベンガル語","オディア語"],skillsCoursesTitle:"コース",skillsCoursesList:["TCS iON 各種","IITカンプール"],skillsCertificationsTitle:"認定",skillsCertificationsList:["VV Giri","IEEE","TATA-POWER"],researchTitle:"研究と出版物",researchAreasTitle:"研究分野",conferencesTitle:"学会",conferencesList:["南華大学","KOSMOS","JSES 2024","KIIT"],volunteerTitle:"ボランティア",volunteerText:"ATTAC NGO",referencesTitle:"推薦者",referencesList:["芳賀仁志 教授","松尾弘信 准教授","Dr. S.Y. Yamamoto","Prof. Patnaik","Prof. Maity","Prof. Nayak","Prof. Ching","Mr. Sanatan"],contactTitle:"連絡先",contactEmail:"メール: yashpdelhi@gmail.com",contactInstitutionalEmail:"学内: pandey.yash.23@shizuoka.ac.jp",contactPhone:"携帯: +81-7090976618"},
  zh:{docLang:"zh",nav:{about:"关于",education:"教育",experience:"经历",skills:"技能",research:"研究",volunteer:"志愿",references:"推荐人",contact:"联系"},heroEyebrow:"博士研究员 · 静冈大学",heroTitle:"Yash Pandey",heroSubtitle:"混合可再生能源微电网、AI优化与数据驱动农村电气化",heroCta:"了解更多",heroCtaScholar:"Google Scholar",stats:{pubs:"7",pubsL:"出版物",citations:"47",citationsL:"引用",countries:"4",countriesL:"国家",years:"6+",yearsL:"年研究"},aboutTitle:"关于我",aboutText:"静冈大学电气工程博士生，研究混合微电网与农村电气化。",aboutHobbies:"<strong>爱好:</strong> 足球·诗·吉他·小说·旅行·摄影·烹饪",aboutAffiliations:"<strong>隶属:</strong>",aboutAffiliationsList:["IAAM"],aboutFreelance:"<strong>自由咨询:</strong>",aboutFreelanceList:["Japan Development","SALA Energy","Akamatsu Electric"],aboutAddress:"<strong>地址:</strong> 曙宿舍102室",educationTitle:"教育",educationList:["<strong>博士</strong> — 静冈大学","<strong>硕士</strong> — 静冈大学（GPA 2.9）","<strong>ADIS</strong>","<strong>学士</strong> — KIIT","12年级","10年级"],experienceTitle:"经历",experienceList:["<strong>RA</strong>","<strong>TA</strong>","南华大学","亚洲大学","TATA POWER","KIIT"],skillsTitle:"技能",skillsLanguagesTitle:"语言",skillsLanguagesList:["英语","日语","印地语","博杰普尔语","孟加拉语","奥里亚语"],skillsCoursesTitle:"课程",skillsCoursesList:["TCS iON","IIT坎普尔"],skillsCertificationsTitle:"认证",skillsCertificationsList:["VV Giri","IEEE","TATA-POWER"],researchTitle:"研究与出版",researchAreasTitle:"研究领域",conferencesTitle:"会议",conferencesList:["南华大学","KOSMOS","JSES 2024","KIIT"],volunteerTitle:"志愿",volunteerText:"ATTAC NGO",referencesTitle:"推荐人",referencesList:["Haga教授","Matsuo副教授","Dr. Yamamoto","Prof. Patnaik","Prof. Maity","Prof. Nayak","Prof. Ching","Mr. Sanatan"],contactTitle:"联系",contactEmail:"邮箱: yashpdelhi@gmail.com",contactInstitutionalEmail:"pandey.yash.23@shizuoka.ac.jp",contactPhone:"+81-7090976618"},
  hi:{docLang:"hi",nav:{about:"मेरे बारे में",education:"शिक्षा",experience:"अनुभव",skills:"कौशल",research:"अनुसंधान",volunteer:"स्वयंसेवा",references:"संदर्भ",contact:"संपर्क"},heroEyebrow:"पीएचडी शोधकर्ता · शिज़ुओका विश्वविद्यालय",heroTitle:"यश पांडे",heroSubtitle:"हाइब्रिड नवीकरणीय माइक्रोग्रिड, AI अनुकूलन व डेटा-संचालित ग्रामीण विद्युतीकरण",heroCta:"देखें",heroCtaScholar:"Google Scholar",stats:{pubs:"7",pubsL:"प्रकाशन",citations:"47",citationsL:"उद्धरण",countries:"4",countriesL:"देश",years:"6+",yearsL:"वर्ष अनुसंधान"},aboutTitle:"मेरे बारे में",aboutText:"शिज़ुओका विश्वविद्यालय में इलेक्ट्रिकल इंजीनियरिंग का पीएचडी छात्र।",aboutHobbies:"<strong>शौक:</strong> फ़ुटबॉल·कविता·गिटार·यात्रा·फ़ोटोग्राफ़ी·कुकिंग",aboutAffiliations:"<strong>संबद्धता:</strong>",aboutAffiliationsList:["IAAM"],aboutFreelance:"<strong>फ्रीलांस:</strong>",aboutFreelanceList:["Japan Development","SALA Energy","Akamatsu Electric"],aboutAddress:"<strong>पता:</strong> अकेबोनो 102",educationTitle:"शिक्षा",educationList:["<strong>पीएचडी</strong> — शिज़ुओका","<strong>मास्टर</strong> — शिज़ुओका (GPA 2.9)","<strong>ADIS</strong>","<strong>B.Tech</strong> — KIIT","12वीं (70%)","10वीं"],experienceTitle:"अनुभव",experienceList:["<strong>RA</strong>","<strong>TA</strong>","नानहुआ","एशिया यूनि.","TATA POWER","KIIT"],skillsTitle:"कौशल",skillsLanguagesTitle:"भाषाएँ",skillsLanguagesList:["अंग्रेज़ी","जापानी","हिंदी","भोजपुरी","बंगाली","ओड़िया"],skillsCoursesTitle:"पाठ्यक्रम",skillsCoursesList:["TCS iON","IIT कानपुर"],skillsCertificationsTitle:"प्रमाणपत्र",skillsCertificationsList:["VV Giri","IEEE","TATA-POWER"],researchTitle:"अनुसंधान व प्रकाशन",researchAreasTitle:"अनुसंधान क्षेत्र",conferencesTitle:"सम्मेलन",conferencesList:["नानहुआ","KOSMOS","JSES 2024","KIIT"],volunteerTitle:"स्वयंसेवा",volunteerText:"ATTAC NGO",referencesTitle:"संदर्भ",referencesList:["Prof. Haga","Prof. Matsuo","Dr. Yamamoto","Prof. Patnaik","Prof. Maity","Prof. Nayak","Prof. Ching","Mr. Sanatan"],contactTitle:"संपर्क",contactEmail:"Email: yashpdelhi@gmail.com",contactInstitutionalEmail:"pandey.yash.23@shizuoka.ac.jp",contactPhone:"+81-7090976618"},
  ko:{docLang:"ko",nav:{about:"소개",education:"학력",experience:"경력",skills:"기술",research:"연구",volunteer:"봉사",references:"추천인",contact:"연락처"},heroEyebrow:"박사과정 · 시즈오카대학교",heroTitle:"야시 판데이",heroSubtitle:"하이브리드 재생에너지 마이크로그리드·AI 최적화·데이터 기반 농촌 전력화",heroCta:"보러가기",heroCtaScholar:"Google Scholar",stats:{pubs:"7",pubsL:"출판물",citations:"47",citationsL:"인용",countries:"4",countriesL:"국가",years:"6+",yearsL:"연구 경력"},aboutTitle:"소개",aboutText:"시즈오카대학교 전기공학 박사과정생.",aboutHobbies:"<strong>취미:</strong> 축구·시·기타·여행·사진·요리",aboutAffiliations:"<strong>소속:</strong>",aboutAffiliationsList:["IAAM"],aboutFreelance:"<strong>프리랜스:</strong>",aboutFreelanceList:["Japan Development","SALA Energy","Akamatsu Electric"],aboutAddress:"<strong>주소:</strong> 아케보노 102호",educationTitle:"학력",educationList:["<strong>박사</strong> — 시즈오카대","<strong>석사</strong> — 시즈오카대 (GPA 2.9)","<strong>ADIS</strong>","<strong>학사</strong> — KIIT","12학년","10학년"],experienceTitle:"경력",experienceList:["<strong>RA</strong>","<strong>TA</strong>","난화대","아시아대","TATA POWER","KIIT"],skillsTitle:"기술",skillsLanguagesTitle:"언어",skillsLanguagesList:["영어","일본어","힌디어","보즈푸리어","벵골어","오리아어"],skillsCoursesTitle:"과정",skillsCoursesList:["TCS iON","IIT 칸푸르"],skillsCertificationsTitle:"자격",skillsCertificationsList:["VV Giri","IEEE","TATA-POWER"],researchTitle:"연구 및 출판",researchAreasTitle:"연구 분야",conferencesTitle:"학회",conferencesList:["난화대","KOSMOS","JSES 2024","KIIT"],volunteerTitle:"봉사",volunteerText:"ATTAC NGO",referencesTitle:"추천인",referencesList:["Prof. Haga","Prof. Matsuo","Dr. Yamamoto","Prof. Patnaik","Prof. Maity","Prof. Nayak","Prof. Ching","Mr. Sanatan"],contactTitle:"연락처",contactEmail:"이메일: yashpdelhi@gmail.com",contactInstitutionalEmail:"pandey.yash.23@shizuoka.ac.jp",contactPhone:"+81-7090976618"}
};

/* ---------- Publications with filters ---------- */
function renderPublications(){
  const el=document.getElementById("publications-list");if(!el)return;
  const L={journal:"Journal",conference:"Conference",chapter:"Book Chapter"};
  el.innerHTML=publications.map(p=>{
    const dl=p.doi?` · <a href="${p.doi}" target="_blank" rel="noopener">DOI ↗</a>`:"";
    return `<div class="pub-item" data-type="${p.type}"><div class="pub-year">${p.year}</div><div><div class="pub-title">${p.title}</div><div class="pub-meta"><span class="pub-tag ${p.type}">${L[p.type]||"Chapter"}</span>${p.authors} · <em>${p.venue}</em>${dl}</div></div></div>`;
  }).join("");
}
function initPubFilters(){
  const w=document.getElementById("pub-filters");if(!w)return;
  w.addEventListener("click",e=>{
    const b=e.target.closest(".filter");if(!b)return;
    w.querySelectorAll(".filter").forEach(x=>x.classList.toggle("is-active",x===b));
    const f=b.dataset.f;
    document.querySelectorAll(".pub-item").forEach(p=>p.classList.toggle("hide",f!=="all"&&p.dataset.type!==f));
  });
}

/* ---------- Apply content ---------- */
function splitTitle(){
  const h=document.getElementById("hero-title");if(!h||reduceMotion)return;
  const t=h.textContent;
  h.innerHTML=[...t].map((c,i)=>c===" "?" ":`<span class="ch" style="animation-delay:${.15+i*.04}s">${c}</span>`).join("");
}
function applyContent(d){
  setDocLang(d.docLang);
  if(d.nav)Object.keys(d.nav).forEach(k=>setText("nav-"+k,d.nav[k]));
  setText("hero-eyebrow",d.heroEyebrow);setText("hero-title",d.heroTitle);splitTitle();
  setHTML("hero-subtitle",d.heroSubtitle);setText("hero-cta",d.heroCta);setText("hero-cta-scholar",d.heroCtaScholar);
  if(d.stats){const s=d.stats;
    [["pubs",s.pubs],["citations",s.citations],["countries",s.countries],["years",s.years]].forEach(([k,v])=>{const e=document.getElementById("stat-"+k);if(e){e.dataset.target=v;e.textContent=v}});
    setText("stat-pubs-l",s.pubsL);setText("stat-citations-l",s.citationsL);setText("stat-countries-l",s.countriesL);setText("stat-years-l",s.yearsL)}
  setHTML("about-title",d.aboutTitle);setHTML("about-text",d.aboutText);setHTML("about-hobbies",d.aboutHobbies);setHTML("about-affiliations",d.aboutAffiliations);setList("about-affiliations-list",d.aboutAffiliationsList);setHTML("about-freelance",d.aboutFreelance);setList("about-freelance-list",d.aboutFreelanceList);setHTML("about-address",d.aboutAddress);
  setHTML("education-title",d.educationTitle);setList("education-list",d.educationList);
  setHTML("experience-title",d.experienceTitle);setList("experience-list",d.experienceList);
  setHTML("skills-title",d.skillsTitle);setHTML("skills-languages-title",d.skillsLanguagesTitle);setList("skills-languages-list",d.skillsLanguagesList);setHTML("skills-courses-title",d.skillsCoursesTitle);setList("skills-courses-list",d.skillsCoursesList);setHTML("skills-certifications-title",d.skillsCertificationsTitle);setList("skills-certifications-list",d.skillsCertificationsList);
  setHTML("research-title",d.researchTitle);setHTML("research-areas-title",d.researchAreasTitle);setHTML("conferences-title",d.conferencesTitle);setList("conferences-list",d.conferencesList);
  setHTML("volunteer-title",d.volunteerTitle);setHTML("volunteer-text",d.volunteerText);
  setHTML("references-title",d.referencesTitle);setList("references-list",d.referencesList);
  setHTML("contact-title",d.contactTitle);setHTML("contact-email",d.contactEmail);setHTML("contact-institutional-email",d.contactInstitutionalEmail);setHTML("contact-phone",d.contactPhone);
}

/* ---------- Language + theme ---------- */
function setActiveChip(l){document.querySelectorAll("#lang-switcher .chip").forEach(b=>{const a=b.dataset.lang===l;b.classList.toggle("is-active",a);b.setAttribute("aria-pressed",a)})}
function changeLanguage(l){const k=content[l]?l:"en";applyContent(content[k]);setActiveChip(k);try{history.replaceState(null,"","#"+k)}catch(e){}}
function initLanguageSwitcher(){const w=document.getElementById("lang-switcher");if(w)w.addEventListener("click",e=>{const b=e.target.closest(".chip");if(b)changeLanguage(b.dataset.lang)})}
function initTheme(){
  const root=document.documentElement,btn=document.getElementById("theme-toggle");
  let t;try{t=localStorage.getItem("yp-theme")}catch(e){}
  if(!t)t=window.matchMedia("(prefers-color-scheme:light)").matches?"light":"dark";
  root.dataset.theme=t;
  if(btn)btn.addEventListener("click",()=>{t=root.dataset.theme==="dark"?"light":"dark";root.dataset.theme=t;try{localStorage.setItem("yp-theme",t)}catch(e){}});
}

/* ---------- Energy-flow particles ---------- */
function initParticles(){
  const c=document.getElementById("particles-canvas");if(!c||reduceMotion)return;
  const ctx=c.getContext("2d");let w,h,dpr=Math.min(window.devicePixelRatio||1,2),ps=[];
  const N=window.innerWidth<700?28:55,DIST=140;const mouse={x:-999,y:-999};
  function resize(){w=innerWidth;h=innerHeight;c.width=w*dpr;c.height=h*dpr;c.style.width=w+"px";c.style.height=h+"px";ctx.setTransform(dpr,0,0,dpr,0,0)}
  resize();addEventListener("resize",resize);
  addEventListener("mousemove",e=>{mouse.x=e.clientX;mouse.y=e.clientY},{passive:true});
  const cols=["52,224,161","92,200,255","245,185,66"];
  for(let i=0;i<N;i++)ps.push({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.3,vy:(Math.random()-.5)*.3,r:Math.random()*1.6+.5,c:cols[i%3]});
  (function draw(){
    ctx.clearRect(0,0,w,h);
    const light=document.documentElement.dataset.theme==="light",a=light?.5:1;
    for(let i=0;i<N;i++){const p=ps[i];
      const dx=p.x-mouse.x,dy=p.y-mouse.y,d=Math.hypot(dx,dy);
      if(d<120){p.vx+=dx/d*.02;p.vy+=dy/d*.02}
      p.vx*=.99;p.vy*=.99;p.vx+=(Math.random()-.5)*.01;p.vy+=(Math.random()-.5)*.01;
      p.x+=p.vx;p.y+=p.vy;
      if(p.x<0)p.x=w;if(p.x>w)p.x=0;if(p.y<0)p.y=h;if(p.y>h)p.y=0;
      ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,7);ctx.fillStyle=`rgba(${p.c},${.55*a})`;ctx.fill();
      for(let j=i+1;j<N;j++){const q=ps[j],dd=Math.hypot(p.x-q.x,p.y-q.y);
        if(dd<DIST){ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.strokeStyle=`rgba(${p.c},${(1-dd/DIST)*.14*a})`;ctx.lineWidth=.6;ctx.stroke()}}
    }
    requestAnimationFrame(draw);
  })();
}

/* ---------- Interactions ---------- */
function initCursorGlow(){
  const g=document.getElementById("cursor-glow");if(!g||reduceMotion||matchMedia("(hover:none)").matches){if(g)g.style.display="none";return}
  let x=innerWidth/2,y=innerHeight/2,tx=x,ty=y;
  addEventListener("mousemove",e=>{tx=e.clientX;ty=e.clientY},{passive:true});
  (function loop(){x+=(tx-x)*.12;y+=(ty-y)*.12;g.style.transform=`translate(${x-210}px,${y-210}px)`;requestAnimationFrame(loop)})();
}
function initSpotlight(){
  document.addEventListener("mousemove",e=>{const c=e.target.closest&&e.target.closest(".card");if(!c)return;
    const r=c.getBoundingClientRect();c.style.setProperty("--mx",(e.clientX-r.left)+"px");c.style.setProperty("--my",(e.clientY-r.top)+"px")},{passive:true});
}
function initTilt(){
  if(reduceMotion||matchMedia("(hover:none)").matches)return;
  document.querySelectorAll(".tilt").forEach(el=>{
    el.addEventListener("mousemove",e=>{const r=el.getBoundingClientRect(),px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;
      el.style.transform=`perspective(900px) rotateX(${-py*7}deg) rotateY(${px*7}deg) translateZ(0)`});
    el.addEventListener("mouseleave",()=>{el.style.transform=""});
  });
}
function initMagnetic(){
  if(reduceMotion||matchMedia("(hover:none)").matches)return;
  document.querySelectorAll(".magnetic").forEach(b=>{
    b.addEventListener("mousemove",e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.25}px,${(e.clientY-r.top-r.height/2)*.35}px)`});
    b.addEventListener("mouseleave",()=>{b.style.transform=""});
  });
}
function initCounters(){
  const els=document.querySelectorAll(".stat-num");if(reduceMotion)return;
  const o=new IntersectionObserver(es=>es.forEach(en=>{if(!en.isIntersecting)return;o.unobserve(en.target);
    const el=en.target,raw=el.dataset.target||el.textContent,n=parseInt(raw,10),suf=raw.replace(/[0-9]/g,"");if(isNaN(n))return;
    const t0=performance.now(),dur=1400;
    (function step(t){const k=Math.min((t-t0)/dur,1),e=1-Math.pow(1-k,3);el.textContent=Math.round(n*e)+suf;if(k<1)requestAnimationFrame(step)})(t0);
  }),{threshold:.6});
  els.forEach(e=>o.observe(e));
}
function initScrollReveal(){
  const els=document.querySelectorAll(".reveal,.reveal-left,.reveal-right");
  if(reduceMotion||!("IntersectionObserver" in window)){els.forEach(e=>e.classList.add("visible"));return}
  const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");o.unobserve(e.target)}}),{threshold:.08,rootMargin:"0px 0px -40px 0px"});
  els.forEach(e=>o.observe(e));
}
function initScroll(){
  const bar=document.getElementById("scroll-progress"),top=document.getElementById("back-to-top");
  const ss=[...document.querySelectorAll("section[id]")],ls=[...document.querySelectorAll("nav a[href^='#']")];
  let ticking=false;
  addEventListener("scroll",()=>{if(ticking)return;ticking=true;requestAnimationFrame(()=>{
    const y=scrollY,max=document.documentElement.scrollHeight-innerHeight;
    if(bar)bar.style.width=(y/max*100)+"%";
    if(top)top.classList.toggle("show",y>600);
    let cur="";ss.forEach(s=>{if(y>=s.offsetTop-140)cur=s.id});
    ls.forEach(a=>a.classList.toggle("active",a.getAttribute("href")==="#"+cur));
    ticking=false})},{passive:true});
  if(top)top.addEventListener("click",()=>scrollTo({top:0,behavior:"smooth"}));
}
function initMobileNav(){const t=document.getElementById("nav-toggle"),m=document.getElementById("nav-menu");if(!t||!m)return;
  t.addEventListener("click",()=>m.classList.toggle("open"));m.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>m.classList.remove("open")))}

/* ---------- Bootstrap ---------- */
document.addEventListener("DOMContentLoaded",()=>{
  initTheme();
  const h=(location.hash||"").replace("#","").toLowerCase(),init=content[h]?h:"en";
  applyContent(content[init]);setActiveChip(init);renderPublications();initPubFilters();
  const y=document.getElementById("year");if(y)y.textContent=new Date().getFullYear();
  initLanguageSwitcher();initParticles();initCursorGlow();initSpotlight();initTilt();initMagnetic();
  initScrollReveal();initCounters();initScroll();initMobileNav();
});
