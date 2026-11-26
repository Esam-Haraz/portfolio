/* Original profile and analytics evidence. No invented employment or client outcomes. */
window.PORTFOLIO_I18N = {
  en: {
    beyondCardTitle:"AutoDeploy 1.1 — Post-Format Windows Setup Automation",
    aboutStory:"My academic background in Education trained me in research methodologies, hypothesis testing, and communicating complex concepts clearly. Today, I apply that structured analytical rigor to clean raw data, uncover business drivers, and build clear dashboards.",
    eduDegree:"Bachelor of Education (B.Ed.) — Damietta University",
    eduDate:"Graduated Jul 2026 (Sep 2022 – Jul 2026) | Damietta, Egypt",
    eduDesc:"Focused on quantitative data processing and structured research methodology.",
    contactSub:"Seeking Data Analyst internships and entry-level opportunities.",
    skills:[
      {category:"SQL & Databases (PostgreSQL)",items:["Relational Schema Design & Primary Keys","Data Filtering, Sorting & Conditional Logic","Aggregations & Grouping (GROUP BY, COUNT, SUM, AVG)","Data Quality Auditing & Type Conversion"]},
      {category:"Power BI & Data Visualization",items:["Interactive Executive Dashboards","Custom DAX Measures (Retention, Attrition, AOV)","Power Query Data Cleaning & Transformation","60-30-10 Visual Layout & Custom Color Themes"]},
      {category:"Microsoft Excel Analytics",items:["Dynamic Pivot Tables & Pivot Charts","Interactive Slicers & Cross-Filtering Dashboards","Exploratory Data Analysis (EDA) & Type Validation","Data Cleaning & Duplicate Handling"]},
      {category:"Python (Expanding) & Workflow",items:["Currently Expanding: Pandas, Polars & NumPy","Core Python & File Handling (250+ Practice Scripts)","Pattern Matching with Regular Expressions (Regex)","Git, GitHub & Bilingual Markdown Documentation"]}
    ]
  },
  ar: {
    beyondCardTitle:"AutoDeploy 1.1 — أتمتة إعداد الويندوز بعد الفورمات",
    aboutStory:"دراستي الأكاديمية في كلية التربية درّبتني على مناهج البحث العلمي، واختبار الفرضيات، وتبسيط المفاهيم المعقدة. أوظف اليوم هذه المنهجية البحثية والكمية في تنظيف البيانات الخام، واستخلاص دوافع الأعمال، وبناء لوحات تحكم واضحة تدعم اتخاذ القرار.",
    eduDegree:"بكالوريوس التربية — جامعة دمياط",
    eduDate:"تخرج في يوليو 2026 (سبتمبر 2022 – يوليو 2026) | دمياط، مصر",
    eduDesc:"التركيز على مناهج البحث العلمي ومعالجة البيانات الكمية.",
    contactSub:"أبحث عن فرص التدريب (Internships) والوظائف التأسيسية كمحلل بيانات.",
    skills:[
      {category:"قواعد البيانات و SQL (PostgreSQL)",items:["تصميم الجداول (Schema Design) والمفاتيح الأساسية","تصفية وفرز البيانات والشروط المنطقية","تجميع البيانات والدوال الحسابية (GROUP BY, COUNT, SUM, AVG)","فحص جودة البيانات ومعالجة صيغ التواريخ والأنواع"]},
      {category:"ذكاء الأعمال وتصور البيانات (Power BI)",items:["بناء لوحات تحكم تفاعلية (Interactive Dashboards)","كتابة مقاييس DAX مخصصة لمؤشرات الأداء (KPIs)","تنظيف وتحويل البيانات عبر Power Query","تطبيق قاعدة التصميم 60-30-10 وثيمات الألوان المخصصة"]},
      {category:"تحليل البيانات عبر Microsoft Excel",items:["الجداول والرسوم المحورية (Pivot Tables & Charts)","بناء لوحات تفاعلية باستخدام مقسمات العرض (Slicers)","الاستكشاف الأولي للبيانات (EDA) والتحقق من الأنواع","تنظيف البيانات واكتشاف القيم المكررة والشاذة"]},
      {category:"لغة Python (قيد التوسع) وأدوات العمل",items:["قيد التوسع التطبيقي: Pandas و Polars و NumPy","أساس برمجي في Python ومعالجة الملفات (+250 تمرين عملي)","التعبيرات النمطية واستخراج النصوص (Regex)","إدارة المشاريع عبر Git و GitHub والتوثيق بـ Markdown"]}
    ]
  },
  projects:[
    {
      id:"hr-analytics",num:"01",repoUrl:"https://github.com/Esam-Haraz/IBM-HR-Analytics-Employee-Attrition-Performance",caseStudyUrl:"https://esam-haraz.github.io/Data-Analysis/assets/projects/hr-attrition/",
      tags:["SQL","Power BI","DAX","Excel"],domain:"HR Analytics",
      dashboards:[
        {label:"Power BI",imgUrl:"https://esam-haraz.github.io/Data-Analysis/assets/projects/hr-attrition/PowerBi_Dashboard.webp",backupUrl:"https://raw.githubusercontent.com/Esam-Haraz/IBM-HR-Analytics-Employee-Attrition-Performance/main/Images/PowerBi_Dashboard.png"},
        {label:"Excel",imgUrl:"https://esam-haraz.github.io/Data-Analysis/assets/projects/hr-attrition/Excel_Dashboard.webp",backupUrl:"https://raw.githubusercontent.com/Esam-Haraz/IBM-HR-Analytics-Employee-Attrition-Performance/main/Images/Excel_Dashboard.png"}
      ],
      en:{
        navTitle:"IBM HR Attrition",title:"IBM HR Analytics — Employee Attrition & Performance",
        summary:"End-to-end HR analytics solution evaluating 1,470 employee records across SQL, Excel, and Power BI to pinpoint turnover drivers across overtime, income levels, tenure, and job satisfaction.",
        kpis:[{val:"1,470",lbl:"Total Employees"},{val:"16.12%",lbl:"Attrition Rate (237)"},{val:"39.76%",lbl:"Sales Rep Attrition"}],
        insights:["Overtime employees leave at a 31% rate compared to 10% for non-overtime staff (3.1x turnover rate).","Sales Representatives record the highest attrition rate across all roles at 39.76%, nearly double the next role.","Employees who left earned a lower average monthly income ($4,787) compared to retained employees ($6,832)."],
        recommendation:"Cap monthly overtime hours and audit compensation/quota structures for Sales Representatives to reduce early-tenure turnover."
      },
      ar:{
        navTitle:"الموارد البشرية (HR)",title:"تحليل تسرب الموظفين والأداء — IBM HR Analytics",
        summary:"مشروع متكامل لتحليل بيانات 1,470 موظفاً باستخدام SQL وExcel وPower BI لتحديد الأسباب الرئيسية لترك العمل عبر ساعات العمل الإضافي، فجوات الرواتب، والرضا الوظيفي.",
        kpis:[{val:"1,470",lbl:"إجمالي الموظفين"},{val:"16.12%",lbl:"معدل الترك (237)"},{val:"39.76%",lbl:"ترك مندوبي المبيعات"}],
        insights:["العاملون لوقت إضافي (Overtime) يتركون العمل بنسبة 31% مقابل 10% فقط لغيرهم (أكثر من 3 أضعاف).","مندوبو المبيعات يسجلون أعلى نسبة تسرب وظيفي بين جميع الأدوار بمعدل 39.76%.","الموظفون المغادرون كان متوسط دخلهم الشهري أقل بوضوح (4,787) مقارنة بالمستمرين في الشركة (6,832)."],
        recommendation:"وضع سقف لساعات العمل الإضافي الشهرية ومراجعة هيكل الحوافز والرواتب لمندوبي المبيعات للحد من التسرب الوظيفي."
      }
    },
    {
      id:"pizza-sales",num:"02",repoUrl:"https://github.com/Esam-Haraz/Pizza_Sales",caseStudyUrl:"https://esam-haraz.github.io/Data-Analysis/assets/projects/pizza-sales/",
      tags:["SQL (PostgreSQL)","Power BI","Power Query","Excel"],domain:"Retail Operations",
      dashboards:[
        {label:"Power BI",imgUrl:"https://esam-haraz.github.io/Data-Analysis/assets/projects/pizza-sales/Power_Bi_Dashboard.webp",backupUrl:"https://raw.githubusercontent.com/Esam-Haraz/Pizza_Sales/main/Images/Power_Bi_Dashboard.png"},
        {label:"Excel",imgUrl:"https://esam-haraz.github.io/Data-Analysis/assets/projects/pizza-sales/Excel_Dashboard.webp",backupUrl:"https://raw.githubusercontent.com/Esam-Haraz/Pizza_Sales/main/Images/Excel_Dashboard.png"}
      ],
      en:{
        navTitle:"Pizza Sales & Ops",title:"Pizza Sales Performance & Operations Analytics",
        summary:"Retail sales & operations pipeline processing 21,350 orders ($817.86K revenue) using Power Query, SQL date conversion, and a 60-30-10 Power BI dashboard to guide staffing and menu strategy.",
        kpis:[{val:"$817.86K",lbl:"Total Revenue"},{val:"21,350",lbl:"Total Orders"},{val:"$38.31",lbl:"Avg Order Value"}],
        insights:["Fridays and Thursdays record the highest weekly order volumes, defining peak kitchen operational windows.","The Classic category leads total demand and revenue, while Large (L) size dominates customer preferences.","The Thai Chicken Pizza is the top revenue generator, whereas The Brie Carre Pizza records the lowest revenue."],
        recommendation:"Concentrate kitchen staffing and prep inventory on Thursday/Friday rush hours, and bundle or replace low-performing items like The Brie Carre Pizza."
      },
      ar:{
        navTitle:"مبيعات البيتزا",title:"تحليل أداء المبيعات والعمليات التشغيلية — Pizza Sales",
        summary:"تحليل شامل للمبيعات والعمليات على 21,350 طلباً بإجمالي إيرادات 817.86 ألف دولار باستخدام Power Query وSQL ولوحة Power BI مصممة بقاعدة 60-30-10 لتحسين جدولة العمالة وقائمة المنتجات.",
        kpis:[{val:"$817.86K",lbl:"إجمالي الإيرادات"},{val:"21,350",lbl:"إجمالي الطلبات"},{val:"$38.31",lbl:"متوسط الطلب"}],
        insights:["يومي الجمعة والخميس يسجلان أعلى كثافة في الطلبات الأسبوعية؛ مما يحدد أوقات الذروة التشغيلية للمطبخ.","فئة Classic تتصدر المبيعات والإيرادات، والحجم الكبير (Large) هو الأكثر تفضيلاً لدى العملاء.","بيتزا الدجاج التايلاندي (Thai Chicken) هي الأعلى إيراداً، بينما سجلت Brie Carre الأداء الأضعف."],
        recommendation:"تكثيف جدولة طاقم المطبخ والمخزون خلال ذروة الخميس والجمعة، وإعادة تسعير أو استبدال الأصناف ضعيفة الإيرادات مثل Brie Carre."
      }
    },
    {
      id:"supply-chain",num:"03",repoUrl:"https://github.com/Esam-Haraz/Supply-Chain---Shipment-Deliveries",caseStudyUrl:"https://esam-haraz.github.io/Data-Analysis/assets/projects/supply-chain/",
      tags:["SQL (PostgreSQL)","Microsoft Excel","Data Quality"],domain:"Logistics & Supply Chain",
      dashboards:[{label:"Excel Dashboard",imgUrl:"https://esam-haraz.github.io/Data-Analysis/assets/projects/supply-chain/Excel_Dashboard.webp",backupUrl:"https://raw.githubusercontent.com/Esam-Haraz/Supply-Chain---Shipment-Deliveries/main/Images/Excel_Dashboard.png"}],
      en:{
        navTitle:"Supply Chain",title:"Supply Chain & Shipment Deliveries Analysis",
        summary:"Analyzed 25,000 shipment records using PostgreSQL and Excel to uncover delay drivers, cost scaling, and partner performance—resolving duplicate/decimal primary key issues via SERIAL keys.",
        kpis:[{val:"25,000",lbl:"Total Shipments"},{val:"26.68%",lbl:"Overall Delay Rate"},{val:"41.45%",lbl:"Stormy Delay Rate"}],
        insights:["Stormy weather produces a 41.45% delay rate compared to 16.02% in cold weather — nearly a 2.5x difference.","Express delivery recorded the lowest average customer rating (2.72 / 5) despite being the fastest shipping mode.","Delivery cost scales linearly with distance from 239.64 (0–50 km) up to 1,365.76 (200+ km)."],
        recommendation:"Build weather buffer times into SLA estimates during stormy seasons, and investigate whether unmet speed expectations explain the low 2.72 Express rating."
      },
      ar:{
        navTitle:"سلاسل الإمداد",title:"تحليل سلاسل الإمداد وتوصيل الشحنات — Supply Chain",
        summary:"تحليل 25,000 سجل شحنة باستخدام PostgreSQL وExcel لاكتشاف أسباب التأخير وأنماط التكلفة، مع معالجة مشكلات جودة البيانات في المعرفات المكررة والعشرية عبر SERIAL PRIMARY KEY.",
        kpis:[{val:"25,000",lbl:"إجمالي الشحنات"},{val:"26.68%",lbl:"نسبة التأخير"},{val:"41.45%",lbl:"تأخير العواصف"}],
        insights:["الطقس العاصف يرفع معدل تأخير الشحنات إلى 41.45% مقارنة بـ 16.02% في الطقس البارد (أكثر من الضعف).","الشحن السريع (Express) سجل أقل متوسط تقييم من العملاء (2.72 من 5) رغم كونه أسرع وسيلة توصيل.","تزداد تكلفة التوصيل بعلاقة خطية منتظمة مع المسافة من 239.64 (0–50 كم) إلى 1,365.76 (+200 كم)."],
        recommendation:"إضافة هامش وقت احتياطي لمواعيد التسليم في المواسم العاصفة، ودراسة ما إذا كان ارتفاع سقف توقعات عملاء الشحن السريع يفسر انخفاض تقييمه (2.72)."
      }
    }
  ]
};
