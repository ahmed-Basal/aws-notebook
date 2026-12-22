import type { ChapterPage } from "@/types/notebook";

export const chaptersPart2: ChapterPage[] = [
  // =========================================================================
  // CHAPTER 4 — CLOUD DEPLOYMENT MODELS (ورقة 8 + 9 + 10)
  // =========================================================================
  {
    id: "cloud-deployment-models",
    pageNumber: 4,
    sheetRef: "ورقة 8 – 10",
    tabLabel: "4. Cloud Deploy",
    tabColor: "#0ea5e9",
    tabTextColor: "#ffffff",
    badge: "نماذج النشر • Public / Private / Hybrid",
    title: "نماذج نشر الـ Cloud: Public و Private و Hybrid Cloud",
    subtitle:
      "بياناتك وسيرفراتك موجودة فين بالظبط؟ عند مزوّد سحابي مفتوح للكل، ولا جوه داتا سنتر خاصة بشركتك، ولا خليط ذكي بين الاتنين؟",
    penHighlightQuote:
      "الـ Private Cloud بيديك التحكم والخصوصية إن بياناتك متطلعش برا، بس بتتخلى عن Pay-as-you-go — عشان كده الـ Hybrid Cloud بيجمع ميزة الاتنين!",
    myNotes: [
      {
        term: "أنواع الـ Cloud Deploy (3 نماذج أساسية)",
        arabicNote: "أي شركة بتنشر أنظمتها بواحد من 3 أشكال رئيسية:",
        highlight: "yellow",
        subItems: [
          "Public Cloud → مفتوح للكل (زي AWS / Azure / GCP — موارد سحابية بعيدة متاحة لأي حد يشترك).",
          "Private Cloud → بتبني Cloud بنفسك لمؤسسة أو شركة واحدة فقط.",
          "Hybrid Cloud → خليط بين الاتنين (Public + Private مع بعض).",
        ],
        tag: "التقسيمة الأساسية",
      },
      {
        term: "Private Cloud (الخصوصية الكاملة وتكلفتها!)",
        arabicNote:
          "مؤسسة أو شركة عندها Data Center خاصة بيها، وبتبني عليها Cloud بنفسها (عكس الـ Cloud العام اللي هو سيرفر بعيد):",
        highlight: "rose",
        subItems: [
          "الميزة الكبرى: عندك التحكم والـ Control الكامل، وبياناتك متطلعش برا الشركة أبداً.",
          "العيب الكبير: بتتخلى عن Pay-as-you-go! وبتدفع تمن كل حاجة (هاردوير وكهرباء وصيانة) — فكده قريبة جداً من كلمة On-Premise.",
          "فكرة الاستخدام الداخلي: بيكون سيرفر/هاردوير عندك في الشركة، بس بتطبق عليه فكرة الـ Cloud في التنظيم: الشركات الكبيرة عندها فلترة ومحاسبة، وكل قسم محتاج Infrastructure بيتعامل مع فريق الـ IT/Cloud الداخلي اللي بينظم دخول الأقسام دي وكل قسم بيبقى ليه Budget محدد يصرف منه!",
        ],
        tag: "تفصيلة مهمة من ورقك",
      },
      {
        term: "Hybrid Cloud (أشهر نموذج للشركات الكبرى Enterprise)",
        arabicNote:
          "الحل الوسط الذكي بين الاتنين! شركة Enterprise عندها أصلاً Data Center، فبتطبق جزء Public وجزء Private:",
        highlight: "mint",
        subItems: [
          "مثال من ورقك: تخلي جزء الـ Compute (العمليات والمواقع اللي محتاجة Scaling) على Public Cloud، وتخلي الجزء الآخر الحساس (زي بيانات العملاء أو الداتابيز السرية) على Private Cloud!",
        ],
        tag: "الأكثر انتشاراً في الشركات الكبرى",
      },
    ],
    stickyWarning: {
      title: "📌 خلاصة القلم الأحمر (الفرق الدقيق بين On-Premise و Private Cloud!)",
      body: "الاتنين الهاردوير فيهم مملوك للشركة وموجود عندها (وبالتالي الاتنين بتتخلى فيهم عن Pay-as-you-go). بس الفرق إن في الـ Private Cloud إنت بتنظّم الهاردوير ده بأسلوب سحابي ذكي (تقسيم موارد، فلترة ومحاسبة، و Budget لكل قسم جوه الشركة بدل ما كل قسم يشتري سيرفرات لوحده)!",
    },
    glossary: [
      {
        term: "Public Cloud",
        arabicMeaning:
          "السحابة العامة: خدمات سحابية مملوكة لمزوّد (زي AWS) ومفتوحة لأي شركة أو فرد يشترك فيها عبر الإنترنت، مع عزل تام بين بيانات كل عميل والتاني.",
        quickExample:
          "ملايين الشركات شغالة على AWS في نفس الوقت وكل واحدة ليها حسابها المعزول وبتدفع Pay-as-you-go.",
      },
      {
        term: "Private Cloud",
        arabicMeaning:
          "السحابة الخاصة: بنية سحابية مخصصة بالكامل لمؤسسة واحدة فقط (غالباً في الـ Data Center بتاعتها) لضمان إن البيانات متطلعش برا أبداً.",
        quickExample:
          "بنك مركزي أو جهة أمنية بتبني سحابة خاصة جوه مقرها للأقسام الداخلية بتاعتها بس.",
      },
      {
        term: "Hybrid Cloud",
        arabicMeaning:
          "السحابة الهجينة: دمج بين الـ Public Cloud والـ Private Cloud/On-Premise في نظام واحد مترابط عشان تاخد مميزات الاتنين.",
        quickExample:
          "شركة بتحط واجهة الموقع والـ Compute على AWS عشان التوسع، وتحفظ ملفات الموظفين السرية جوه الداتا سنتر الخاصة بيها.",
      },
      {
        term: "Enterprise",
        arabicMeaning:
          "الشركات والمؤسسات الضخمة اللي عندها أقسام كتيرة، آلاف الموظفين، وغالباً عندها Data Centers قديمة وميزانيات (Budgets) منفصلة لكل قسم.",
        quickExample:
          "شركات الاتصالات، البنوك الكبرى، وشركات الطيران.",
      },
      {
        term: "Compute",
        arabicMeaning:
          "قوة المعالجة والتشغيل (السيرفرات والـ CPU والـ RAM اللي بتشغّل الكود والعمليات الحسابية).",
        quickExample:
          "في الـ Hybrid Cloud ممكن تنقل الـ Compute للـ Public Cloud عشان يستفيد من الـ Auto-Scaling.",
      },
      {
        term: "Internal Chargeback / Budget",
        arabicMeaning:
          "نظام الفلترة والمحاسبة الداخلية في الـ Private Cloud: فريق الـ IT بيحاسب كل قسم جوه الشركة على قد الموارد اللي استخدمها ضمن الـ Budget بتاعه.",
        quickExample:
          "قسم التسويق ليه Budget معين للسيرفرات، وقسم المبيعات ليه Budget تاني، وفريق الـ Cloud الداخلي بينظم دخولهم.",
      },
    ],
    mindMap: {
      title: "خريطة نماذج نشر الـ Cloud (Public vs Private vs Hybrid)",
      subtitle:
        "اضغط على كل نموذج عشان تشوف مكانه، مميزاته، والتنازل اللي بتعمله فيه",
      height: 360,
      nodes: [
        {
          id: "deploy",
          label: "Cloud Deploy",
          sublabel: "بياناتك وسيرفراتك فين؟",
          x: 410,
          y: 55,
          w: 205,
          h: 58,
          shape: "ellipse",
          color: "yellow",
          isLtr: true,
          details:
            "قبل ما تبدأ تنشر تطبيقك، بتحدد نموذج النشر (Deployment Model) بناءً على الخصوصية، القوانين، الـ Budget، وهل عندك Data Center أصلاً ولا لأ.",
        },
        {
          id: "public",
          label: "Public Cloud",
          sublabel: "مفتوح للكل • AWS / Azure",
          x: 675,
          y: 195,
          w: 200,
          h: 68,
          shape: "box",
          color: "blue",
          isLtr: true,
          details:
            "سيرفرات بعيدة تملكها AWS وتأجّرها للجميع. أرخص وأسرع نموذج، وفيه Pay-as-you-go و Auto-Scaling و Economics of Scale بالكامل.",
          realExample:
            "شركة ناشئة أو موقع تجارة إلكترونية شغال 100% على AWS من غير ولا سيرفر في المكتب.",
        },
        {
          id: "hybrid",
          label: "Hybrid Cloud",
          sublabel: "بين الاتنين (Enterprise)",
          x: 410,
          y: 195,
          w: 210,
          h: 68,
          shape: "box",
          color: "green",
          isLtr: true,
          details:
            "بيجمع بين الـ Public والـ Private! مثلاً تشغّل الـ Compute على Public Cloud للاستفادة من المرونة والـ Scaling، وتخلي البيانات الحساسة في الـ Private Data Center.",
          realExample:
            "مستشفى أو بنك بيشغّل تطبيق الموبايل على AWS وبيخلي سجلات المرضى/العملاء الحساسة في الداتا سنتر الخاصة.",
        },
        {
          id: "private",
          label: "Private Cloud",
          sublabel: "داتا سنتر خاصة • بياناتك جوه",
          x: 145,
          y: 195,
          w: 205,
          h: 68,
          shape: "box",
          color: "rose",
          isLtr: true,
          details:
            "بتبني Cloud بنفسك جوه Data Center شركتك. بياناتك متطلعش برا وعندك تحكم كامل، وتنظم دخول الأقسام بـ Budget ومحاسبة داخلية — بس بتتخلى عن Pay-as-you-go!",
          extraTip:
            "عشان كده في ورقك مكتوب إنه قريب من On-Premise في التكلفة: بتدفع تمن الهاردوير كله بنفسك.",
        },
        {
          id: "payg",
          label: "Pay-as-you-go ✓",
          sublabel: "توفير + مرونة فورية",
          x: 675,
          y: 315,
          w: 185,
          h: 52,
          shape: "pill",
          color: "purple",
          isLtr: true,
          details:
            "ميزة حصرية للـ Public Cloud والجزء العام من الـ Hybrid: بتدفع على قد استهلاكك بس من غير شراء هاردوير.",
        },
        {
          id: "privacy",
          label: "بياناتك متطلعش برا 🔒",
          sublabel: "تحكم كامل + Budget للأقسام",
          x: 145,
          y: 315,
          w: 200,
          h: 52,
          shape: "pill",
          color: "orange",
          details:
            "الميزة الأساسية للـ Private Cloud: أقصى خصوصية وتحكم، لكن بتدفع تمن الهاردوير بالكامل مقدمًا.",
        },
      ],
      edges: [
        { from: "deploy", to: "public" },
        { from: "deploy", to: "hybrid", label: "الأشهر للكبار" },
        { from: "deploy", to: "private" },
        { from: "public", to: "payg" },
        { from: "private", to: "privacy" },
        { from: "hybrid", to: "public", dashed: true, label: "Compute" },
        { from: "hybrid", to: "private", dashed: true, label: "بيانات حساسة" },
      ],
    },
    deepDives: [
      {
        title: "إزاي الشركات بتعمل «فلترة ومحاسبة» جوه الـ Private Cloud؟",
        explanation:
          "في الشركات الكبيرة (Enterprise)، بدل ما قسم المبيعات يشتري سيرفرات وقسم المحاسبة يشتري سيرفرات وتلاقي نص الأجهزة فاضية، فريق الـ IT بيبني Private Cloud واحد موحّد على هاردوير الشركة، ويقسّم الصلاحيات والميزانية (Budget) لكل قسم. كل قسم يطلب اللي محتاجه ويتحاسب عليه داخلياً، من غير ما البيانات تخرج بره مبنى الشركة.",
        analogy:
          "زي شركة كبيرة عندها أسطول عربيات خاص بيها (Private)، وفيه إدارة حركة بتوزّع العربيات على الأقسام حسب ميزانية كل قسم بدل ما يأجّروا أوبر (Public).",
      },
      {
        title: "ليه الـ Hybrid Cloud هو الواقع العملي لأغلب الـ Enterprises؟",
        explanation:
          "الشركات الكبيرة اللي شغالة بقالها 20 سنة عندها بالفعل استثمارات بملايين في Data Centers وأنظمة قديمة مش هينفع تتنقل في يوم وليلة، وكمان عندها قوانين تمنع نقل بعض البيانات الحساسة. الـ Hybrid Cloud بيخلّيهم يحتفظوا بالحساس أو القديم في الـ Private، ويطلقوا الخدمات الجديدة والـ Compute اللي محتاجة Scaling على الـ Public Cloud.",
        warning:
          "الـ Hybrid Cloud بيحتاج ربط شبكي آمن وسريع بين الـ Data Center بتاعتك وبين AWS عشان الجزئين يكلموا بعض بسلاسة (وهنشوف حل AWS العبقري لده في فصل 6: AWS Outposts!).",
      },
    ],
    comparison: {
      title: "مقارنة عملية: Public Cloud vs Private & Hybrid Cloud",
      subtitle:
        "بدّل بين التابين وشوف الفرق بين إنك تشتغل بالكامل على AWS وبين إنك تبني Private أو Hybrid",
      left: {
        tabLabel: "Public Cloud (مفتوح للكل)",
        badge: "Pay-as-you-go • أسرع بداية",
        title: "تشغيل كل الأنظمة على سحابة AWS العامة",
        scenario:
          "شركة تقنية أو متجر أونلاين معندوش Data Center قديمة وعايز يكبر بسرعة بأقل تكلفة ممكنة.",
        howItWorks: [
          "كل السيرفرات وقواعد البيانات والـ Compute موجودة في Data Centers تابعة لـ AWS.",
          "الموارد الفيزيائية مشتركة بين العملاء لكن معزولة منطقياً وأمنياً بشكل كامل.",
          "بتدفع Pay-as-you-go على قد استخدامك وبتستفيد من Auto-Scaling عالمي.",
          "مفيش أي هاردوير في مكتبك ولا فريق صيانة أجهزة.",
        ],
        pros: [
          "أقل تكلفة بداية ومفيش شراء هاردوير خالص.",
          "مرونة وتوسّع لحظي في أي مكان في العالم.",
          "تحديثات مستمرة ومئات الخدمات الجاهزة من AWS.",
        ],
        cons: [
          "البيانات موجودة خارج مبنى شركتك (عند مزوّد الخدمة).",
          "بعض القطاعات شديدة الحساسية (زي الدفاع أو بعض البنوك) قد تفرض قيوداً قانونية عليه.",
        ],
        whenToChoose:
          "الخيار الطبيعي للـ Startups وشركات الـ SaaS والمتاجر وأي شركة معندهاش مانع قانوني من استضافة بياناتها عند AWS.",
      },
      right: {
        tabLabel: "Private / Hybrid Cloud",
        badge: "خصوصية قصوى • Enterprise",
        title: "الاحتفاظ بالبيانات داخلياً مع دمج قوة الـ Public عند الحاجة",
        scenario:
          "بنك كبير أو Enterprise عنده Data Center ضخمة وبيانات عملاء ممنوع تطلع بره، لكنه عايز قوة الـ Cloud في الـ Compute والمواقع.",
        howItWorks: [
          "في الـ Private: بتبني سحابة خاصة على هاردوير شركتك وتنظّم دخول الأقسام بـ Budgets داخلية.",
          "بتتخلى عن Pay-as-you-go في الجزء الخاص لأنك دافع تمن الهاردوير كله.",
          "في الـ Hybrid: بتخلي البيانات الحساسة في الـ Private، وتوصلها بـ AWS لتشغيل الـ Compute والخدمات العامة.",
          "بكده بتاخد أمان الـ Private + سرعة ومرونة الـ Public في نفس الوقت.",
        ],
        pros: [
          "البيانات الحساسة متطلعش بره شركتك أبداً + Control كامل.",
          "الـ Hybrid بيسمح بالانتقال التدريجي للـ Cloud من غير ما ترمي استثماراتك القديمة.",
        ],
        cons: [
          "في الـ Private بتخسر ميزة Pay-as-you-go وتتحمل تكلفة الهاردوير والتبريد والصيانة.",
          "الـ Hybrid أعقد في إدارة الشبكة والأمان بين البيئتين.",
        ],
        whenToChoose:
          "تختاره للمؤسسات الكبرى (Enterprise) والبنوك والحكومات اللي عندها قيود خصوصية صارمة أو Data Centers قائمة بالفعل.",
      },
    },
    quizQuestions: [
      {
        question:
          "شركة قررت تبني Private Cloud جوه الـ Data Center بتاعتها عشان بياناتها متطلعش برا أبداً. إيه أكبر ميزة سحابية هتتخلى عنها في القرار ده؟",
        options: [
          "التحكم الكامل (Control)",
          "نموذج Pay-as-you-go (بتضطر تدفع تمن الهاردوير كله بنفسك)",
          "القدرة على عمل محاسبة و Budget للأقسام",
          "خصوصية البيانات",
        ],
        correctIndex: 1,
        explanation:
          "في الـ Private Cloud إنت اللي بتشتري الهاردوير والـ Data Center بنفسك، فبتتخلى عن ميزة Pay-as-you-go وتدفع تمن كل حاجة مقدماً زي الـ On-Premise.",
        tag: "Private Cloud",
      },
      {
        question:
          "شركة Enterprise عندها Data Center خاصة شايلة فيها بيانات حساسة، وقررت تشغّل الـ Compute والتطبيقات الجماهيرية على AWS وتربطهم ببعض. ده اسمه إيه؟",
        options: [
          "Public Cloud فقط",
          "Private Cloud فقط",
          "Hybrid Cloud",
          "SaaS Deployment",
        ],
        correctIndex: 2,
        explanation:
          "الـ Hybrid Cloud هو بالظبط الدمج بين جزء Private (في الـ Data Center الخاصة) وجزء Public (زي تشغيل الـ Compute على AWS).",
        tag: "Hybrid Cloud",
      },
      {
        question:
          "ليه الشركات الكبيرة اللي عندها Private Cloud بتعمل نظام فلترة ومحاسبة و Budget لكل قسم؟",
        options: [
          "عشان تلغي الـ Data Center تماماً",
          "عشان تنظم استخدام الأقسام للـ Infrastructure وتتحكم في مصاريف كل قسم على الموارد المشتركة",
          "عشان تحوّل الشركة إلى Public Cloud Provider",
          "عشان تقلل الـ Latency للبورصة",
        ],
        correctIndex: 1,
        explanation:
          "فكرة الـ Private Cloud جوه المؤسسات هي تنظيم دخول الأقسام المختلفة على نفس الهاردوير المشترك مع تحديد Budget ومحاسبة واضحة لكل قسم بدل الفوضى.",
        tag: "Enterprise Governance",
      },
    ],
    interviewQuestions: [
      {
        question:
          "إيه الفرق بين Public Cloud و Private Cloud و Hybrid Cloud؟",
        level: "Junior",
        shortAnswer:
          "الـ Public Cloud موارد سحابية مفتوحة للكل عند مزوّد زي AWS بنظام Pay-as-you-go. الـ Private Cloud سحابة مخصصة لمؤسسة واحدة (غالباً في داتا سنتر خاصة) لخصوصية وتحكم كامل بس بتكلفة أعلى. الـ Hybrid Cloud بيجمع بين الاتنين: جزء حساس في الـ Private وجزء محتاج مرونة زي الـ Compute في الـ Public.",
        keyPoints: [
          "اربط الـ Public بالـ Pay-as-you-go والسرعة.",
          "اربط الـ Private بالـ Control والخصوصية والتخلي عن Pay-as-you-go.",
          "اذكر إن الـ Hybrid هو الأشهر في الـ Enterprises.",
        ],
      },
      {
        question:
          "واحد سألك: طب ما الـ Private Cloud هو نفسه الـ On-Premise! إيه الفرق بينهم أصلاً؟",
        level: "Mid",
        shortAnswer:
          "الهاردوير ممكن يكون On-Premise عندك فعلاً، لكن الـ Private Cloud هو طريقة «إدارة وتنظيم» الهاردوير ده بأسلوب سحابي: بوابة ذاتية للأقسام (Self-Service)، توزيع موارد مرن (Virtualization)، وفلترة ومحاسبة بـ Budget لكل قسم جوه الشركة — مش مجرد سيرفرات مرمية لكل قسم لوحده.",
        keyPoints: [
          "On-Premise بيوصف «مكان وملكية» الهاردوير.",
          "Private Cloud بيوصف «نموذج التشغيل السحابي» فوق الهاردوير الخاص.",
          "في الحالتين بتتحمل تكلفة شراء الهاردوير وتفقد الـ Pay-as-you-go الحقيقي.",
        ],
      },
      {
        question:
          "إمتى تنصح شركة إنها تروح Hybrid Cloud بدل ما تنقل 100% للـ Public Cloud مرة واحدة؟",
        level: "Senior / Trap",
        shortAnswer:
          "في 3 حالات رئيسية: (1) لما يكون فيه قوانين تمنع خروج بيانات معينة بره مقر الشركة، (2) لما تكون الشركة لسه مستثمرة مبالغ ضخمة في Data Center شغالة وعايزة تنقل تدريجياً (Phased Migration)، أو (3) لما تحتاج تعمل Cloud Bursting (تشغّل الشغل العادي في الـ Private وتستعين بالـ Public Compute وقت المواسم والضغط بس).",
        keyPoints: [
          "النقل التدريجي يقلل المخاطر ويحفظ الاستثمارات القائمة.",
          "الامتثال القانوني (Compliance) سبب رئيسي لبقاء جزء Private.",
          "مفهوم Cloud Bursting يربط الـ Hybrid بفصل الـ Peak Traffic.",
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPTER 5 — AWS GLOBAL INFRASTRUCTURE: REGIONS & AZs (ورقة 10 + 11 + 12)
  // =========================================================================
  {
    id: "regions-and-azs",
    pageNumber: 5,
    sheetRef: "ورقة 10–12، 15، 18–19",
    tabLabel: "5. Regions & AZs",
    tabColor: "#10b981",
    tabTextColor: "#ffffff",
    badge: "البنية العالمية • Latency • GDPR",
    title: "البنية التحتية العالمية لـ AWS: الـ Regions والـ Availability Zones",
    subtitle:
      "إزاي AWS موزّعة على خريطة العالم، وإزاي تختار الـ Region الصح حسب القرب (Latency) والقانون (GDPR) والتكلفة، والفرق بين Global و Region-bound و AZ.",
    penHighlightQuote:
      "كل ما كان الـ Region قريب من المستخدم الـ Latency بيقل (مهم بالـ ms زي في البورصة!) — والـ Availability Zone هي Data Center منفصل هاردوير وطاقة وشبكة!",
    myNotes: [
      {
        term: "AWS Region (المنطقة الجغرافية)",
        arabicNote:
          "كلمة Region معناها «منطقة»، وبشكل Technical هي منطقة جغرافية كاملة في العالم (زي أوروبا أو أمريكا أو الشرق الأوسط) بتتكون من مجموعة من الـ Data Centers.",
        highlight: "yellow",
      },
      {
        term: "ليه في Regions وسيرفرات كتيرة؟ (4 معايير لاختيار الـ Region)",
        arabicNote:
          "إزاي تختار تحط سيرفراتك في أنهي Region بالظبط؟ عندك 4 أسباب رئيسية من ورقك (ورقة 11 + 18 + 19):",
        highlight: "mint",
        subItems: [
          "1️⃣ القرب من المستخدم وتقليل الـ Latency: لو الـ User في أوروبا ← تحط الـ Region في أوروبا ← Latency أقل! ده بيفرق بالـ ms (millisecond) ومهم جداً في أنظمة حساسة زي البورصة!",
          "2️⃣ القانون (Compliance): القوانين بتفرض مكان البيانات حسب المنطقة! مثال: قانون GDPR (مكتوبة gdbr في الورق) في أوروبا بيقول إن الداتا مينفعش تطلع برا الاتحاد الأوروبي مثلاً.",
          "3️⃣ توفر الـ Services (ورقة 18 و19): مش كل الخدمات متاحة في كل الـ Regions من أول يوم! في خدمات بتنزل في Regions معينة الأول.",
          "4️⃣ التكلفة (Cost): سعر نفس الخدمة بيفرق فرق بسيط (Cents) من Region للتاني — فبنختار الأرخص طالما بيحقق باقي الشروط.",
        ],
        tag: "أهم 4 معايير في الامتحان",
      },
      {
        term: "Default Region vs Opt-in Region & Global Footprint (ورقة 18)",
        arabicNote:
          "AWS منتشرة عالمياً (Global Footprint)، لكن مش كل الـ Regions مفتوحة أوتوماتيك في حسابك:",
        highlight: "yellow",
        subItems: [
          "Default Regions: مناطق متاحة افتراضياً في حسابك من أول ما تفتحه.",
          "Opt-in Regions: مناطق جديدة (اتفتحت بعد 2019 زي البحرين والإمارات وميلانو) لازم تفعّلها بنفسك الأول من AWS Console قبل الاستخدام — وده عشان متنشئش فيها داتا بالغلط وتدخل في مساءلة قانونية أو تكاليف مش مقصودة!",
        ],
        tag: "جديد من ورقة 18",
      },
      {
        term: "الخدمات Global vs Region-bound",
        arabicNote: "مش كل خدمات AWS بتشتغل على مستوى Region واحد:",
        highlight: "sky",
        subItems: [
          "معظم الخدمات Region-bound: يعني مربوطة بالـ Region اللي أنشأتها فيها ومبتتنسخش لوحدها لـ Region تاني (ولو الـ Region حصل فيها مشكلة، الخدمة مبتبقاش موجودة في غيرها إلا لو إنت عملت ده).",
          "خدمات Global (عالمية): زي خدمة IAM (إدارة المستخدمين والصلاحيات) — By definition مينفعش يكون المستخدم موجود في Region معين بس، فـ IAM خدمة Global على مستوى الحساب كله!",
        ],
        tag: "تركاية IAM مشهورة",
      },
      {
        term: "Availability Zone (AZ) و High Availability (ورقة 12 + 15 + 16)",
        arabicNote:
          "جوه كل Region فيه كذا Availability Zone: الـ AZ عبارة عن مركز بيانات (Data Center أو أكثر) منفصل عن التاني تماماً من ناحية الـ Hardware والكهرباء والشبكة (معزولين لكن متصلين). لو شغّلت تطبيقك في Zone واحدة وحصل فيها Failure هتقع؛ أما لو وزّعته على أكتر من Zone ← هيفضل شغال وده اسمه High Availability!",
        highlight: "rose",
      },
      {
        term: "الفرق الخطير بين AZ Name و AZ ID (ورقة 19)",
        arabicNote:
          "تركاية تقيلة جداً وممتازة في ورقك (وصح 100% في AWS!):",
        highlight: "mint",
        subItems: [
          "AZ Name (زي us-east-1a أو us-east-1b): اسم عشوائي بيختلف من AWS Account للتاني! (ليه؟ عشان كل الناس متختارش us-east-1a فيضغطوا على نفس الداتا سنتر!).",
          "AZ ID (زي use1-az1): المعرّف الثابت للـ Data Center الفعلي — بيكون ثابت وموحّد لكل الأكونتات!",
        ],
        tag: "سؤال امتحان مشهور جداً",
      },
    ],
    stickyWarning: {
      title: "📌 خلاصة القلم الأحمر (اوعى تتلخبط بين Region و AZ!)",
      body: "الـ Region = «دولة أو منطقة جغرافية كبيرة» (زي فرانكفورت في ألمانيا). الـ Availability Zone (AZ) = «مبنى/مركز بيانات منفصل جوه الـ Region دي» (كل Region فيه على الأقل 3 AZs منفصلين كهرباء وهاردوير بس مربوطين بفايبر سريع جداً). وافتكر دايماً: IAM = Global مش Region-bound!",
    },
    glossary: [
      {
        term: "AWS Region",
        arabicMeaning:
          "منطقة جغرافية فعلية حول العالم تحتوي على مجموعة من مراكز البيانات (مكونة من عدة Availability Zones معزولة).",
        quickExample:
          "eu-central-1 (فرانكفورت، ألمانيا) أو me-central-1 (الإمارات) أو us-east-1 (فيرجينيا).",
      },
      {
        term: "Availability Zone (AZ)",
        arabicMeaning:
          "مركز بيانات (أو مجموعة مراكز) جوه الـ Region، منفصل فيزيائياً عن باقي الـ AZs في الهاردوير والكهرباء والتبريد عشان لو حصل حريق أو عطل، الباقي ميقعش.",
        quickExample:
          "تحط نسخة من سيرفرك في AZ-a ونسخة تانية في AZ-b جوه نفس الـ Region.",
      },
      {
        term: "Latency",
        arabicMeaning:
          "زمن التأخير: الوقت اللي البيانات بتاخده عشان تروح من جهاز المستخدم للسيرفر وترجع تاني، وبيتقاس بالمللي ثانية (ms).",
        quickExample:
          "في البورصة أو الألعاب الأونلاين، تأخير 100ms ممكن يضيع صفقة أو يخسّرك ماتش!",
      },
      {
        term: "ms (Millisecond)",
        arabicMeaning:
          "مللي ثانية — جزء من ألف من الثانية (1000ms = ثانية واحدة)، وحدة قياس سرعة الاستجابة والـ Latency.",
        quickExample:
          "Region قريب يديك 15ms؛ Region في قارة تانية ممكن يديك 220ms.",
      },
      {
        term: "GDPR",
        fullName: "General Data Protection Regulation",
        arabicMeaning:
          "قانون حماية البيانات الأوروبي: قانون صارم بيحكم خصوصية بيانات مواطني الاتحاد الأوروبي وبيشترط في حالات كتير إنها متطلعش برا حدود أوروبا.",
        quickExample:
          "تطبيق لمستخدمين في ألمانيا لازم تختار له Region داخل الاتحاد الأوروبي زي Frankfurt أو Ireland.",
        noteFromPaper: "gdbr",
      },
      {
        term: "Region-bound (Regional Service)",
        arabicMeaning:
          "خدمة مربوطة بـ Region معين: لو أنشأتها في أوروبا مش هتظهر تلقائياً في أمريكا، ومبتتنقلش لـ Region تاني غير بأمرك.",
        quickExample:
          "سيرفرات EC2: السيرفر اللي بتعمله في Region أوروبا عايش في أوروبا بس.",
      },
      {
        term: "Global Service (IAM)",
        fullName: "Identity and Access Management",
        arabicMeaning:
          "خدمة عالمية مش مربوطة بـ Region واحد — وأشهر مثال هو IAM (إدارة المستخدمين والصلاحيات) لأن المستخدم بيدخل على الحساب كله مش على Region واحدة.",
        quickExample:
          "لما تفتح IAM في AWS Console هتلاقي فوق مكتوب Global بدل اسم Region.",
      },
      {
        term: "Opt-in Region vs Default Region",
        arabicMeaning:
          "Default Region شغالة افتراضياً في حسابك، أما Opt-in Region فمقفولة افتراضياً ولازم تفعّلها من AWS Console قبل الاستخدام لحمايتك قانونياً ومالياً.",
        quickExample:
          "منطقة الإمارات (me-central-1) والبحرين (me-south-1) هما Opt-in Regions لازم تفعّلهم الأول.",
      },
      {
        term: "AZ Name vs AZ ID",
        arabicMeaning:
          "AZ Name (زي us-east-1a) اسم منطقي عشوائي بيختلف من حساب للتاني عشان توزيع الحمل، أما AZ ID (زي use1-az1) فهو المعرّف الفيزيائي الثابت لكل الحسابات.",
        quickExample:
          "ممكن us-east-1a في حسابك تكون هي نفسها us-east-1c في حساب صاحبك، لكن الـ AZ ID بتاعهم واحد!",
      },
      {
        term: "Global Footprint",
        arabicMeaning:
          "البصمة أو الانتشار العالمي لـ AWS: شبكة ضخمة من الـ Regions و الـ AZs و الـ Edge Locations تغطي أغلب قارات العالم.",
        quickExample:
          "تقدر تنشر تطبيقك في أمريكا وأوروبا وآسيا والشرق الأوسط من نفس الحساب في دقائق.",
      },
    ],
    mindMap: {
      title: "خريطة البنية العالمية: AWS Region → Availability Zones",
      subtitle:
        "اضغط على أي عنصر عشان تفهم العلاقة بين الـ Region والـ AZs ومعايير الاختيار الـ 3",
      height: 390,
      nodes: [
        {
          id: "region",
          label: "AWS Region",
          sublabel: "منطقة جغرافية (مجموعة Data Centers)",
          x: 410,
          y: 62,
          w: 260,
          h: 62,
          shape: "ellipse",
          color: "yellow",
          isLtr: true,
          details:
            "كل Region هي منطقة جغرافية مستقلة تماماً (زي أوروبا أو أمريكا). البيانات مبتخرجش من الـ Region اللي اخترته إلا لو إنت طلبت ده بنفسك!",
        },
        {
          id: "az1",
          label: "AZ 1 (Data Center)",
          sublabel: "هاردوير + كهرباء مستقلة",
          x: 660,
          y: 190,
          w: 195,
          h: 60,
          shape: "box",
          color: "green",
          isLtr: true,
          details:
            "مركز بيانات منفصل فيزيائياً عن باقي الـ AZs بمسافة آمنة (كيلومترات) عشان لو حصلت كارثة طبيعية أو انقطاع كهرباء هنا، باقي الـ AZs متتأثرش.",
        },
        {
          id: "az2",
          label: "AZ 2 (Data Center)",
          sublabel: "هاردوير + كهرباء مستقلة",
          x: 410,
          y: 190,
          w: 195,
          h: 60,
          shape: "box",
          color: "green",
          isLtr: true,
          details:
            "مربوطة بـ AZ 1 و AZ 3 بكابلات ألياف ضوئية خاصة سريعة جداً (Low Latency)، فتقدر توزّع تطبيقك عليهم وتضمن إنه ميقعش أبداً (High Availability).",
        },
        {
          id: "az3",
          label: "AZ 3 (Data Center)",
          sublabel: "هاردوير + كهرباء مستقلة",
          x: 160,
          y: 190,
          w: 195,
          h: 60,
          shape: "box",
          color: "green",
          isLtr: true,
          details:
            "أغلب الـ Regions في AWS فيها على الأقل 3 Availability Zones عشان تقدر تحقق أعلى مستوى من الاعتمادية وتحمل الأعطال.",
        },
        {
          id: "latency",
          label: "1. Latency (القرب)",
          sublabel: "ms • مهم زي البورصة!",
          x: 675,
          y: 325,
          w: 190,
          h: 58,
          shape: "pill",
          color: "blue",
          details:
            "كل ما الـ Region أقرب للمستخدمين، زمن الاستجابة (Latency) بالمللي ثانية أقل وتجربة الاستخدام أسرع بكتير.",
          realExample:
            "مستخدمينك في أوروبا؟ اختار Region في أوروبا (فرانكفورت أو أيرلندا).",
        },
        {
          id: "gdpr",
          label: "2. القانون (GDPR)",
          sublabel: "بيانات أوروبا متطلعش برا",
          x: 410,
          y: 325,
          w: 205,
          h: 58,
          shape: "pill",
          color: "rose",
          details:
            "القوانين المحلية زي GDPR في الاتحاد الأوروبي بتلزم الشركات إن بيانات مواطنيها تتخزن جوه نفس المنطقة الجغرافية ومبتخرجش براها.",
        },
        {
          id: "cost",
          label: "3. التكلفة + الخدمات",
          sublabel: "فرق Cents • Global vs Regional",
          x: 145,
          y: 325,
          w: 210,
          h: 58,
          shape: "pill",
          color: "purple",
          details:
            "الأسعار بتفرق Cents بسيطة بين الـ Regions (وكمان مش كل خدمة جديدة بتنزل في كل الـ Regions في نفس اليوم). وافتكر إن IAM خدمة Global مش مربوطة بـ Region!",
        },
      ],
      edges: [
        { from: "region", to: "az1", label: "جواها" },
        { from: "region", to: "az2", label: "جواها" },
        { from: "region", to: "az3", label: "جواها" },
        { from: "az1", to: "az2", bidirectional: true, dashed: true, label: "فايبر سريع" },
        { from: "az2", to: "az3", bidirectional: true, dashed: true, label: "فايبر سريع" },
        { from: "region", to: "latency", curveOffset: -30, dashed: true },
        { from: "region", to: "gdpr", dashed: true },
        { from: "region", to: "cost", curveOffset: 30, dashed: true },
      ],
    },
    deepDives: [
      {
        title: "الفرق الرابع اللي ساعات بيتسأل في الامتحان: توفر الخدمات!",
        explanation:
          "بجانب الـ 3 معايير اللي في ورقك (Latency، القانون GDPR، والتكلفة Cents)، فيه معيار رابع عملي وهو Service Availability: لما AWS تطلق خدمة جديدة (زي خدمات AI جديدة)، ساعات بتنزلها الأول في Regions كبيرة زي us-east-1 قبل ما توصل لباقي الـ Regions، فدايماً بتتأكد إن الخدمات اللي محتاجها متوفرة في الـ Region ده.",
        analogy:
          "زي فروع سلسلة مطاعم كبيرة: الفرع الرئيسي بينزل فيه المنيو الجديد الأول، وبعدها بفترة بيوصل لباقي الفروع.",
      },
      {
        title: "ليه AWS مبتعملش Replication تلقائي بين الـ Regions؟",
        explanation:
          "عشان تحترم القانون (زي GDPR)! تخيّل لو إنت حاطط بيانات عملاء أوروبيين في Region فرانكفورت و AWS نسختها لوحدها في أمريكا — كده شركتك تخالف القانون فوراً وتدفع غرامات بملايين! عشان كده أغلب الخدمات Region-bound، وأي نسخ بين Regions بيحصل بس لما إنت تطلبه.",
        warning:
          "لو عايز تحمي تطبيقك من عطل مركز بيانات واحد، وزّعه على أكتر من AZ جوه نفس الـ Region. ولو عايز تحميه من كارثة في بلد كاملة، انسخ لـ Region تاني بنفسك.",
      },
    ],
    comparison: {
      title: "مقارنة عملية: Multi-AZ (جوه نفس الـ Region) vs Multi-Region",
      subtitle:
        "بدّل بين التابين وشوف إمتى توزّع تطبيقك على أكتر من Availability Zone وإمتى تحتاج أكتر من Region",
      left: {
        tabLabel: "Multi-AZ (نفس الـ Region)",
        badge: "الأساس لأي Production",
        title: "توزيع السيرفرات على أكثر من AZ داخل نفس المنطقة",
        scenario:
          "شركة كل عملائها في أوروبا وعايزة تضمن إن الموقع ميقعش لو حصل عطل كهرباء أو هاردوير في داتا سنتر واحدة.",
        howItWorks: [
          "بتختار Region واحد قريب للعملاء ومتوافق مع GDPR (زي فرانكفورت).",
          "بتشغّل سيرفراتك على AZ 1 و AZ 2 (مركزين بيانات منفصلين هاردوير وطاقة).",
          "بتحط Load Balancer يوزّع الضغط بين الـ AZs دي.",
          "لو AZ 1 عطل بالكامل، AZ 2 بيشيل الشغل في ثواني ومن غير ما البيانات تخرج بره أوروبا!",
        ],
        pros: [
          "حماية قوية جداً من أعطال الهاردوير والكهرباء (High Availability).",
          "سرعة ربط فائقة بين الـ AZs (تأخير قريب من الصفر).",
          "أرخص وأسهل في الإدارة من Multi-Region، وبيحافظ على قوانين GDPR بسهولة.",
        ],
        cons: [
          "لو حصلت كارثة نادرة جداً وقّعت الـ Region بالكامل، التطبيق هيتأثر.",
          "مبيحلّش مشكلة الـ Latency لمستخدمين في قارة تانية بعيدة.",
        ],
        whenToChoose:
          "ده الـ Best Practice الإلزامي لأي تطبيق Production تقريباً — دايماً وزّع على الأقل على 2 Availability Zones!",
      },
      right: {
        tabLabel: "Multi-Region (أكتر من قارة)",
        badge: "عالمي • أقصى استمرارية",
        title: "تشغيل التطبيق في أكثر من Region حول العالم",
        scenario:
          "منصة تداول بورصة أو تطبيق عالمي عنده مستخدمين في أمريكا وأوروبا وآسيا ومحتاج أقل Latency بالـ ms لكل مستخدم.",
        howItWorks: [
          "بتنشر نسخة من التطبيق في Region أوروبا لمستخدمي أوروبا، ونسخة في أمريكا لمستخدمي أمريكا.",
          "كل مستخدم بيتوجّه تلقائياً لأقرب Region ليه عشان يحصل على أقل Latency.",
          "بتضبط مزامنة (Replication) للبيانات المسموح بمشاركتها مع احترام قوانين كل منطقة.",
          "لو حصلت كارثة إقليمية في Region كامل، المستخدمين يتحوّلوا للـ Region التاني.",
        ],
        pros: [
          "أقل Latency ممكن لكل مستخدم في أي مكان على الكوكب.",
          "أقصى حماية ضد الكوارث الكبرى (Disaster Recovery على مستوى القارات).",
        ],
        cons: [
          "تكلفة أعلى (موارد مضاعفة + تكلفة نقل البيانات بين الـ Regions).",
          "تعقيد أكبر في مزامنة قواعد البيانات والالتزام بقوانين كل دولة (زي GDPR).",
        ],
        whenToChoose:
          "تختاره للتطبيقات العالمية الحساسة للـ Latency (زي البورصة والألعاب) أو الأنظمة الحيوية اللي ممنوع تقف حتى في الكوارث الإقليمية.",
      },
    },
    quizQuestions: [
      {
        question:
          "شركة أوروبية بتبني تطبيق طبي لعملاء في ألمانيا وفرنسا، وقانون GDPR بيمنع خروج بيانات المرضى بره الاتحاد الأوروبي. إيه العامل الحاسم في اختيار الـ Region؟",
        options: [
          "اختيار أرخص Region في العالم حتى لو في أمريكا",
          "القانون والامتثال (Compliance / GDPR) — اختيار Region جوه الاتحاد الأوروبي",
          "استخدام خدمة IAM لأنها Region-bound",
          "وضع كل السيرفرات في AZ واحد فقط",
        ],
        correctIndex: 1,
        explanation:
          "القانون (Compliance مثل GDPR) دايماً أولوية قصوى! لو القانون يمنع خروج البيانات بره الاتحاد الأوروبي، لازم تختار Region جوه أوروبا حتى لو فيه Region تاني أرخص بـ Cents.",
        tag: "GDPR & Compliance",
      },
      {
        question:
          "أي من الجمل التالية صحيحة بخصوص خدمة IAM (إدارة المستخدمين والصلاحيات) في AWS؟",
        options: [
          "خدمة Region-bound لازم تنشئ نفس المستخدم في كل Region لوحده",
          "خدمة Global (عالمية) مش مربوطة بـ Region معين By definition",
          "خدمة شغالة في أوروبا فقط عشان الـ GDPR",
          "هي نفسها الـ Availability Zone",
        ],
        correctIndex: 1,
        explanation:
          "زي ما في ورقك بالظبط: IAM خدمة Global by definition لأن المستخدمين والصلاحيات بيخصوا حساب AWS كله مش Region واحدة.",
        tag: "Global vs Regional",
      },
      {
        question:
          "يعني إيه Availability Zone (AZ) داخل الـ AWS Region؟",
        options: [
          "قارة كاملة فيها ملايين المستخدمين",
          "مركز بيانات (Data Center أو أكتر) منفصل عن غيره في الهاردوير والكهرباء والشبكة داخل نفس الـ Region",
          "سعر الخدمة بالـ Cents",
          "لوحة التحكم اللي بتختار منها الـ CPU",
        ],
        correctIndex: 1,
        explanation:
          "الـ Availability Zone هي مركز بيانات منفصل هاردوير وطاقة وتبريد وشبكة عن باقي الـ AZs جوه نفس الـ Region عشان لو واحد وقع التاني يكمل.",
        tag: "Availability Zone",
      },
    ],
    interviewQuestions: [
      {
        question:
          "إيه المعايير الأساسية اللي بتختار على أساسها الـ AWS Region لمشروع جديد؟",
        level: "Junior",
        shortAnswer:
          "بنختار الـ Region بناءً على 4 عوامل: (1) القوانين والـ Compliance زي GDPR (بيانات أوروبا تفضل في أوروبا)، (2) القرب من المستخدمين لتقليل الـ Latency بالـ ms، (3) توفر الخدمات اللي محتاجينها، و(4) التكلفة لأن الأسعار بتفرق Cents بسيطة بين الـ Regions.",
        keyPoints: [
          "ابدأ دايماً بالامتثال القانوني (GDPR / Data Residency) لأنه خط أحمر.",
          "اذكر مثال البورصة أو التطبيقات اللحظية لأهمية الـ Latency بالـ ms.",
          "اذكر فرق التكلفة البسيط (Cents) وتوفر الخدمات.",
        ],
      },
      {
        question:
          "إيه الفرق بين AWS Region و Availability Zone، وإيه العلاقة بينهم؟",
        level: "Mid",
        shortAnswer:
          "الـ Region هي منطقة جغرافية كبيرة (زي فرانكفورت أو فرجينيا). جوه كل Region فيه مجموعة من الـ Availability Zones (عادة 3 أو أكتر)، وكل AZ هي Data Center (أو مجموعة) منفصلة تماماً في الهاردوير والكهرباء والتبريد لكن متوصلة بباقي الـ AZs بفايبر فائق السرعة عشان تحقق High Availability.",
        keyPoints: [
          "Region = مظلة جغرافية كبيرة تضم عدة AZs.",
          "AZ = عزل فيزيائي كامل (Hardware/Power/Network) ضد الأعطال.",
          "التوزيع على أكتر من AZ داخل نفس الـ Region هو أساس الـ High Availability.",
        ],
      },
      {
        question:
          "ليه أغلب خدمات AWS بتكون Region-bound ومش Global زي IAM؟",
        level: "Senior / Trap",
        shortAnswer:
          "لسببين كبار: أولاً العزل ضد الأعطال (Fault Isolation) عشان لو Region حصل فيها مشكلة متوقعش باقي العالم. ثانياً الامتثال القانوني (Data Sovereignty / GDPR) عشان AWS تضمن إن بياناتك وسيرفراتك عمرها ما تتنقل لدولة تانية من غير قرار صريح منك. أما IAM فهي Global لأن الهوية والصلاحيات لازم تدير الحساب كله مركزياً.",
        keyPoints: [
          "الـ Region-bound يحمي من انتشار الأعطال عالمياً (Blast Radius صغير).",
          "يضمن احترام قوانين بقاء البيانات في بلدها (GDPR).",
          "خدمات زي EC2 و RDS هي Region-bound، بينما IAM و Route 53 هي Global.",
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPTER 6 — AWS OUTPOSTS: AWS INSIDE YOUR BUILDING (ورقة 13)
  // =========================================================================
  {
    id: "aws-outposts",
    pageNumber: 6,
    sheetRef: "ورقة 13 – 15",
    tabLabel: "6. AWS Outposts",
    tabColor: "#f97316",
    tabTextColor: "#ffffff",
    badge: "Hybrid Infra • Rack في شركتك",
    title: "AWS Outposts: لما تجيب هاردوير AWS لحد مبنى شركتك!",
    subtitle:
      "الربط العبقري بين الـ Hybrid Cloud والبنية التحتية: لو شركتك محتاجة سيرفراتها جوه مبناها بس عايزة نفس أدوات وخدمات AWS — Outposts هو الحل!",
    penHighlightQuote:
      "AWS Outposts بتجيبلك Rack عليه Hardware خاص بـ AWS جوه مبنى شركتك (لحد 96 Rack!) — AWS هي اللي بتوصّله وتراقبه وإنت بتأجر الـ Capacity بس!",
    myNotes: [
      {
        term: "AWS Infrastructure → طبقة AWS Outposts",
        arabicNote:
          "AWS Outposts هي امتداد حقيقي لـ AWS Infrastructure بس بدل ما تكون في مراكز بيانات Amazon، بتيجي لحد عندك في شركتك!",
        highlight: "yellow",
      },
      {
        term: "إزاي بتشتغل AWS Outposts؟ (Rack بهاردوير AWS عندك)",
        arabicNote:
          "لو شركتك عندها مبنى وجواه أوضة سيرفرات، ومحتاج تشغّل عليه تطبيقاتك وقواعد بياناتك بدل ما تكون سيرفراتك في Amazon:",
        highlight: "mint",
        subItems: [
          "AWS بتجيبلك Rack (دولاب سيرفرات جاهز) عليه Hardware خاص بيهم.",
          "بتستخدم عليه نفس أدوات وخدمات AWS اللي متعود عليها (زي ECS و EC2 وغيرها) بنفس الـ Console والـ APIs!",
          "تطبيقاتك وقواعد بياناتك بتشتغل محلياً جوه مبنى شركتك بسرعة خرافية وبياناتك جوه مبناك.",
        ],
        tag: "Hybrid حقيقي",
      },
      {
        term: "مين المسئول عن التوصيل والمراقبة والـ Capacity؟",
        arabicNote: "دي أجمل نقطة في ورقة 13 و14 — بتجمع راحة الـ Cloud مع وجود الهاردوير عندك:",
        highlight: "sky",
        subItems: [
          "AWS هي اللي بتوصّل الـ Rack وتركّبه وتراقب الـ Hardware الأحدث وتعمله صيانة وتبدّل أي قطعة تبوظ!",
          "أنت بتأجر الـ Capacity (السعة) بس، وممكن تتوسع من Rack واحد لحد 96 Rack!",
          "مقاس الـ Rack القياسي هو 42U (حرف U معناه وحدة ارتفاع الأجهزة اللي بتركب جوه الـ Rack).",
          "في أجيال Gen 1 و Gen 2: بتديك أحدث Compute و Network، وتقدر تزود في الـ Capacity والـ Network عادي.",
        ],
        tag: "أرقام مهمة: 42U • حتى 96 Rack",
      },
      {
        term: "الـ High Availability وربط Outposts بالـ Parent Region (ورقة 14 و15)",
        arabicNote:
          "تفاصيل معمارية تقيلة جداً من ورقك (كلها صح 100% ومهمة للإنترفيو!):",
        highlight: "rose",
        subItems: [
          "Deploy → 2 Racks وليس Rack واحد! (عشان لو Rack واحد عطل تطبيقك ميتوقفش — High Availability).",
          "كل Outposts Rack بيكون مرتبط بـ Availability Zone (AZ) واحدة جوه Region اسمها الـ Parent Region.",
          "Data Plane (على الـ Outpost عندك): ده اللي بيشغّل تطبيقاتك والـ Containers (زي ECS) وقواعد البيانات محلياً في مبناك.",
          "Control Plane (في الـ Parent Region): الإدارة والأوامر (API calls) والـ Metrics & Logs دايماً بتروح للـ Parent Region!",
          "Service Link (مكتوبة Services linkes في الورق): قناة اتصال مشفّرة و Redundant (ليها مسار احتياطي) بتربط الـ Outpost بالـ Parent Region لنقل الـ Management Traffic والـ API calls.",
        ],
        tag: "معمارية متقدمة",
      },
    ],
    stickyWarning: {
      title: "📌 خلاصة القلم الأحمر (ليه Outposts مش مجرد Private Cloud عادي؟)",
      body: "في الـ Private Cloud العادي إنت اللي بتشتري الهاردوير وبتديره وبتتعامل مع أدوات مختلفة تماماً عن AWS. أما في AWS Outposts، فـ AWS هي اللي بتجيب الـ Rack وتركّبه وتراقب الهاردوير بتاعه جوه مبناك، وإنت بتديره من نفس AWS Console ونفس أدوات AWS (زي ECS و EC2) كأنه قطعة من AWS مزرعة جوه شركتك!",
    },
    glossary: [
      {
        term: "AWS Outposts",
        arabicMeaning:
          "خدمة مُدارة بالكامل من AWS بتجيب بنية AWS التحتية (هاردوير وخدمات وأدوات) تركّبها فعلياً جوه الـ Data Center أو مبنى شركتك.",
        quickExample:
          "مصنع أو مستشفى محتاج بياناته متطلعش بره المبنى + تأخير شبه صفر، فـ AWS تبعتله Outposts Rack يركب عنده.",
      },
      {
        term: "Server Rack (حتى 96 Rack)",
        arabicMeaning:
          "دولاب معدني قياسي (42U) مليان سيرفرات وشبكات متوصّلة ومجهّزة مسبقاً من AWS بتتحط في أوضة السيرفرات عندك، وممكن تكبّرها لحد 96 Rack.",
        quickExample:
          "عربية AWS توصل لمقر شركتك وتنزل Rack جاهز متوصل فيه كل السيرفرات والأسلاك وتشبكه في الكهرباء والإنترنت.",
      },
      {
        term: "Managed Hardware (مراقبة AWS)",
        arabicMeaning:
          "إن AWS تفضل تراقب حالة الهاردوير جوه شركتك عن بُعد وتعمل تحديثاته، ولو سيرفر عطل تبعت مهندس يبدّلهولك.",
        quickExample:
          "زي ماكينة القهوة المؤجّرة في الشركات: الشركة المورّدة هي اللي بتركبها وتصلّحها وإنت بتستخدمها بس.",
      },
      {
        term: "Capacity Rental (تأجير السعة)",
        arabicMeaning:
          "إنك بتأجّر السعة الحسابية والتخزينية الموجودة على الـ Outposts Rack بدلاً من الدخول في دوامة صيانة وشراء قطع غيار بنفسك.",
        quickExample:
          "تطلب Rack بسعة معينة من CPU و Storage حسب حجم تطبيقاتك، ولما تحتاج أكتر تزود Racks.",
      },
      {
        term: "Consistent Hybrid Experience",
        arabicMeaning:
          "نفس التجربة والأدوات (زي AWS Console و ECS و EC2) سواء التطبيق شغال في AWS Region أو على الـ Rack اللي في مبنى شركتك.",
        quickExample:
          "المبرمج مش محتاج يتعلم أدوات تانية: نفس الشاشة اللي بيدير بيها AWS بيدير بيها السيرفر اللي في الدور التاني!",
      },
      {
        term: "42U & Gen 1 / Gen 2",
        arabicMeaning:
          "42U هو الارتفاع القياسي لدولاب السيرفرات (حرف U = Rack Unit لقياس ارتفاع كل جهاز جواه)، و Gen 1 / Gen 2 هما أجيال هاردوير Outposts (Gen 2 أحدث في الـ Compute والـ Network).",
        quickExample:
          "تختار Outposts Gen 2 عشان تاخد أحدث معالجات وأعلى سرعة شبكة وسعة أكبر.",
      },
      {
        term: "Data Plane vs Control Plane",
        arabicMeaning:
          "الـ Data Plane هو «مساحة الشغل الفعلي» (تطبيقاتك و ECS وبياناتك شغالة محلياً على الـ Outpost)، أما الـ Control Plane فهو «غرفة الإدارة والأوامر» ودي موجودة في الـ Parent Region.",
        quickExample:
          "العملاء بيكلموا التطبيق محلياً (Data Plane)، لكن لما تعمل Launch لسيرفر جديد أو تبعت Logs الأمر بيمر على الـ Parent Region (Control Plane).",
      },
      {
        term: "Service Link (Redundant)",
        arabicMeaning:
          "وصلة شبكة مشفّرة ومزدوجة (Redundant عشان لو خط قطع التاني يشيل) بتربط الـ Outpost بالـ Parent Region لنقل أوامر الإدارة (Management Traffic) والـ API والـ Metrics & Logs.",
        quickExample:
          "لو الـ Service Link اتقطع مؤقتاً، تطبيقاتك المحلية بتفضل شغالة شوية، لكن مبتقدرش تعمل تغييرات إدارة جديدة لحد ما يرجع.",
        noteFromPaper: "Services linkes / reductant",
      },
    ],
    mindMap: {
      title: "خريطة AWS Outposts (إزاي AWS بتدخل مبنى شركتك)",
      subtitle:
        "اضغط على كل عنصر عشان تفهم الربط بين مبنى شركتك و AWS Region ودور الـ Outposts Rack",
      height: 360,
      nodes: [
        {
          id: "awsregion",
          label: "AWS Region",
          sublabel: "الإدارة والمراقبة والـ Console",
          x: 680,
          y: 80,
          w: 200,
          h: 62,
          shape: "ellipse",
          color: "yellow",
          isLtr: true,
          details:
            "الـ Outposts Rack اللي عندك بيكون مربوط بأقرب AWS Region عشان تاخد نفس لوحة التحكم (Console) والمراقبة المستمرة والتحديثات من AWS.",
        },
        {
          id: "delivery",
          label: "AWS توصّل وتراقب",
          sublabel: "تركيب وصيانة الهاردوير",
          x: 410,
          y: 80,
          w: 205,
          h: 60,
          shape: "box",
          color: "blue",
          details:
            "AWS هي المسئولة عن شحن الـ Rack لمبنى شركتك، توصيله، مراقبة صحة الهاردوير 24/7، وتبديل أي جزء يعطل — مفيش همّ صيانة أجهزة عليك!",
        },
        {
          id: "building",
          label: "مبنى شركتك (On-Prem)",
          sublabel: "تطبيقاتك وقواعد بياناتك محلياً",
          x: 145,
          y: 80,
          w: 200,
          h: 62,
          shape: "box",
          color: "rose",
          details:
            "الـ Rack بيتحط جوه مبنى شركتك أو الـ Data Center الخاصة بيك، فبياناتك بتفضل محلية (Data Residency) وزمن الاستجابة للأجهزة جوه المبنى شبه صفر!",
          realExample:
            "مصنع روبوتات، مستشفى بأجهزة أشعة ضخمة، أو بنك عليه رقابة صارمة.",
        },
        {
          id: "rack",
          label: "AWS Outposts Rack",
          sublabel: "هاردوير AWS (من 1 حتى 96 Rack)",
          x: 270,
          y: 255,
          w: 245,
          h: 66,
          shape: "box",
          color: "orange",
          isLtr: true,
          details:
            "دولاب سيرفرات عليه هاردوير AWS الأصلي. إنت بتأجّر الـ Capacity اللي محتاجها وتقدر تكبر من Rack واحد لحد 96 Rack متصلين مع بعض كأنهم mini-AWS جوه شركتك!",
        },
        {
          id: "tools",
          label: "نفس أدوات AWS",
          sublabel: "EC2 • ECS • RDS • Storage",
          x: 590,
          y: 255,
          w: 225,
          h: 66,
          shape: "pill",
          color: "green",
          details:
            "بدل ما تتعلم أدوات قديمة مختلفة للـ On-Premise، بتستخدم نفس خدمات AWS (زي ECS و EC2 وقواعد البيانات) بنفس الأسلوب والـ Security!",
          extraTip:
            "ده بيوفر وقت تدريب الفريق وبيخلّي نقل التطبيقات بين شركتك و AWS Region سهل جداً.",
        },
      ],
      edges: [
        { from: "awsregion", to: "delivery", label: "إدارة عن بُعد" },
        { from: "delivery", to: "building", label: "توصيل الـ Rack" },
        { from: "building", to: "rack", label: "جوه المبنى" },
        { from: "rack", to: "tools", label: "يشغّل" },
        { from: "awsregion", to: "tools", dashed: true, label: "نفس الـ Console" },
      ],
    },
    deepDives: [
      {
        title: "إمتى شركة فعلاً تدفع في AWS Outposts بدل ما تشتغل على AWS Region عادي؟",
        explanation:
          "في 3 سيناريوهات ذهبية بتتكرر دايماً في امتحانات AWS:\n1️⃣ Ultra-Low Latency محلي: زي خطوط إنتاج مصانع أو روبوتات جراحية أو بث تلفزيوني حي محتاج استجابة في أجزاء من المللي ثانية جوه نفس المبنى.\n2️⃣ Local Data Processing: أجهزة بتنتج تيرابايتس من البيانات يومياً (زي أجهزة الأشعة أو المصانع) صعب ترفعها كلها على الإنترنت لحظياً.\n3️⃣ Data Residency صارم: قانون بلد أو بنك بيشترط إن البيانات متخرجش من مبنى المؤسسة نهائياً (حتى لو مفيش AWS Region في البلد دي!).",
        analogy:
          "لو عايز بيتزا سخنة في ثانيتها وممنوع تخرج بره بيتك — بدل ما تطلب دليفري من الفرع (AWS Region)، المطعم بيجيبلك فرن وشيف خاص بيه جوه مطبخك (AWS Outposts)!",
      },
      {
        title: "إيه مسئوليتك إنت في مبنى شركتك مع AWS Outposts؟",
        explanation:
          "رغم إن AWS هي اللي بتوصّل وتراقب وتصلّح الهاردوير اللي جوه الـ Rack، إنت لسه مسئول عن «الأوضة» اللي الـ Rack قاعد فيها: الكهرباء، التبريد، الاتصال بالإنترنت، والأمن الفيزيائي (محدش غريب يدخل أوضة السيرفرات ويفصل الكابلات!).",
        warning:
          "AWS Outposts محتاج اتصال إنترنت مستقر مع أقرب AWS Region عشان المراقبة والإدارة. ومش مناسب للشركات الصغيرة عشان تكلفته عالية ومصمم للـ Enterprises.",
      },
    ],
    comparison: {
      title: "مقارنة عملية: AWS Region العادي vs AWS Outposts",
      subtitle:
        "بدّل بين التابين وشوف الفرق بين تشغيل تطبيقك في داتا سنتر Amazon وبين تشغيله على Rack جوه مبنى شركتك",
      left: {
        tabLabel: "AWS Region (في مراكز Amazon)",
        badge: "الاختيار الأساسي لـ 95% من الشركات",
        title: "تشغيل التطبيقات والبيانات داخل Data Centers تابعة لـ AWS",
        scenario:
          "موقع ويب، تطبيق موبايل، أو نظام SaaS بيخدم مستخدمين عبر الإنترنت من أي مكان.",
        howItWorks: [
          "بتختار أقرب AWS Region لمستخدمينك من على الإنترنت.",
          "مفيش أي Rack ولا هاردوير ولا كهرباء ولا تبريد في مقر شركتك.",
          "بتستفيد من كل خدمات AWS (أكتر من 200 خدمة) و Multi-AZ تلقائي.",
          "تقدر تبدأ بـ 0 دولار (Free Tier) وتدفع Pay-as-you-go بالثانية.",
        ],
        pros: [
          "أرخص بكتير ومفيش التزام طويل ولا مكان فيزيائي في شركتك.",
          "أمن فيزيائي وكهرباء وتبريد مسئولية AWS بنسبة 100%.",
          "كل خدمات AWS وتوسّع لا نهائي متاحين فوراً.",
        ],
        cons: [
          "البيانات موجودة في Data Center تابعة لـ AWS مش جوه مبنى شركتك.",
          "لو بلدك مفيهاش AWS Region وعندك قانون صارم لبقاء البيانات محلياً، ممكن يكون فيه قيد.",
        ],
        whenToChoose:
          "الخيار الافتراضي والأوفر لأغلب المشاريع والتطبيقات العادية طالما مفيش سبب قانوني أو تقني يجبر السيرفرات إنها تكون جوه مبناك.",
      },
      right: {
        tabLabel: "AWS Outposts (Rack في مبناك)",
        badge: "Hybrid متقدم • حتى 96 Rack",
        title: "إحضار هاردوير وخدمات AWS داخل مبنى شركتك",
        scenario:
          "مصنع ذكي، مستشفى كبير، أو بنك في دولة مفيهاش AWS Region ومحتاج بياناته تفضل جوه مبناه لكنه عايز نفس أدوات AWS (زي ECS و EC2).",
        howItWorks: [
          "بتطلب السعة (Capacity) اللي محتاجها من AWS (من Rack واحد لحد 96 Rack).",
          "AWS بتجيب الـ Rack وتوصّله جوه أوضة السيرفرات في مبنى شركتك.",
          "بتشغّل تطبيقاتك وقواعد بياناتك محلياً بنفس أدوات و Console بتوع AWS.",
          "AWS بتراقب الهاردوير عن بُعد وتصينه، وإنت بتوفر الكهرباء والتبريد وأمان الأوضة.",
        ],
        pros: [
          "أقل Latency ممكن للأجهزة والمستخدمين جوه نفس المبنى.",
          "البيانات متطلعش بره مبنى شركتك مع استخدام نفس أدوات AWS الحديثة.",
          "مفيش وجع دماغ شراء وصيانة وتبديل هاردوير — AWS بتديره وتراقبه.",
        ],
        cons: [
          "تكلفة عالية (تأجير Rack كامل مش سيرفر صغير) ومناسب للـ Enterprises.",
          "إنت المسئول عن توفير المكان والكهرباء والتبريد والأمن الفيزيائي للمبنى.",
        ],
        whenToChoose:
          "تختاره بس لو عندك احتياج حقيقي لـ Hybrid جوه مبناك: Data Residency صارم، معالجة بيانات ضخمة محلياً، أو Ultra-Low Latency مع أجهزة المصنع/المبنى.",
      },
    },
    quizQuestions: [
      {
        question:
          "مصنع ضخم عنده روبوتات محتاجة استجابة لحظية من سيرفرات جوه نفس مبنى المصنع، لكن الفريق متعود على خدمات AWS زي EC2 و ECS ومش عايز يدير هاردوير بنفسه. إيه الحل المثالي من AWS؟",
        options: [
          "AWS Free Tier",
          "AWS Outposts",
          "Amazon Chime",
          "تغيير الـ Instance Type فقط",
        ],
        correctIndex: 1,
        explanation:
          "AWS Outposts بتجيب Rack بهاردوير AWS لحد مبنى المصنع وتخليك تشغّل نفس خدمات AWS (زي ECS و EC2) محلياً مع إدارة ومراقبة الهاردوير من AWS.",
        tag: "AWS Outposts",
      },
      {
        question:
          "في AWS Outposts، مين المسئول عن توصيل الـ Rack ومراقبة وصيانة الـ Hardware اللي جواه؟",
        options: [
          "فريق الشركة يشتري الهاردوير من السوق ويجمّعه بنفسه",
          "AWS هي اللي بتوصّل الـ Rack وتراقب وتصين الـ Hardware وإنت بتأجّر الـ Capacity",
          "خدمة IAM بتعمل الصيانة أوتوماتيك",
          "شركة GDPR الأوروبية",
        ],
        correctIndex: 1,
        explanation:
          "زي ما في ورقة 13: AWS بتجيبلك الـ Rack وتوصّله وتراقب الـ Hardware، وإنت بتأجّر الـ Capacity بس (تقدر توصل لحد 96 Rack).",
        tag: "Managed Hardware",
      },
      {
        question:
          "تقدر تتوسّع بـ AWS Outposts جوه الـ Data Center بتاعة شركتك لحد كام Rack؟",
        options: ["Rack واحد بس", "5 Racks بحد أقصى", "لحد 96 Rack", "ملهاش Racks أصلاً"],
        correctIndex: 2,
        explanation:
          "زي ما مكتوب في ورقك بالظبط: AWS Outposts بتبدأ من Rack وتقدر تتوسع معاك لحد 96 Rack جوه مبنى شركتك!",
        tag: "Outposts Scale",
      },
    ],
    interviewQuestions: [
      {
        question:
          "يعني إيه AWS Outposts؟ وإيه المشكلة اللي بيحلها؟",
        level: "Junior",
        shortAnswer:
          "AWS Outposts هي خدمة بتخلّي AWS تجيبلك Rack عليه الهاردوير الخاص بيها وتركّبه جوه مبنى شركتك، فتشغّل تطبيقاتك وقواعد بياناتك محلياً بنفس أدوات AWS (زي EC2 و ECS). بتحل مشكلة الشركات اللي محتاجة Hybrid Cloud: بيانات تفضل جوه المبنى أو Latency شبه صفر، من غير ما تخسر تجربة وأدوات AWS.",
        keyPoints: [
          "امتداد لـ AWS Infrastructure جوه مبنى شركتك (حتى 96 Rack).",
          "AWS بتوصّل وتراقب وتصين الهاردوير وإنت بتأجّر الـ Capacity.",
          "نفس الـ AWS Console والـ APIs والخدمات زي ECS.",
        ],
      },
      {
        question:
          "إيه الفرق بين إن شركة تبني Private Cloud تقليدي وبين إنها تستخدم AWS Outposts؟",
        level: "Mid",
        shortAnswer:
          "في الـ Private Cloud التقليدي، الشركة بتشتري هاردوير من موردين مختلفين وتبني أدوات إدارة مختلفة عن AWS وتتحمل صيانة وتحديث الهاردوير بنفسها. في AWS Outposts، الهاردوير مُدار ومُراقب بالكامل من AWS، والمهندسين بيشتغلوا بنفس خدمات وأدوات AWS الموحّدة بين السحابة والمبنى.",
        keyPoints: [
          "Consistent Hybrid Experience (أداة واحدة للـ Cloud والـ On-Prem).",
          "تقليل عبء صيانة الهاردوير لأن AWS تراقبه وتبدّله.",
          "التكامل السلس مع أقرب AWS Region.",
        ],
      },
      {
        question:
          "عميل عنده AWS Outposts جوه مبنى شركته، وسألك عن مسئولية الأمان الفيزيائي للـ Rack — مين المسئول: العميل ولا AWS؟",
        level: "Senior / Trap",
        shortAnswer:
          "هنا بتتغير قاعدة المسئولية المشتركة شوية! في AWS Region العادي، AWS مسئولة عن الأمن الفيزيائي للمبنى. لكن مع AWS Outposts، الـ Rack موجود جوه مبنى العميل نفسه؛ فـ AWS مسئولة عن سلامة ومراقبة الهاردوير جوه الـ Rack، بينما العميل مسئول عن الأمن الفيزيائي للأوضة والكهرباء والتبريد والاتصال بالشبكة!",
        keyPoints: [
          "سؤال فخ ممتاز في امتحانات AWS Solutions Architect و Cloud Practitioner.",
          "الأمن الفيزيائي للمبنى + الكهرباء + التبريد = مسئولية العميل في Outposts.",
          "مراقبة وصيانة وتبديل هاردوير الـ Rack نفسه = مسئولية AWS.",
        ],
      },
    ],
  },
];
