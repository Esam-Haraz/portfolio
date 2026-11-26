/* Progressive enhancement for a static, bilingual editorial portfolio. */
(() => {
  "use strict";
  const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
  const root=document.documentElement,store=window.PORTFOLIO_I18N;
  if(!store)return;
  const cfg=Object.assign({EMAIL:"esamv20@gmail.com",CV_URL:"https://drive.google.com/file/d/1RmhGB0Nvr3bI8VKO4Y__9YSiyUP0d5Ad/view?usp=drive_link",GITHUB:"https://github.com/Esam-Haraz"},window.SITE_CONFIG||{});
  const esc=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const motion=matchMedia("(prefers-reduced-motion: reduce)"),fine=matchMedia("(hover: hover) and (pointer: fine)");
  const saving=navigator.connection?.saveData===true,isHome=!!$("#pf-cases-stack"),home=isHome?"":"./";
  let lang=root.lang==="ar"?"ar":"en",filter="all",skill=0,preview=0,dialogMode="",wiping=false;
  let dialogTrigger=null,noticeTimer,frame=0,shownProgress=0,targetProgress=0,activeMotion=null,headingObserver;
  const openCases=new Set(),dashTabs=new Map(),moving=new Map();
  const copy={
    en:{
      skip:"Skip to content",name:"Esam Haraz",firstName:"Esam",lastName:"Haraz.",homeAria:"Esam Haraz — Home",network:"Sites network",siteHub:"Services Hub",siteTools:"Desktop Tools",siteData:"Data Analysis",sitePortfolio:"Portfolio",
      searchAria:"Search this portfolio",heroEyebrow:"DATA ANALYST · BUILDER",edition:"SELECTED WORK / 2026",manifesto:"Clearer data.<br><em>Less repetitive work.</em>",
      intro:"I turn business questions into clear analysis with SQL, Excel and Power BI — and build Windows tools for the work that should not be done twice.",
      explore:"Explore the work ↘",cv:"Open résumé ↗",overviewAction:"Hiring? Get the 60-second overview.",viewerLabel:"A CLOSER LOOK AT THE WORK",selectedProject:"SELECTED PROJECT",viewProject:"Explore the selected project",previewChoice:"Choose a project preview",viewerNote:"Real projects. Original screenshots. No stock mockups.",
      location:"Based in Damietta, Egypt",available:"Open to entry-level data roles & internships",scroll:"Scroll to discover ↓",
      workKicker:"WORK, WITH EVIDENCE",workTitle:"Selected <em>work.</em>",workNote:"From the question to the dashboard. From a repeated task to a desktop tool. The actual work is below.",filterAria:"Filter projects",allWork:"All work",analysis:"Data analysis",tools:"Desktop tools",projectCount:"projects",projectFootnote:"The analytics projects use Kaggle datasets. Findings describe those datasets — not commercial client outcomes. The desktop tools are AI-assisted builds.",
      skillKicker:"CAPABILITY, NOT PERCENTAGES",skillTitle:"The tools.<br><em>The proof.</em>",skillNote:"Pick a skill to see what I do with it — and the project where you can check the work.",skillsAria:"Skills",proof:"SEE IT IN THE WORK",skillLabels:["SQL & PostgreSQL","Power BI & DAX","Microsoft Excel","Python & workflow"],
      aboutKicker:"THE PERSON BEHIND THE WORK",aboutTitle:"A research mindset.<br><em>A builder's instinct.</em>",education:"EDUCATION",learningLabel:"CURRENTLY EXPANDING",learningText:"Python data analysis with Pandas, Polars and NumPy. Learning in progress, not a claim of production expertise.",
      contactKicker:"A GOOD QUESTION IS A GOOD START",contactTitle:"Let's find<br><em>the useful answer.</em>",contactLocation:"Damietta, Egypt · Remote, hybrid & on-site",startConversation:"START A CONVERSATION",copyEmail:"Copy email",copied:"Email copied.",copyManual:"Automatic copying is unavailable. Select and copy this address:",emailLabel:"Email address",copyright:"© 2026 Esam Haraz",footerNote:"Questions first. Evidence always.",backTop:"Back to top ↑",
      pageIndex:"On this page",indexWork:"Work",indexSkills:"Toolkit",indexAbout:"About",indexContact:"Contact",closePreview:"Close preview",close:"Close",lightboxNote:"Original project screenshot · Press Escape to close",expand:"Expand screenshot",dashboardChoice:"Dashboard preview",originalScreenshot:"Original screenshot",source:"Kaggle dataset",assisted:"AI-assisted build",caseDetails:"Findings & recommendation",toolDetails:"What it does · What to know",recommendation:"Recommendation",important:"Important to know",readCase:"Full case study ↗",exploreTool:"Explore the tool ↗",repository:"Source code ↗",imageError:"This screenshot could not be loaded. Open the project for its original preview.",
      overviewTitle:"The 60-second overview",overviewRole:"Data analyst.<br><em>Hands-on builder.</em>",overviewText:"Esam Haraz · Based in Damietta, Egypt. Seeking internships and entry-level Data Analyst opportunities; open to remote, hybrid and on-site work.",
      overviewData:"Three end-to-end analytics studies",overviewDataText:"1,470 employee records · 21,350 retail orders · 25,000 shipments. SQL, Power BI, DAX and Excel, with findings, dashboards and source repositories.",
      overviewTools:"Two Windows desktop tools",overviewToolsText:"AutoDeploy 1.1 and UnattendBuilder. AI-assisted builds with interactive product presentations.",overviewEducation:"Education & current learning",overviewEducationText:"B.Ed., Damietta University · Jul 2026. Expanding into Pandas, Polars and NumPy.",print:"Print portfolio",viewWork:"Explore the evidence ↗",
      searchTitle:"Find something useful.",searchPlaceholder:"A project, a skill, or an action…",searchLabel:"Search projects, sections and actions",searchResults:"Search results",searchHint:"↑ ↓ Navigate · Enter Open · Esc Close · Ctrl / ⌘ K Search",noResults:"No matches. Try SQL, Excel, Windows or CV.",action:"Action",section:"Section",project:"Project",themeAction:"Switch theme",languageAction:"التبديل إلى العربية",overviewKeywords:"recruiter hiring resume summary cv",errorLabel:"AN UNEXPECTED DETOUR",errorTitle:"This page isn't in the index.",errorText:"The address may have changed. The work, the profile and the ways to get in touch are still here.",errorHome:"Back to the portfolio ↗",errorWork:"Explore selected work ↗",
      domains:["HR ANALYTICS","RETAIL OPERATIONS","SUPPLY CHAIN","WINDOWS AUTOMATION","WINDOWS CONFIGURATION"],captions:["People, behind the percentages.","What moves the menu?","When the weather changes the plan.","A fresh start, without the busywork.","Configure once. Set up with intent."],
      metricLabels:["Overtime attrition, compared with 10% without overtime","Retail revenue analyzed across 21,350 orders","Shipments analyzed from raw data to an Excel dashboard","Current AutoDeploy version","Explained configuration sections"],themeLight:"Switch to light mode",themeDark:"Switch to dark mode"
    },
    ar:{
      skip:"تخطي إلى المحتوى",name:"عصام حراز",firstName:"عصام",lastName:"حراز.",homeAria:"عصام حراز — الرئيسية",network:"التنقل بين المواقع",siteHub:"المركز الرئيسي",siteTools:"أدوات سطح المكتب",siteData:"تحليل البيانات",sitePortfolio:"معرض الأعمال",
      searchAria:"البحث في معرض الأعمال",heroEyebrow:"محلل بيانات · مطوّر أدوات",edition:"أعمال مختارة / 2026",manifesto:"بيانات أوضح.<br><em>ومهام متكررة أقل.</em>",
      intro:"أحوّل أسئلة العمل إلى تحليل واضح باستخدام SQL وExcel وPower BI، وأبني أدوات لويندوز تختصر المهام التي لا تستحق تكرارها يدوياً.",
      explore:"استكشف الأعمال ↙",cv:"السيرة الذاتية ↗",overviewAction:"تبحث عن محلل بيانات؟ الملف المختصر في دقيقة.",viewerLabel:"نظرة أقرب إلى الأعمال",selectedProject:"مشروع مختار",viewProject:"استكشاف المشروع المختار",previewChoice:"اختيار مشروع للمعاينة",viewerNote:"مشاريع حقيقية. صور أصلية. دون نماذج صورية.",
      location:"من دمياط، مصر",available:"متاح لفرص التدريب والوظائف التأسيسية في البيانات",scroll:"اكتشف المزيد بالتمرير ↓",
      workKicker:"أعمال يمكنك التحقق منها",workTitle:"أعمال <em>مختارة.</em>",workNote:"من سؤال العمل إلى لوحة التحكم، ومن مهمة متكررة إلى أداة مستقلة. هنا المشاريع وما وراءها.",filterAria:"تصفية المشاريع",allWork:"كل الأعمال",analysis:"تحليل البيانات",tools:"أدوات ويندوز",projectCount:"مشاريع",projectFootnote:"تستخدم المشاريع التحليلية مجموعات بيانات Kaggle. تصف النتائج تلك البيانات، وليست نتائج تجارية لعملاء. بُنيت أدوات سطح المكتب بمساعدة الذكاء الاصطناعي.",
      skillKicker:"المهارة بالدليل، لا بالنسب",skillTitle:"الأدوات.<br><em>والدليل.</em>",skillNote:"اختر مهارة لتعرف كيف أستخدمها، ثم انتقل إلى المشروع الذي يوضح التطبيق.",skillsAria:"المهارات",proof:"التطبيق في المشاريع",skillLabels:["SQL وPostgreSQL","Power BI وDAX","Microsoft Excel","Python وأدوات العمل"],
      aboutKicker:"الشخص وراء هذه الأعمال",aboutTitle:"عقلية باحث.<br><em>وشغف بالتطوير.</em>",education:"التعليم",learningLabel:"أتوسع حالياً في",learningText:"تحليل البيانات باستخدام Python ومكتبات Pandas وPolars وNumPy. تعلّم مستمر، وليس ادعاء خبرة إنتاجية.",
      contactKicker:"البداية سؤال يستحق الإجابة",contactTitle:"لنصل إلى<br><em>الإجابة المفيدة.</em>",contactLocation:"دمياط، مصر · عن بُعد، هجين، أو من مقر العمل",startConversation:"لنبدأ الحديث",copyEmail:"نسخ البريد",copied:"تم نسخ البريد الإلكتروني.",copyManual:"النسخ التلقائي غير متاح. حدد العنوان وانسخه:",emailLabel:"البريد الإلكتروني",copyright:"© 2026 عصام حراز",footerNote:"السؤال أولاً. والدليل دائماً.",backTop:"العودة للأعلى ↑",
      pageIndex:"أقسام الصفحة",indexWork:"الأعمال",indexSkills:"المهارات",indexAbout:"عني",indexContact:"تواصل",closePreview:"إغلاق المعاينة",close:"إغلاق",lightboxNote:"صورة أصلية للمشروع · اضغط Escape للإغلاق",expand:"تكبير الصورة",dashboardChoice:"اختيار المعاينة",originalScreenshot:"صورة أصلية",source:"بيانات Kaggle",assisted:"بمساعدة الذكاء الاصطناعي",caseDetails:"النتائج والتوصية العملية",toolDetails:"وظائف الأداة وملاحظات مهمة",recommendation:"التوصية العملية",important:"معلومة مهمة",readCase:"دراسة الحالة الكاملة ↗",exploreTool:"استكشاف الأداة ↗",repository:"الكود المصدري ↗",imageError:"تعذر تحميل الصورة. افتح صفحة المشروع للاطلاع على المعاينة الأصلية.",
      overviewTitle:"الملف المختصر في دقيقة",overviewRole:"محلل بيانات.<br><em>وأطوّر أدوات عملية.</em>",overviewText:"عصام حراز · دمياط، مصر. أبحث عن فرص التدريب والوظائف التأسيسية في تحليل البيانات، عن بُعد أو بنظام هجين أو من مقر العمل.",
      overviewData:"ثلاث دراسات تحليلية متكاملة",overviewDataText:"1,470 سجل موظف · 21,350 طلب مبيعات · 25,000 شحنة. باستخدام SQL وPower BI وDAX وExcel، مع النتائج واللوحات ومستودعات الكود.",
      overviewTools:"أداتان لسطح مكتب ويندوز",overviewToolsText:"AutoDeploy 1.1 وUnattendBuilder. بُنيتا بمساعدة الذكاء الاصطناعي ولهما صفحات عرض تفاعلية.",overviewEducation:"التعليم والتعلّم الحالي",overviewEducationText:"بكالوريوس التربية، جامعة دمياط · يوليو 2026. أتوسع في Pandas وPolars وNumPy.",print:"طباعة الملف",viewWork:"استعراض المشاريع ↗",
      searchTitle:"اعثر على ما يهمك.",searchPlaceholder:"مشروع، مهارة، أو إجراء…",searchLabel:"البحث في المشاريع والأقسام والإجراءات",searchResults:"نتائج البحث",searchHint:"↑ ↓ للتنقل · Enter للفتح · Esc للإغلاق · Ctrl / ⌘ K للبحث",noResults:"لا توجد نتائج. جرّب SQL أو Excel أو ويندوز أو السيرة الذاتية.",action:"إجراء",section:"قسم",project:"مشروع",themeAction:"تغيير الثيم",languageAction:"Switch to English",overviewKeywords:"توظيف مسؤول توظيف سيرة ذاتية نبذة ملخص",errorLabel:"مسار غير متوقع",errorTitle:"هذه الصفحة ليست في الفهرس.",errorText:"ربما تغيّر العنوان. ما زال بإمكانك استعراض المشاريع والملف الشخصي وطرق التواصل.",errorHome:"العودة إلى معرض الأعمال ↗",errorWork:"استعراض الأعمال المختارة ↗",
      domains:["تحليل الموارد البشرية","عمليات التجزئة والمبيعات","سلاسل الإمداد","أتمتة ويندوز","إعداد ويندوز"],captions:["وراء كل نسبة، أشخاص.","ما الذي يحرك المبيعات؟","عندما يغيّر الطقس خطة التسليم.","بداية جديدة، بمهام يدوية أقل.","إعدادات واضحة، قبل تثبيت النظام."],
      metricLabels:["ترك العمل مع الساعات الإضافية، مقابل 10% بدونها","إيرادات مبيعات تم تحليلها عبر 21,350 طلباً","شحنة، من البيانات الخام إلى لوحة Excel","الإصدار الحالي من AutoDeploy","قسماً للإعدادات مع شروحات"],themeLight:"التبديل إلى الوضع الفاتح",themeDark:"التبديل إلى الوضع الداكن"
    }
  };
  const text=()=>copy[lang],uiSource=key=>(store[lang]||store.en)[key]||"",projectText=p=>p[lang]||p.en;
  const localImages={"hr-analytics":["hr-powerbi.webp","hr-excel.webp"],"pizza-sales":["pizza-powerbi.webp","pizza-excel.webp"],"supply-chain":["supply-chain.webp"]};
  const projects=store.projects.map((p,i)=>({...p,kind:"data",index:i,dashboards:p.dashboards.map((d,j)=>({...d,imgUrl:"./assets/work/"+localImages[p.id][j]}))}));
  projects.push(
    {
      id:"autodeploy",kind:"tools",index:3,tags:["Python","PyQt6"],repoUrl:"https://github.com/Esam-Haraz/AutoDeploy",caseStudyUrl:"https://esam-haraz.github.io/Desktop-Tools/assets/projects/autodeploy/",dashboards:[{label:"AutoDeploy 1.1",imgUrl:"./assets/work/autodeploy.webp"}],
      en:{title:"AutoDeploy 1.1",navTitle:"AutoDeploy",summary:"A standalone Python/PyQt6 utility for silent software installations, AppData backups and shortcut restoration after a fresh Windows setup.",kpis:[{val:"1.1",lbl:"Current version"},{val:"Python",lbl:"Application language"},{val:"PyQt6",lbl:"Desktop interface"}],insights:["Automates silent software installations after a fresh Windows setup.","Backs up AppData and restores shortcuts.","An independent desktop application, presented with an interactive browser demo."],recommendation:"The website demo is a simulation. Actual installations and backups happen in the downloaded Windows application, not in your browser."},
      ar:{title:"AutoDeploy 1.1",navTitle:"AutoDeploy",summary:"أداة مستقلة بلغة Python وواجهة PyQt6 لأتمتة التثبيت الصامت للبرامج، والنسخ الاحتياطي لـAppData، واستعادة الاختصارات بعد إعداد ويندوز من جديد.",kpis:[{val:"1.1",lbl:"الإصدار الحالي"},{val:"Python",lbl:"لغة التطبيق"},{val:"PyQt6",lbl:"واجهة سطح المكتب"}],insights:["أتمتة التثبيت الصامت للبرامج بعد إعداد ويندوز من جديد.","نسخ AppData احتياطياً واستعادة الاختصارات.","تطبيق مستقل لسطح المكتب، مع عرض تفاعلي في صفحة المشروع."],recommendation:"العرض التفاعلي في الموقع محاكاة فقط. تثبيت البرامج والنسخ الاحتياطي الفعلي يتمان داخل تطبيق ويندوز، وليس في المتصفح."}
    },
    {
      id:"unattendbuilder",kind:"tools",index:4,tags:["Windows 10/11","XML","Ventoy"],repoUrl:"https://github.com/Esam-Haraz/UnattendBuilder",caseStudyUrl:"https://esam-haraz.github.io/Desktop-Tools/assets/projects/unattendbuilder/",dashboards:[{label:"UnattendBuilder",imgUrl:"./assets/work/unattendbuilder.webp"}],
      en:{title:"UnattendBuilder",navTitle:"UnattendBuilder",summary:"Prepare Windows 10/11 answer files through 16 explained sections, preview and validate the XML, save portable profiles, and apply configurations to Ventoy USB.",kpis:[{val:"16",lbl:"Configuration sections"},{val:"10 / 11",lbl:"Windows versions"},{val:"EN / AR",lbl:"Bilingual interface"}],insights:["Preview and validate autounattend.xml before exporting.","Save portable configuration profiles and use English or Arabic RTL.","Integrate directly with Ventoy USB, backing up an existing Ventoy configuration."],recommendation:"Disk selection and partitioning remain manual during Windows Setup. Security-affecting options carry warnings; disabling protections is not automatically safe."},
      ar:{title:"UnattendBuilder",navTitle:"UnattendBuilder",summary:"إعداد ملفات الإجابة لويندوز 10 و11 من خلال 16 قسماً مشروحاً، مع معاينة XML والتحقق منه، وحفظ ملفات إعدادات محمولة وتطبيقها على Ventoy USB.",kpis:[{val:"16",lbl:"قسماً للإعدادات"},{val:"10 / 11",lbl:"إصدارات ويندوز"},{val:"EN / AR",lbl:"واجهة ثنائية اللغة"}],insights:["معاينة autounattend.xml والتحقق منه قبل التصدير.","حفظ ملفات إعدادات محمولة والعمل بالعربية RTL أو الإنجليزية.","تكامل مباشر مع Ventoy USB مع نسخ الإعداد الحالي احتياطياً."],recommendation:"اختيار الأقراص وتقسيمها يظلان يدويين أثناء تثبيت ويندوز. الخيارات المؤثرة على الأمان تحمل تحذيرات؛ وتعطيل وسائل الحماية ليس آمناً تلقائياً."}
    }
  );
  const metrics=["31%","$817.86K","25,000","1.1","16"],proofs=[[2,0],[0,1],[2,1],[3,4]];
  function hydrate(){$$("[data-cfg-href]").forEach(el=>{if(cfg[el.dataset.cfgHref])el.href=cfg[el.dataset.cfgHref];});}
  function setTheme(theme,persist=true){
    root.dataset.theme=theme==="light"?"light":"dark";const dark=root.dataset.theme==="dark";
    $$("[data-pf-theme-toggle]").forEach(b=>{b.setAttribute("aria-pressed",String(dark));b.setAttribute("aria-label",dark?text().themeLight:text().themeDark);});
    const meta=$('meta[name="theme-color"]');if(meta)meta.content=getComputedStyle(root).getPropertyValue("--bg-paper").trim();if(persist)try{localStorage.setItem("esam_ds_theme_v1",root.dataset.theme);}catch(_){}
  }
  function applyLanguage(next,persist=true){
    resetMotion();lang=next==="ar"?"ar":"en";root.lang=lang;root.dir=lang==="ar"?"rtl":"ltr";const t=text();
    $$("[data-copy]").forEach(el=>{if(typeof t[el.dataset.copy]==="string")el.textContent=t[el.dataset.copy];});
    $$("[data-copy-html]").forEach(el=>{if(typeof t[el.dataset.copyHtml]==="string")el.innerHTML=t[el.dataset.copyHtml];});
    $$("[data-copy-aria]").forEach(el=>{if(t[el.dataset.copyAria])el.setAttribute("aria-label",t[el.dataset.copyAria]);});
    $$("[data-source]").forEach(el=>el.textContent=uiSource(el.dataset.source));$$("[data-pf-lang-toggle]").forEach(el=>{el.textContent=lang==="ar"?"EN":"عربي";el.setAttribute("aria-label",lang==="ar"?"Switch to English":"التبديل إلى العربية");});
    if(persist)try{localStorage.setItem("esam_ds_lang_v1",lang);localStorage.setItem("esam_portfolio_lang",lang);}catch(_){}
    if(isHome){renderProjects();renderPreview();renderSkillTabs();renderSkill();applyFilter(filter,false);observeHeadings();}setTheme(root.dataset.theme,false);hydrate();scheduleProgress();
  }
  async function changeLanguage(button){
    if(wiping)return;const next=lang==="ar"?"en":"ar",curtain=$("#pf-language-wipe");
    if(motion.matches||saving||!curtain||!curtain.animate){applyLanguage(next);return;}wiping=true;
    const r=button?.getBoundingClientRect()||{left:innerWidth/2,top:0,width:0,height:0},x=Math.round((r.left+r.width/2)/innerWidth*100),y=Math.round((r.top+r.height/2)/innerHeight*100);$("span",curtain).textContent=next==="ar"?"عصام حراز":"Esam Haraz";
    try{
      const expand=curtain.animate([{clipPath:`circle(0% at ${x}% ${y}%)`},{clipPath:`circle(150% at ${x}% ${y}%)`}],{duration:320,easing:"cubic-bezier(.76,0,.24,1)",fill:"forwards"});await expand.finished;applyLanguage(next);
      const collapse=curtain.animate([{clipPath:`circle(150% at ${100-x}% 100%)`},{clipPath:`circle(0% at ${100-x}% 100%)`}],{duration:350,delay:40,easing:"cubic-bezier(.76,0,.24,1)",fill:"forwards"});await collapse.finished;expand.cancel();collapse.cancel();
    }catch(_){applyLanguage(next);}finally{curtain.getAnimations().forEach(a=>a.cancel());wiping=false;}
  }
  function dashboardLabel(d){return lang==="ar"&&d.label==="Excel Dashboard"?"لوحة Excel":d.label;}
  function imageAlt(p,d){return `${projectText(p).title} — ${dashboardLabel(d)} — ${text().originalScreenshot}`;}
  function renderProjects(){
    const stack=$("#pf-cases-stack");if(!stack)return;const t=text();
    stack.innerHTML=projects.map(p=>{
      const data=projectText(p),selected=dashTabs.get(p.id)||0,dash=p.dashboards[selected];
      return `<article class="pf-project" id="case-${p.id}" data-kind="${p.kind}" aria-labelledby="title-${p.id}">
        <span class="pf-project-num" aria-hidden="true">${String(p.index+1).padStart(2,"0")}</span>
        <div class="pf-project-body"><p class="pf-label">${esc(t.domains[p.index])}</p><h3 id="title-${p.id}">${esc(data.title)}</h3><p class="pf-project-summary">${esc(data.summary)}</p>
          <div class="pf-project-tools">${p.tags.map(tag=>`<span class="pf-tool-chip"><bdi>${esc(tag)}</bdi></span>`).join("")}</div><div class="pf-project-metric"><strong>${metrics[p.index]}</strong><span>${esc(t.metricLabels[p.index])}</span></div>
          <div class="pf-actions"><a class="pf-btn pf-btn-primary" href="${esc(p.caseStudyUrl)}">${esc(p.kind==="data"?t.readCase:t.exploreTool)}</a><a class="pf-btn" href="${esc(p.repoUrl)}" target="_blank" rel="noopener noreferrer">${esc(t.repository)}</a></div>
        </div>
        <div class="pf-project-visual"><div class="pf-frame"><div class="pf-frame-top"><span class="pf-window-dots" aria-hidden="true"><i></i><i></i><i></i></span><div class="pf-dash-tabs" role="tablist" aria-label="${esc(t.dashboardChoice)}">
          ${p.dashboards.map((d,i)=>`<button class="pf-dash-tab" type="button" id="tab-${p.id}-${i}" role="tab" aria-controls="panel-${p.id}" aria-selected="${i===selected}" tabindex="${i===selected?0:-1}" data-dash-project="${p.id}" data-dash-index="${i}">${esc(dashboardLabel(d))}</button>`).join("")}</div></div>
          <div id="panel-${p.id}" role="tabpanel" aria-labelledby="tab-${p.id}-${selected}"><button type="button" class="pf-dash-trigger" data-lightbox="${p.id}" aria-label="${esc(t.expand+": "+data.title)}"><img id="pf-img-${p.id}" src="${dash.imgUrl}" alt="${esc(imageAlt(p,dash))}" width="1280" height="720" loading="lazy"><span class="pf-zoom" aria-hidden="true">${esc(t.expand)} ↗</span></button></div>
        </div><div class="pf-image-caption"><span>${esc(t.originalScreenshot)}</span><span>${esc(p.kind==="data"?t.source:t.assisted)}</span></div></div>
        <details class="pf-case-details" data-case-detail="${p.id}" ${openCases.has(p.id)?"open":""}><summary>${esc(p.kind==="data"?t.caseDetails:t.toolDetails)}</summary><div class="pf-detail-body"><div><div class="pf-kpis">${data.kpis.map(k=>`<div><strong>${esc(k.val)}</strong><span>${esc(k.lbl)}</span></div>`).join("")}</div><ul class="pf-insights">${data.insights.map(i=>`<li>${esc(i)}</li>`).join("")}</ul></div><div class="pf-rec"><strong>${esc(p.kind==="data"?t.recommendation:t.important)}</strong><p>${esc(data.recommendation)}</p></div></div></details>
      </article>`;
    }).join("");
    $$("[data-case-detail]",stack).forEach(d=>d.addEventListener("toggle",()=>{if(d.open)openCases.add(d.dataset.caseDetail);else openCases.delete(d.dataset.caseDetail);scheduleProgress();}));
    $$(".pf-dash-trigger img",stack).forEach(img=>img.addEventListener("error",()=>{img.alt=t.imageError;const trigger=img.closest("button");if(trigger){trigger.disabled=true;$(".pf-zoom",trigger)?.remove();}},{once:true}));
  }
  function applyFilter(next,announce=true){
    filter=["all","data","tools"].includes(next)?next:"all";$$("[data-filter]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.filter===filter)));
    let count=0;$$(".pf-project").forEach(card=>{card.hidden=filter!=="all"&&card.dataset.kind!==filter;if(!card.hidden)count++;});const label=$("#pf-work-count");if(label){if(!announce)label.setAttribute("aria-live","off");label.textContent=`${String(count).padStart(2,"0")} ${text().projectCount}`;if(!announce)label.setAttribute("aria-live","polite");}scheduleProgress();
  }
  function renderPreview(){
    const chooser=$("#pf-viewer-select");if(!chooser)return;chooser.innerHTML=projects.map(p=>`<button type="button" data-preview="${p.index}" aria-pressed="${preview===p.index}" aria-label="${esc(text().previewChoice+": "+projectText(p).title)}">${String(p.index+1).padStart(2,"0")}</button>`).join("");setPreview(preview);
  }
  function setPreview(index){
    preview=Math.max(0,Math.min(projects.length-1,index));const p=projects[preview],img=$("#pf-viewer-image");if(!img)return;img.src=p.dashboards[0].imgUrl;img.alt=imageAlt(p,p.dashboards[0]);$("#pf-viewer-count").textContent=`${String(preview+1).padStart(2,"0")} / 05`;$("#pf-viewer-title").textContent=text().captions[preview];$("#pf-viewer-domain").textContent=text().domains[preview];
    const link=$("#pf-viewer-link");link.href="#case-"+p.id;link.dataset.projectJump=p.id;link.setAttribute("aria-label",text().viewProject+": "+projectText(p).title);$$("[data-preview]").forEach(b=>b.setAttribute("aria-pressed",String(Number(b.dataset.preview)===preview)));
  }
  function selectDashboard(id,index){
    const p=projects.find(p=>p.id===id);if(!p||!p.dashboards[index])return;dashTabs.set(id,index);const card=$("#case-"+id),d=p.dashboards[index],img=$("#pf-img-"+id);
    $$(".pf-dash-tab",card).forEach(b=>{const active=Number(b.dataset.dashIndex)===index;b.setAttribute("aria-selected",String(active));b.tabIndex=active?0:-1;});$("#panel-"+id).setAttribute("aria-labelledby",`tab-${id}-${index}`);$(".pf-dash-trigger",card).disabled=false;if(img){img.src=d.imgUrl;img.alt=imageAlt(p,d);}
  }
  function jumpProject(id,details=false){
    if(!isHome){location.href="./#case-"+id;return;}applyFilter("all");const card=$("#case-"+id);if(!card)return;if(details){const d=$("details",card);if(d)d.open=true;}
    card.scrollIntoView({behavior:motion.matches?"instant":"smooth",block:"start"});history.replaceState(null,"","#case-"+id);const heading=$("h3",card);if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true});}
  }
  function renderSkillTabs(){
    const tabs=$("#pf-skill-tabs");if(!tabs)return;tabs.innerHTML=text().skillLabels.map((label,i)=>`<button type="button" role="tab" id="pf-skill-${i}" aria-controls="pf-skill-panel" aria-selected="${skill===i}" tabindex="${skill===i?0:-1}" data-skill="${i}"><span>${esc(label)}</span><span aria-hidden="true">↗</span></button>`).join("");
    const block=document.createElement("div");block.className="pf-print-skills";block.style.display="none";block.style.gap=".7rem";block.innerHTML=uiSource("skills").map(group=>`<div><h3>${esc(group.category)}</h3><p>${group.items.map(esc).join(" · ")}</p></div>`).join("");$(".pf-print-skills")?.remove();$(".pf-skills-layout").append(block);
  }
  function renderSkill(){
    const panel=$("#pf-skill-panel");if(!panel)return;const group=uiSource("skills")[skill],t=text();$$("[data-skill]").forEach(b=>{const active=Number(b.dataset.skill)===skill;b.setAttribute("aria-selected",String(active));b.tabIndex=active?0:-1;});panel.setAttribute("aria-labelledby","pf-skill-"+skill);
    panel.innerHTML=`<span class="pf-label">${String(skill+1).padStart(2,"0")} / 04</span><h3>${esc(group.category)}</h3><ul>${group.items.map(i=>`<li>${esc(i)}</li>`).join("")}</ul><span class="pf-label pf-proof-label">${esc(t.proof)}</span><div class="pf-proof-links">${proofs[skill].map(i=>`<a class="pf-btn" href="#case-${projects[i].id}" data-project-jump="${projects[i].id}" data-open-details>${esc(projectText(projects[i]).navTitle)} ↗</a>`).join("")}</div>`;
  }
  function openLightbox(id){
    const p=projects.find(p=>p.id===id),dialog=$("#pf-lightbox");if(!p||!dialog)return;const d=p.dashboards[dashTabs.get(id)||0];$("#pf-lightbox-title").textContent=projectText(p).title+" — "+dashboardLabel(d);const img=$("#pf-lightbox-img");img.src=d.imgUrl;img.alt=imageAlt(p,d);dialog.showModal();document.body.style.overflow="hidden";$("[data-close-lightbox]").focus();
  }
  function closeDialog(){$("#pf-dialog")?.close();}
  function openDialog(mode,trigger){
    const dialog=$("#pf-dialog");if(!dialog)return;if(dialog.open)dialog.close();dialogMode=mode;dialogTrigger=trigger||document.activeElement;$("#pf-dialog-title").textContent=mode==="overview"?text().overviewTitle:mode==="copy"?text().copyEmail:text().searchTitle;
    if(mode==="overview")renderOverview();if(mode==="commands")renderSearch();if(mode==="copy")$("#pf-dialog-body").innerHTML=`<p class="pf-overview-copy">${esc(text().copyManual)}</p><label for="pf-copy-address" class="pf-sr">${esc(text().emailLabel)}</label><input class="pf-command-input" id="pf-copy-address" type="text" readonly value="${esc(cfg.EMAIL)}" dir="ltr">`;
    dialog.showModal();document.body.style.overflow="hidden";if(mode==="commands")$("#pf-command-query").focus();else if(mode==="copy"){$("#pf-copy-address").focus();$("#pf-copy-address").select();}else $("[data-close-dialog]").focus();
  }
  function renderOverview(){
    const t=text();$("#pf-dialog-body").innerHTML=`<p class="pf-overview-role">${t.overviewRole}</p><p class="pf-overview-copy">${esc(t.overviewText)}</p><ul class="pf-overview-list"><li><strong>${esc(t.overviewData)}</strong><span>${esc(t.overviewDataText)}</span></li><li><strong>${esc(t.overviewTools)}</strong><span>${esc(t.overviewToolsText)}</span></li><li><strong>${esc(t.overviewEducation)}</strong><span>${esc(t.overviewEducationText)}</span></li></ul><div class="pf-overview-actions"><a class="pf-btn pf-btn-primary" href="${esc(cfg.CV_URL)}" target="_blank" rel="noopener noreferrer">${esc(t.cv)}</a><a class="pf-btn" href="${home}#projects" data-dialog-jump="projects">${esc(t.viewWork)}</a><button type="button" class="pf-btn" data-print>${esc(t.print)}</button></div>`;
  }
  const normalize=value=>String(value).normalize("NFKD").replace(/[\u0300-\u036f\u064b-\u065f]/g,"").replace(/[أإآ]/g,"ا").replace(/ى/g,"ي").toLowerCase().trim();
  function commands(){
    const t=text();return [
      {title:t.overviewTitle,category:t.action,words:t.overviewKeywords+" recruiter summary resume",run:()=>openDialog("overview",dialogTrigger)},
      ...[["projects",t.indexWork],["skills",t.indexSkills],["about",t.indexAbout],["contact",t.indexContact]].map(([id,title])=>({title,category:t.section,words:id,run:()=>{if(isHome)location.hash=id;else location.href="./#"+id;}})),
      ...t.skillLabels.map((title,index)=>({title,category:t.section,words:[title,...uiSource("skills")[index].items].join(" "),run:()=>{if(!isHome){location.href="./#skills";return;}skill=index;renderSkill();location.hash="skills";$("#pf-skill-"+index)?.focus({preventScroll:true});}})),
      ...projects.map(p=>({title:projectText(p).title,category:t.project,words:[p.id,...p.tags,p.en.title,p.ar.title,p.en.summary,p.ar.summary,t.domains[p.index]].join(" "),run:()=>jumpProject(p.id,true)})),
      {title:t.cv,category:t.action,words:"cv resume résumé pdf سيرة ذاتية",url:cfg.CV_URL},
      {title:t.copyEmail,category:t.action,words:"email mail contact بريد تواصل",run:copyEmail},
      {title:t.themeAction,category:t.action,words:"dark light appearance ثيم داكن فاتح مظهر",run:()=>setTheme(root.dataset.theme==="dark"?"light":"dark")},
      {title:t.languageAction,category:t.action,words:"language english arabic لغة عربي انجليزي",run:()=>changeLanguage(dialogTrigger)}
    ];
  }
  function renderSearch(){
    const t=text(),body=$("#pf-dialog-body");body.innerHTML=`<label for="pf-command-query" class="pf-sr">${esc(t.searchLabel)}</label><input id="pf-command-query" class="pf-command-input" role="combobox" aria-expanded="true" aria-autocomplete="list" aria-controls="pf-command-results" autocomplete="off" spellcheck="false" placeholder="${esc(t.searchPlaceholder)}"><div id="pf-command-results" class="pf-command-results" role="listbox" aria-label="${esc(t.searchResults)}"></div><p class="pf-command-hint">${esc(t.searchHint)}</p>`;
    const query=$("#pf-command-query"),list=$("#pf-command-results"),all=commands();let matched=all,selected=0;
    function choose(index,scroll=false){selected=Math.max(0,Math.min(matched.length-1,index));$$("[role=option]",list).forEach((el,i)=>el.setAttribute("aria-selected",String(i===selected)));if(matched.length){query.setAttribute("aria-activedescendant","pf-result-"+selected);if(scroll)$("#pf-result-"+selected).scrollIntoView({block:"nearest"});}else query.removeAttribute("aria-activedescendant");}
    function run(index){const command=matched[index];if(!command)return;closeDialog();if(command.url){window.open(command.url,"_blank","noopener,noreferrer");return;}command.run?.();}
    function search(){const terms=normalize(query.value).split(/\s+/).filter(Boolean);matched=all.filter(c=>terms.every(term=>normalize(c.title+" "+c.words).includes(term)));list.innerHTML=matched.length?matched.map((c,i)=>`<button type="button" class="pf-command-option" role="option" id="pf-result-${i}" aria-selected="${i===0}" tabindex="-1" data-result="${i}"><span>${esc(c.title)}<small>${esc(c.category)}</small></span><span aria-hidden="true">↵</span></button>`).join(""):`<p class="pf-no-results" role="status">${esc(t.noResults)}</p>`;choose(0);}
    query.addEventListener("input",search);query.addEventListener("keydown",event=>{if(event.key==="ArrowDown"||event.key==="ArrowUp"){event.preventDefault();choose((selected+(event.key==="ArrowDown"?1:-1)+matched.length)%Math.max(matched.length,1),true);}if(event.key==="Enter"){event.preventDefault();run(selected);}});list.addEventListener("click",event=>{const b=event.target.closest("[data-result]");if(b)run(Number(b.dataset.result));});search();
  }
  async function copyEmail(){try{if(!navigator.clipboard?.writeText)throw new Error("Clipboard unavailable");await navigator.clipboard.writeText(cfg.EMAIL);notify(text().copied);}catch(_){openDialog("copy",document.activeElement);}}
  function notify(message){const notice=$("#pf-notice");if(!notice)return;clearTimeout(noticeTimer);notice.textContent=message;notice.classList.add("is-visible");noticeTimer=setTimeout(()=>notice.classList.remove("is-visible"),3200);}
  function resetMotion(){for(const [el]of moving){el.style.setProperty("--mag-x","0px");el.style.setProperty("--mag-y","0px");el.style.removeProperty("transform");}moving.clear();activeMotion=null;}
  function animate(){
    frame=0;if(document.hidden)return;let unsettled=false;
    for(const [el,s]of moving){if(!el.isConnected){moving.delete(el);continue;}s.x+=(s.tx-s.x)*.18;s.y+=(s.ty-s.y)*.18;if(Math.abs(s.tx-s.x)<.025)s.x=s.tx;if(Math.abs(s.ty-s.y)<.025)s.y=s.ty;
      if(s.tilt)el.style.transform=`perspective(1100px) translate(${(s.x*4).toFixed(2)}px,${(s.y*4).toFixed(2)}px) rotateX(${(-s.y*4).toFixed(2)}deg) rotateY(${(s.x*4).toFixed(2)}deg)`;else{el.style.setProperty("--mag-x",s.x.toFixed(2)+"px");el.style.setProperty("--mag-y",s.y.toFixed(2)+"px");}if(s.x!==s.tx||s.y!==s.ty)unsettled=true;else if(s.tx===0&&s.ty===0){if(s.tilt)el.style.removeProperty("transform");moving.delete(el);}
    }
    shownProgress+=(targetProgress-shownProgress)*.22;if(Math.abs(targetProgress-shownProgress)<.0003)shownProgress=targetProgress;else unsettled=true;root.style.setProperty("--scroll-progress",shownProgress.toFixed(5));if(unsettled)frame=requestAnimationFrame(animate);
  }
  function requestFrame(){if(!frame&&!document.hidden)frame=requestAnimationFrame(animate);}
  function releaseMotion(){if(activeMotion&&moving.has(activeMotion)){const s=moving.get(activeMotion);s.tx=0;s.ty=0;requestFrame();}activeMotion=null;}
  function scheduleProgress(){
    targetProgress=Math.max(0,Math.min(1,scrollY/Math.max(1,root.scrollHeight-innerHeight)));let current="";const threshold=parseFloat(getComputedStyle(root).getPropertyValue("--header-h"))*(parseFloat(getComputedStyle(root).fontSize)||16)+110;
    for(const id of ["projects","skills","about","contact"]){const s=$("#"+id);if(s&&s.getBoundingClientRect().top<=threshold)current=id;}
    if(isHome&&targetProgress>.995)current="contact";
    $$(".pf-page-index>a").forEach(a=>{if(a.hash==="#"+current)a.setAttribute("aria-current","location");else a.removeAttribute("aria-current");});requestFrame();
  }
  function observeHeadings(){headingObserver?.disconnect();const headings=$$(".pf-section-title");headings.forEach(h=>h.classList.add("pf-neon"));if(!("IntersectionObserver"in window)){headings.forEach(h=>h.classList.add("is-inview"));return;}headingObserver=new IntersectionObserver(entries=>entries.forEach(e=>e.target.classList.toggle("is-inview",e.isIntersecting)));headings.forEach(h=>headingObserver.observe(h));}
  function setupEffects(){
    root.classList.toggle("pf-static",saving||motion.matches);
    document.addEventListener("pointermove",event=>{
      if(motion.matches||saving||!fine.matches||event.pointerType==="touch")return;const target=event.target.closest(".pf-btn,.pf-icon,.pf-round,.pf-filter,.pf-summary-link,.pf-top-link")||event.target.closest('.pf-project[data-kind="tools"] .pf-project-visual');if(target!==activeMotion)releaseMotion();if(!target)return;activeMotion=target;
      const r=target.getBoundingClientRect(),nx=Math.max(-1,Math.min(1,(event.clientX-r.left)/r.width*2-1)),ny=Math.max(-1,Math.min(1,(event.clientY-r.top)/r.height*2-1)),tilt=target.classList.contains("pf-project-visual"),limit=target.classList.contains("pf-icon")?2:9;
      const s=moving.get(target)||{x:0,y:0,tx:0,ty:0,tilt};s.tx=tilt?nx:nx*limit;s.ty=tilt?ny:ny*limit;moving.set(target,s);target.style.setProperty("--sweep-x",((nx+1)*50).toFixed(1)+"%");target.style.setProperty("--sweep-y",((ny+1)*50).toFixed(1)+"%");requestFrame();
    },{passive:true});
    document.addEventListener("pointerout",e=>{if(!e.relatedTarget)releaseMotion();},{passive:true});window.addEventListener("blur",releaseMotion);window.addEventListener("scroll",()=>{releaseMotion();scheduleProgress();},{passive:true});window.addEventListener("resize",scheduleProgress,{passive:true});
    motion.addEventListener("change",()=>{root.classList.toggle("pf-static",saving||motion.matches);resetMotion();});fine.addEventListener("change",resetMotion);
    document.addEventListener("visibilitychange",()=>{root.classList.toggle("pf-paused",document.hidden);if(document.hidden){cancelAnimationFrame(frame);frame=0;resetMotion();}else scheduleProgress();});if("ResizeObserver"in window)new ResizeObserver(scheduleProgress).observe(document.body);
  }
  function bind(){
    document.addEventListener("click",event=>{
      const b=event.target.closest("a,button");if(!b)return;
      if(b.matches("[data-pf-theme-toggle]"))setTheme(root.dataset.theme==="dark"?"light":"dark");if(b.matches("[data-pf-lang-toggle]"))changeLanguage(b);if(b.matches("[data-command]"))openDialog("commands",b);if(b.matches("[data-overview]"))openDialog("overview",b);if(b.matches("[data-close-dialog]"))closeDialog();if(b.matches("[data-close-lightbox]"))$("#pf-lightbox")?.close();if(b.matches("[data-copy-email]"))copyEmail();
      if(b.matches("[data-filter]"))applyFilter(b.dataset.filter);if(b.matches("[data-preview]"))setPreview(Number(b.dataset.preview));if(b.matches("[data-skill]")){skill=Number(b.dataset.skill);renderSkill();}if(b.matches("[data-dash-project]"))selectDashboard(b.dataset.dashProject,Number(b.dataset.dashIndex));if(b.matches("[data-lightbox]"))openLightbox(b.dataset.lightbox);
      if(b.matches("[data-project-jump]")){event.preventDefault();jumpProject(b.dataset.projectJump,b.hasAttribute("data-open-details"));}if(b.matches("[data-dialog-jump]")){closeDialog();if(isHome)location.hash=b.dataset.dialogJump;}if(b.matches("[data-print]")){closeDialog();if(!isHome){location.href="./";return;}window.print();}
    });
    document.addEventListener("keydown",event=>{
      const editing=event.target.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(event.target.tagName);
      if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==="k"){event.preventDefault();if($("#pf-lightbox")?.open)return;if($("#pf-dialog")?.open&&dialogMode==="commands")closeDialog();else openDialog("commands",document.activeElement);}
      if(event.key==="/"&&!editing&&!event.ctrlKey&&!event.metaKey&&!$("dialog[open]")){event.preventDefault();openDialog("commands",document.activeElement);}if(event.ctrlKey&&event.shiftKey&&event.key.toLowerCase()==="o"){event.preventDefault();generateOgCoverImage();}
      const b=event.target.closest("[data-skill],[data-dash-project],[data-preview]");if(!b||!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"].includes(event.key))return;event.preventDefault();
      const selector=b.matches("[data-skill]")?"[data-skill]":b.matches("[data-preview]")?"[data-preview]":"[data-dash-project]",items=$$(selector,b.parentElement),i=items.indexOf(b),direction=event.key==="ArrowDown"?1:event.key==="ArrowUp"?-1:event.key==="ArrowRight"?(lang==="ar"?-1:1):(lang==="ar"?1:-1),next=event.key==="Home"?0:event.key==="End"?items.length-1:(i+direction+items.length)%items.length;items[next].focus();items[next].click();
    });
    const dialog=$("#pf-dialog"),lightbox=$("#pf-lightbox");
    [dialog,lightbox].filter(Boolean).forEach(d=>{
      d.addEventListener("click",event=>{if(event.target!==d)return;const r=d.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)d.close();});
      // Native closing restores focus synchronously; do not override a subsequent command's focus.
      d.addEventListener("close",()=>{if(!$("dialog[open]"))document.body.style.overflow="";if(d===lightbox)$("#pf-lightbox-img").removeAttribute("src");});
    });
    // Print every skill group, not just the selected on-screen tab.
    window.addEventListener("beforeprint",()=>{const block=$(".pf-print-skills"),panel=$("#pf-skill-panel");if(block)block.style.display="grid";if(panel)panel.hidden=true;});
    window.addEventListener("afterprint",()=>{const block=$(".pf-print-skills"),panel=$("#pf-skill-panel");if(block)block.style.display="none";if(panel)panel.hidden=false;});
  }
  function generateOgCoverImage(){
    const canvas=document.createElement("canvas");canvas.width=1200;canvas.height=630;const ctx=canvas.getContext("2d");if(!ctx)return;
    ctx.fillStyle="#1a1116";ctx.fillRect(0,0,1200,630);ctx.strokeStyle="#51333f";ctx.lineWidth=1;ctx.strokeRect(42,42,1116,546);ctx.beginPath();ctx.moveTo(750,42);ctx.lineTo(750,588);ctx.stroke();ctx.fillStyle="#cdb5bf";ctx.font="500 14px 'Instrument Sans', sans-serif";ctx.fillText("DATA ANALYST · BUILDER",80,96);ctx.fillText("SELECTED WORK / 2026",820,96);
    ctx.fillStyle="#f8edf1";ctx.font="400 130px 'Newsreader', Georgia, serif";ctx.fillText("Esam",75,250);ctx.fillStyle="#e9a3b4";ctx.font="italic 400 130px 'Newsreader', Georgia, serif";ctx.fillText("Haraz.",175,370);ctx.fillStyle="#f8edf1";ctx.font="400 32px 'Newsreader', Georgia, serif";ctx.fillText("Clearer data.",80,448);ctx.fillText("Less repetitive work.",80,490);ctx.fillStyle="#cdb5bf";ctx.font="400 14px 'Instrument Sans', sans-serif";ctx.fillText("esam-haraz.github.io/portfolio/",80,550);
    ["SQL & PostgreSQL","Power BI & DAX","Microsoft Excel","Windows automation"].forEach((label,i)=>{const y=225+i*67;ctx.fillStyle="#e9a3b4";ctx.font="italic 22px 'Newsreader', Georgia, serif";ctx.fillText(String(i+1).padStart(2,"0"),800,y);ctx.fillStyle="#f8edf1";ctx.font="400 20px 'Instrument Sans', sans-serif";ctx.fillText(label,845,y);});canvas.toBlob(blob=>{if(!blob)return;const url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="og-cover.png";a.click();setTimeout(()=>URL.revokeObjectURL(url),5000);},"image/png");
  }
  bind();applyLanguage(lang,false);setupEffects();if(isHome&&location.hash.startsWith("#case-"))requestAnimationFrame(()=>jumpProject(location.hash.slice(6)));if(new URLSearchParams(location.search).get("generate-og")==="1")document.fonts.ready.then(generateOgCoverImage);
})();
