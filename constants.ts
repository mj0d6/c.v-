import { CVData } from './types';

const arData: CVData = {
  name: "ماجد عامر رداد السفياني",
  jobTitle: "أخصائي خدمات مصرفية",
  secondaryTitles: [
    "Banking Services Specialist",
    "Debt Collection Recovery Specialist"
  ],
  contact: {
    phone: "+966 563042475",
    email: "mjoood9999@hotmail.com",
    linkedin: "in/majed-alsfyani",
    location: "جدة – المملكة العربية السعودية"
  },
  labels: {
    coverLetter: "خطاب التوظيف",
    summary: "الملخص المهني",
    careerObjective: "الهدف المهني",
    education: "المؤهلات العلمية",
    certificates: "الشهادات والتراخيص المهنية",
    awards: "التكريمات والجوائز",
    courses: "الدورات التدريبية",
    experience: "الخبرات العملية",
    specializedSkills: "المهارات المهنية المتخصصة",
    personalSkills: "المهارات الشخصية",
    languages: "اللغات"
  },
  certificates: [
    { title: "International Certificate in IT Skills Foundation", issuer: "Cambridge University Press & Assessment" },
    { title: "Cybersecurity Essentials", issuer: "Cisco Networking Academy" },
    { title: "Retail Banking Foundations", issuer: "Financial Academy - الأكاديمية المالية" },
    { title: "Professional Collector Program", issuer: "American Consulting Experts - SNB" },
    { title: "Productivity Focus and Time Management", issuer: "American Consulting Experts - SNB" },
    { title: "Collection Skills", issuer: "Positive Interaction Center - SNB" },
    { title: "Introduction to Securities and Investment (CME-1)", issuer: "Investment Academy - هيئة السوق المالية" }
  ],
  awards: [
    { title: "الحصول على المركز الأول", description: "حققت بفضل الله المركز الأول على إدارة تحصيل الأفراد للديون المعدومة بالبنك الأهلي السعودي لعامين متتاليين" },
    { title: "تحقيق أرقام قياسية", description: "تحقيق رقم قياسي جديد في إدارة تحصيل الأفراد بالبنك الأهلي السعودي، بتحصيل مبلغ قدره 7,500,000 ريال، كأعلى إنجاز يُسجَّل خلال عام واحد." },
    { title: "الحصول على لقب نجم التحصيل", description: "الحصول على لقب «نجم التحصيل» من قبل رئيس الخدمات المشتركة للمجموعة ورئيس التحصيل بالبنك الأهلي السعودي، تقديرًا للأداء المتميز، وجودة العمل، وروح العمل الجماعي" },
    { title: "شهادات تقدير متعددة", description: "سرعة إنجاز، دقة تنفيذ، امتثال وجودة" }
  ],
  courses: [
    { 
      title: "مكافحة غسل الأموال وتمويل الإرهاب", 
      subtitle: "Combating Money Laundering and Terrorism Financing", 
      issuer: "SNB Academy",
      details: ["فهم مؤشرات العمليات المشبوهة", "تطبيق إجراءات العناية الواجبة", "الالتزام بمتطلبات البنك المركزي"]
    },
    { 
      title: "التداول الداخلي والتلاعب بالسوق", 
      subtitle: "Insider Trading and Market Manipulation", 
      issuer: "SNB Academy",
      details: ["حماية أمن المعلومات الحساسة", "تجنب تضارب المشالح", "الالتزام بقواعد هيئة السوق المالية"]
    },
    { 
      title: "منع الاحتيال المالي", 
      subtitle: "Fraud Prevention Course", 
      issuer: "SNB Academy",
      details: ["كشف أساليب الاحتيال الحديثة", "تعزيز الضوابط الرقابية", "حماية حسابات العملاء من الاختراق"]
    },
    { 
      title: "ثقافة الالتزام – حماية أعمالنا", 
      subtitle: "Compliance Safeguarding our Business", 
      issuer: "SNB Academy",
      details: ["ترسيخ مبادئ النزاهة المهنية", "تجنب المخاطر النظامية", "تحسين جودة القرارات المصرفية"]
    },
    { 
      title: "التوعية بالمخاطر التشغيلية", 
      subtitle: "Operational Risk Awareness", 
      issuer: "SNB Academy",
      details: ["تحديد مصادر الأخطاء البشرية", "تطوير خطط استمرارية الأعمال", "تقليل الفجوات في سير العمل"]
    },
    { 
      title: "الامتثال", 
      subtitle: "A Culture of Compliance", 
      issuer: "SNB Academy",
      details: ["متابعة التحديثات التنظيمية", "تطبيق سياسات البنك الداخلية", "ضمان مطابقة الإجراءات للوائح"]
    },
    { 
      title: "مكافحة الرشوة والفساد", 
      subtitle: "Anti Bribery and Corruption", 
      issuer: "SNB Academy",
      details: ["الالتزام بميثاق العمل الأخلاقي", "الإبلاغ عن التجاوزات المالية", "حماية سمعة المؤسسة"]
    },
    { 
      title: "مبادئ وقواعد حماية عملاء المؤسسات المالية (FCPP)", 
      subtitle: "Rules and Principles for Financial Consumer Protection (FCPP)", 
      issuer: "SNB Academy",
      details: ["تحقيق العدالة في التعامل مع العملاء", "الشفافية في الرسوم والعمولات", "معالجة شكاوى العملاء باحترافية"]
    },
    { 
      title: "المصرفية الإسلامية", 
      subtitle: "Islamic Banking Awareness", 
      issuer: "SNB Academy",
      details: ["فهم العقود المصرفية الإسلامية", "الالتزام بضوابط الهيئة الشرعية", "تطوير منتجات متوافقة مع الشريعة"]
    },
    { 
      title: "أساسيات أمن المعلومات", 
      subtitle: "Information Security Basics", 
      issuer: "SNB Academy",
      details: ["حماية كلمات المرور والبيانات", "التوعية ضد الهندسة الاجتماعية", "الحفاظ على سرية معلومات العملاء"]
    },
    { 
      title: "حوكمة الشركات المدرجة", 
      subtitle: "Governance of Listed Companies", 
      issuer: "الأكاديمية المالية",
      details: ["تاريخ الإصدار: 26 / 11 / 2025", "النوع: فعالية"]
    },
    { 
      title: "حماية المستثمر من الاحتيال المالي", 
      subtitle: "Protecting Investors from Financial Fraud", 
      issuer: "الأكاديمية المالية",
      details: ["تاريخ الإصدار: 11 / 11 / 2025", "النوع: فعالية"]
    },
    { 
      title: "بناء شركات عالية الأداء في عصر الذكاء الاصطناعي", 
      subtitle: "Building High-Performing Organisations in the Age of AI", 
      issuer: "الأكاديمية المالية",
      details: ["تاريخ الإصدار: 21 / 05 / 2025", "النوع: فعالية"]
    },
    { 
      title: "الإدارة المالية الشخصية", 
      subtitle: "Personal Financial Management", 
      issuer: "الأكاديمية المالية",
      details: ["تاريخ الإصدار: 29 / 04 / 2025", "النوع: فعالية"]
    },
    { 
      title: "المنتجات الاستثمارية في السوق المالية", 
      subtitle: "Investment Products in the Financial Market", 
      issuer: "الأكاديمية المالية",
      details: ["تاريخ الإصدار: 19 / 12 / 2024", "النوع: فعالية"]
    },
    { 
      title: "الاختبار المهني في أساسيات مصرفية الأفراد – النسخة الثالثة", 
      subtitle: "Retail Banking Foundations – Third Edition", 
      issuer: "الأكاديمية المالية",
      details: ["تاريخ الإصدار: 27 / 09 / 2023", "النوع: اختبار"]
    }
  ],
  coverLetter: "عزيزي مدير التوظيف المحترم،\nالسلام عليكم ورحمة الله وبركاته،،\n\nيسرني أن أتقدم إلى سعادتكم بهذا الخطاب للتعبير عن اهتمامي الجاد ورغبتي الصادقة في الانضمام إلى منظمتكم الموقرة، لما تتمتع به من سمعة مهنية مرموقة ومكانة رائدة في قطاعها. أمتلك خبرة مهنية تتجاوز عشر سنوات في القطاع المصرفي، شكلت خلالها مسيرة حافلة بالإنجازات والخبرات المتراكمة في إدارة ومعالجة الديون المتعثرة، والإجراءات المصرفية القضائية، إلى جانب إلمام شامل ودقيق بالأنظمة والتعليمات واللوائح التنظيمية الصادرة عن البنك المركزي السعودي (SAMA).\n\nكما اكتسبت خبرة واسعة في إدارة المخاطر المصرفية، وتحليل الجدارة الائتمانية، وتطبيق سياسات الامتثال المالي، وتنفيذ متطلبات اعرف عميلك (KYC)، والتحقق من الالتزام الكامل بالضوابط التنظيمية، وضمان سلامة البيانات ودقتها ومطابقتها للمعايير المعتمدة، مما أسهم بشكل مباشر في خفض المخاطر التشغيلية، ورفع جودة القرارات الائتمانية، وتحقيق الامتثال التام لمتطلبات مكافحة غسل الأموال وتمويل الإرهاب.\n\nوخلال مسيرتي المهنية، أظهرت أداءً متميزاً ونتائج استثنائية في مجال إدارة ومعالجة الديون المتعثرة، حيث تمكنت من تحقيق أعلى التوقعات وتجاوز جميع الأهداف المطلوبة. وقد تُوّج هذا الأداء بالحصول على عدد من الجوائز والتكريمات، من أبرزها تحقيق المركز الأول في إدارة تحصيل الأفراد للديون المعدومة بالبنك الأهلي السعودي، داخلياً وخارجياً، لعامين متتاليين، وذلك نتيجة الالتزام بأعلى معايير الأداء وتحقيق نتائج تفوقت على المستهدفات المحددة.\n\nكما حظيت بالتكريم ومنحي لقب “نجم التحصيل” بعد تحقيق رقم قياسي على مستوى البنك الأهلي السعودي، حيث بلغت قيمة الاسترداد التي حققتها 7,500,000.00 ريال سعودي، وهو أعلى مبلغ يتم تحقيقه من قبل موظف خلال عام. وقد تحقق هذا الإنجاز بفضل الالتزام الصارم بمعايير الأداء، والقدرة العالية على التفاوض، والتعامل المرن والحازم مع العملاء المتعثرين بما يضمن حفظ الحقوق وتحقيق أفضل النتائج الممكنة.\n\nوإلى جانب خبرتي الفنية، أمتلك مهارات قوية ومتقدمة في التفاوض وإدارة التعامل مع العملاء، مما يمكنني من بناء علاقات مهنية فعالة وإدارة حالات التعثر باحترافية عالية. كما أتمتع بفهم شامل ودقيق لكافة الإجراءات المصرفية القضائية، الأمر الذي يعزز قدرتي على إدارة الملفات الحساسة والتعامل مع التحديات التنظيمية بكفاءة ومسؤولية.\n\nإنني على ثقة تامة بأن خبرتي المتراكمة في إدارة المخاطر، والإجراءات المصرفية القضائية، والامتثال، وإدارة ومعالجة الديون المتعثرة، وإدارة علاقات العملاء، ستجعلني إضافة نوعية وقيمة لفريق عملكم. ويسعدني أن تتاح لي الفرصة لمناقشة كيفية مساهمتي في دعم أهدافكم وتعزيز نتائجكم التشغيلية والمالية.\n\nشاكرين ومقدرين وقتكم الكريم واهتمامكم بالنظر في طلبي، ومتطلعاً إلى فرصة الانضمام والمساهمة في مسيرة نجاحكم المستمرة.\n\nوتفضلوا بقبول فائق الاحترام والتقدير،",
  summary: "خبير مصرفي أمتلك خبرة مهنية تمتد لأكثر من عشر سنوات في القطاع المصرفي، وأتمتع بإلمام شامل ودقيق بجميع الإجراءات المصرفية القضائية، ومبادئ ومتطلبات اعرف عميلك (KYC)، مع الالتزام الكامل بالأنظمة والتعليمات التنظيمية المعتمدة.\n\nبدأت مسيرتي المهنية في البنك الأهلي السعودي (SNB)، حيث عملت لأكثر من خمس سنوات في وحدة عمليات ساما، وتولّيت خلالها تنفيذ ومتابعة الإجراءات المصرفية القضائية وفق أنظمة البنك المركزي السعودي، والعمل على نظام ساما ونظام التنفيذ، وقد حظيت بعدة تكريمات تقديرًا لسرعة الإنجاز، ودقة التنفيذ، وجودة الأداء.\n\nلاحقًا، انتقلت إلى إدارة تحصيل الأفراد للديون المعدومة بالبنك الأهلي السعودي، حيث أواصل العمل منذ أكثر من أربع سنوات، وحققت خلال هذه المرحلة إنجازات نوعية، من أبرزها حصولي على المركز الأول في إدارة تحصيل الأفراد لعامين متتاليين، إضافةً إلى العديد من التكريمات، أهمها تحقيق رقم قياسي على مستوى البنك بمبلغ استرداد 7,500,000.00 ريال سعودي.\n\nأتميز بقدرتي على التحليل الدقيق والتنفيذ المهني للإجراءات المصرفية بكفاءة عالية، مع فهم شامل لأنظمة وتعليمات البنك المركزي السعودي (SAMA)، وإدارة المخاطر، والامتثال، مما يجعلني عنصرًا قادرًا على الإسهام بفاعلية في رفع كفاءة الأداء وتحقيق أهداف المؤسسات المالية.",
  careerObjective: "أطمح إلى مواصلة تطوير مسيرتي المهنية داخل القطاع المصرفي من خلال توظيف خبرتي العميقة في الإجراءات المصرفية القضائية، تحليل المخاطر الائتمانية والتشغيلية، وإدارة الامتثال الرقابي، بما يضمن أعلى مستويات الدقة، الانضباط النظامي، والالتزام بتعليمات البنك المركزي السعودي.\n\nأسعى للعمل ضمن مؤسسات مالية رائدة تتيح لي الإسهام في بناء وتطوير بيئات تشغيلية عالية الكفاءة عبر تحسين جودة العمليات، تعزيز الحوكمة، تقليل المخاطر التشغيلية، وتحقيق نتائج قابلة للقياس في الأداء المؤسسي. كما أهدف إلى لعب دور فاعل في تطوير السياسات والإجراءات المصرفية، ورفع كفاءة التحصيل وإدارة الديون من خلال التحليل التشغيلي المتقدم وتطبيق أفضل الممارسات المصرفية.\n\nأطمح إلى قيادة أو دعم مبادرات استراتيجية في تحسين عمليات التحصيل وخدمة العملاء، بما يحقق توازنًا مستدامًا بين حماية مصالح المؤسسة وتعزيز تجربة ورضا العملاء، ويسهم في رفع مستوى الثقة والامتثال، وتحقيق نمو مؤسسي مستدام قائم على الكفاءة والحوكمة والتميز التشغيلي.",
  experience: [
    {
      title: "أخصائي تحصيل ديون الافراد (الديون المعدومة)",
      subtitle: "Debt Collection Recovery Specialist",
      company: "البنك الأهلي السعودي (SNB)",
      period: "من يوليو 2022 حتى الآن",
      licenses: ["برنامج المحصل المهني (SNB)", "مهارات التحصيل (SNB)", "أساسيات المصرفية للأفراد (الأكاديمية المالية)", "شهادة CME-1 (هيئة السوق المالية)"],
      description: [
        "أعمل في إدارة تحصيل الديون المعدومة للأفراد ضمن البنك الأهلي السعودي، حيث أشرف على تنفيذ استراتيجيات التحصيل الميداني والهاتفي لاستعادة الديون المتعثرة بما يتوافق مع السياسات البنكية والأنظمة الصادرة عن البنك المركزي السعودي (ساما). أتواصل بشكل مباشر مع العملاء المتعثرين لتحليل أوضاعهم المالية بدقة، وأعمل على اقتراح حلول مناسبة تشمل التسويات المالية وإعادة الجدولة بما يوازن بين مصلحة البنك وظروف العميل.",
        "كما أتولى التفاوض على خطط السداد وصياغة اتفاقيات التسوية الجزئية أو الكاملة، لضمان تحقيق أعلى معدلات استرداد وتقليل الخسائر التشغيلية. أُعد بشكل دوري تقارير تحليلية مفصلة لقياس الأداء العام للمحفظة ومتابعة مؤشرات التحصيل، وأرفع التوصيات للإدارة لتحسين كفاءة الأداء وتطوير آليات التحصيل.",
        "أتعاون بشكل مستمر مع الإدارات القانونية عند الحاجة إلى رفع الدعاوى القضائية، وأحرص على تنفيذ الإجراءات النظامية بكل دقة وشفافية. أركز على تحسين تجربة العملاء المتعثرين من خلال التواصل الفعّال والنهج الإنساني، مما ساهم في تعزيز الثقة وتقليل حالات النزاع.",
        "وخلال فترة عملي، حققت المركز الأول على مستوى إدارة التحصيل لعامين متتاليين، نظير تحقيق أعلى نسب تحصيل وجودة أداء، وتم تكريمي من قبل الإدارة العليا على الإنجازات المتميزة التي أسهمت في رفع كفاءة التحصيل وتحسين النتائج التشغيلية."
      ]
    },
    {
      title: "منفّذ عمليات ساما (الإجراءات المصرفية القضائية)",
      subtitle: "Senior Operations Processor — SAMA Operations",
      company: "البنك الأهلي السعودي (SNB)",
      period: "من سبتمبر 2017 إلى يوليو 2022",
      description: [
        "عملت كمسؤول عمليات بإدارة عمليات ساما - العمليات المشتركة بالبنك الأهلي السعودي على تنفيذ جميع التعليمات والأوامر المصرفية القضائية الصادرة من البنك المركزي السعودي (ساما)، والمتعلقة بتطبيق التعليمات النظامية على العملاء، بما في ذلك الحجز والتنفيذ على الحسابات، رفع الإجراءات، تحويل المبالغ المحجوزة، منع التعامل، وتنفيذ جميع طلبات البنك المركزي السعودي، مع الالتزام التام بالضوابط والتعليمات التنظيمية لضمان الامتثال الكامل للقوانين المصرفية.",
        "يشمل العمل استلام التعليمات القضائية وتنفيذها بدقة عالية وفق الإجراءات النظامية المعتمدة، ومراجعة تفاصيل الأوامر الرسمية الصادرة من البنك المركزي قبل تنفيذها، لضمان توافقها مع سياسات البنك الداخلية ومعايير الامتثال الرقابي.",
        "يتم تنفيذ التعليمات عبر الأنظمة المخصصة للتعامل مع الجهات الرقابية، مع الحرص على تحقيق التوازن بين سرعة الإنجاز ودقة التنفيذ.",
        "تتضمن المهام اليومية أيضًا إعداد تقارير تفصيلية ودورية توضح حالة الأوامر المنفذة، ومؤشرات الأداء التشغيلية، وتوصيات التحسين المتعلقة بجودة التنفيذ وسرعة الاستجابة.",
        "ساهم في تطوير دورة تنفيذ الإجراءات المصرفية القضائية من خلال تحسين سير العمل الداخلي، وتقليص الفجوات التشغيلية.",
        "تميز الأداء خلال فترة العمل بالقدرة على التعامل مع الأوامر الحساسة والعاجلة، والالتزام الصارم بمعايير الدقة والسرية في جميع الإجراءات المصرفية القضائية."
      ]
    }
  ],
  specializedSkills: [
    {
      title: "الامتثال وKYC",
      items: [
        "بناء ملفات اعرف عميلك وإجراءات CDD/EDD.",
        "تطبيق AML/CFT ومراجعة قوائم العقوبات.",
        "حوكمة السجلات وحماية البيانات البنكية."
      ]
    },
    {
      title: "الإجراءات المصرفية القضائية",
      items: [
        "تنفيذ أوامر ساما: الحجز ورفع الإجراءات.",
        "التعامل مع الأنظمة المختصة بضوابط الامتثال.",
        "إعداد المخاطبات الرسمية وتوثيق الأثر النظامي."
      ]
    },
    {
      title: "تحصيل ومعالجة الديون",
      items: [
        "خطط سداد وتسويات وإعادة جدولة نظامية.",
        "تنسيق التصعيد القانوني مع الشؤون القانونية.",
        "إدارة KPIs: معدل الاسترداد ودورة التحصيل."
      ]
    }
  ],
  personalSkills: [
    { title: "الانضباط والدقة", description: "تنفيذ المهام وفق أعلى معايير الجودة والالتزام الزمني." },
    { title: "العمل تحت الضغط", description: "التعامل مع الملفات الحساسة والعاجلة دون المساس بالدقة." },
    { title: "التواصل الفعّال", description: "بناء علاقات مهنية إيجابية مع العملاء والجهات الرسمية." },
    { title: "التفاوض والإقناع", description: "معالجة الاعتراضات وصياغة حلول تحقق مصلحة الطرفين." },
    { title: "اتخاذ القرار", description: "تحليل الحالات المعقدة واتخاذ قرارات مبنية على معطيات." }
  ],
  languages: [
    { name: "العربية", level: "اللغة الأم" },
    { name: "الإنجليزية", level: "مستوى متقدم" }
  ],
  education: "بكالوريوس إدارة الخدمات الصحية والمستشفيات — جامعة الطائف (2014)"
};

const enData: CVData = {
  name: "Majed Amer Raddad Al-Sufyani",
  jobTitle: "Banking Services Specialist",
  secondaryTitles: [
    "Debt Collection Recovery Specialist",
    "SAMA Operations Specialist"
  ],
  contact: {
    phone: "+966 563042475",
    email: "mjoood9999@hotmail.com",
    linkedin: "in/majed-alsfyani",
    location: "Jeddah – Saudi Arabia"
  },
  labels: {
    coverLetter: "Cover Letter",
    summary: "Professional Summary",
    careerObjective: "Career Objective",
    education: "Education",
    certificates: "Professional Certificates",
    awards: "Honors and Awards",
    courses: "Training Courses",
    experience: "Professional Experience",
    specializedSkills: "Specialized Skills",
    personalSkills: "Soft Skills",
    languages: "Languages"
  },
  certificates: [
    { title: "International Certificate in IT Skills Foundation", issuer: "Cambridge University Press & Assessment" },
    { title: "Cybersecurity Essentials", issuer: "Cisco Networking Academy" },
    { title: "Retail Banking Foundations", issuer: "Financial Academy" },
    { title: "Professional Collector Program", issuer: "American Consulting Experts - SNB" },
    { title: "Productivity Focus and Time Management", issuer: "American Consulting Experts - SNB" },
    { title: "Collection Skills", issuer: "Positive Interaction Center - SNB" },
    { title: "Introduction to Securities and Investment (CME-1)", issuer: "Investment Academy - CMA" }
  ],
  awards: [
    { title: "Ranked 1st Place", description: "Achieved first place in the Retail Bad Debt Collection Dept. at SNB for two consecutive years." },
    { title: "Record Breaking Performance", description: "Achieved a new record by collecting 7,500,000 SAR, the highest annual achievement." }
  ],
  courses: [
    { 
      title: "AML/CFT Compliance", 
      subtitle: "Anti-Money Laundering", 
      issuer: "SNB Academy",
      details: ["Understanding red flags", "Implementing CDD/EDD", "Adhering to SAMA requirements"]
    }
  ],
  coverLetter: "Dear Hiring Manager,\n\nI am pleased to express my serious interest in joining your esteemed organization. With over ten years of experience in the banking sector, I have developed expertise in non-performing debt management, judicial banking procedures, and a comprehensive understanding of SAMA regulations.\n\nThroughout my career, I have demonstrated exceptional results in debt recovery, notably ranking 1st in the Retail Bad Debt Collection Department at SNB for two consecutive years. I possess strong negotiation skills and the ability to manage sensitive regulatory files with high efficiency.\n\nI am confident that my background in risk management, compliance, and relationship management will make me a valuable addition to your team. I look forward to the opportunity to discuss my contribution further.\n\nSincerely,",
  summary: "Banking professional with over ten years of experience, specialized in judicial banking procedures, KYC, and SAMA regulations. Proven track record in bad debt recovery and operational excellence.",
  careerObjective: "To leverage my extensive experience in banking procedures and risk analysis within a leading financial institution, contributing to operational efficiency and regulatory compliance.",
  experience: [
    {
      title: "Debt Collection Recovery Specialist",
      subtitle: "Retail Bad Debt Collection",
      company: "Saudi National Bank (SNB)",
      period: "July 2022 – Present",
      description: [
        "Overseeing collection strategies to recover non-performing loans in compliance with SAMA regulations. Negotiating repayment plans and drafting settlement agreements.",
        "Preparing detailed analytical reports to measure portfolio performance and submitting recommendations for process improvements."
      ]
    }
  ],
  specializedSkills: [
    {
      title: "Compliance & KYC",
      items: ["CDD/EDD procedures", "AML/CFT frameworks", "Data protection standards"]
    }
  ],
  personalSkills: [
    { title: "Precision", description: "Executing tasks with high accuracy." },
    { title: "Negotiation", description: "Finding mutual solutions for complex defaults." }
  ],
  languages: [
    { name: "Arabic", level: "Native" },
    { name: "English", level: "Advanced" }
  ],
  education: "Bachelor of Health Services & Hospital Administration — Taif University (2014)"
};

export const cvData = {
  ar: arData,
  en: enData
};