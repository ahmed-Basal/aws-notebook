import type { ChapterPage } from "@/types/notebook";

export const chaptersPart1: ChapterPage[] = [
  // =========================================================================
  // CHAPTER 1 — CLOUD COMPUTING & AWS ECONOMICS (ورقة 1 + 6)
  // =========================================================================
  {
    id: "cloud-foundations",
    pageNumber: 1,
    sheetRef: "ورقة 1 + 6 + 23",
    tabLabel: "1. Cloud & AWS",
    tabColor: "#f59e0b",
    tabTextColor: "#ffffff",
    badge: "الأساسيات • الاقتصاديات",
    title: "يعني إيه Cloud Computing؟ من الـ On-Premise لـ AWS",
    subtitle:
      "ليه زمان كنت محتاج تشتري هاردوير وداتا سنتر بنفسك، وإزاي الـ Cloud خلّى Startup من 5 أشخاص يبني Infrastructure عالمية في دقيقة وبسعر قليل!",
    penHighlightQuote:
      "بدل ما تشتري أنت هاردوير وتبني Data Center، الـ Cloud بيديك Infrastructure في دقيقة On-Demand وبتدفع قليل بسبب الـ Economics of Scale.",
    myNotes: [
      {
        term: "On-Premise → فترة مثلاً بيكون عندك سيرفراتك",
        arabicNote:
          "في النظام القديم (On-Premise)، شركتك لازم تشتري هاردوير وسيرفرات وتبني أوضة Data Center عندك في المكان، وتصرف على الكهرباء والتبريد والصيانة قبل ما تكتب سطر واحد لشغلك.",
        highlight: "rose",
        subItems: [
          "مش عاوز تشتري هاردوير → بالنسبة للـ Cloud بدل ما تشتري أنت هاردوير، بتأجّره جاهز وقت ما تحتاجه.",
        ],
        tag: "النظام التقليدي",
      },
      {
        term: "Cloud Providers (مزوّدي الخدمة السحابية)",
        arabicNote:
          "الشركات العملاقة اللي عندها ملايين السيرفرات وتأجّرهالك عبر الإنترنت:",
        highlight: "yellow",
        subItems: [
          "AWS (Amazon Web Services) ← أول واحدة عملت الفكرة وفتحت سوق الـ Cloud",
          "Azure (من مايكروسوفت)",
          "Google Cloud (GCP من جوجل)",
        ],
        tag: "عمالقة الكلاود",
      },
      {
        term: "AWS → Startup من 5 أشخاص (قبل كده مكنش ينفع!)",
        arabicNote:
          "زمان عشان تفتح شركة تكنولوجي وتشغّل موقع كبير كنت محتاج ملايين عشان تشتري سيرفرات. دلوقتي مع AWS، تيم Startup من 5 أشخاص بس يقدر يشغّل Infrastructure زي الشركات العالمية في دقيقة واحدة!",
        highlight: "mint",
        subItems: [
          "Infrastructure → زمان كانت [Data Center]، دلوقتي بقت (Cloud) ← بتجهز في [دقيقة]",
        ],
      },
      {
        term: "On-Demand & AWS Console (CPU + Storage)",
        arabicNote:
          "مفهوم On-Demand يعني «وقت الطلب»: تطلب سيرفرات لتجارب أو مواقف ومشاريع معينة وتشتغل معاك فوراً من لوحة التحكم (AWS Console) اللي بتديك الـ CPU والـ Storage اللي محتاجهم بضغطة زر.",
        highlight: "sky",
        subItems: [
          "On-Demand → وقت الطلب: سيرفرات لتجارب وحالات/مواقف معينة وتقفلها لما تخلص",
          "AWS → Console → بيديني CPU و Storage فوراً",
        ],
      },
      {
        term: "Economics of Scale & Free Tier (ليه الأسعار قليلة؟)",
        arabicNote:
          "السبب اللي بيخليك تدفع قليل على AWS (الأسعار قليلة) هو مبدأ «اقتصاديات الحجم» (Economics of Scale):",
        highlight: "yellow",
        subItems: [
          "عندهم ملايين الـ Data Centers وعندهم أنظمة تبريد وكهرباء عملاقة على مستوى العالم",
          "لأنهم بيشتروا كميات ضخمة جداً (بالجملة) من السيرفرات والهاردوير ← بياخدوا تخفيض كبير جداً فبيقدروا يبيعولك الخدمة بسعر أرخص بكتير من لو اشتريت سيرفر لوحدك!",
          "Free Tier → لمدة سنة كاملة بيديك سيرفر كامل وخدمات مجانية تتعلم وتجرّب عليها لمدة سنة",
        ],
        tag: "مهم جداً للامتحان",
      },
      {
        term: "CapEx vs OpEx (مقارنة التكلفة من ورقة 23)",
        arabicNote:
          "الفرق المالي الأساسي بين إنك تشتري سيرفرات لنفسك وبين إنك تأجّر من AWS (كانت مكتوبة Operator Ex في الورق والصحيح OpEx = Operational Expenditure):",
        highlight: "mint",
        subItems: [
          "CapEx (Capital Expenditure): دفعة كبيرة مقدم لشراء سيرفرات وهاردوير (زي On-Premise أو Outposts مقدم) مقابل إنها تشتغل وتجيبلك عائد في السنين الجاية.",
          "OpEx (Operational Expenditure): تكلفة تشغيل مستمرة — حاجة بتدفعها على قد استخدامك الشهري للسيرفرات (Pay-as-you-go) من غير مبلغ ضخم مقدم.",
        ],
        tag: "مهم جداً للامتحان",
      },
    ],
    stickyWarning: {
      title: "📌 خلاصة القلم الأحمر (ليه AWS أرخص من إنك تشتري سيرفر؟)",
      body: "الفكرة مش بس إنك بتوفر تمن السيرفر في الأول — الفكرة إن AWS بتشتري ملايين السيرفرات بالجملة (Economics of Scale)، فالتكلفة عليها أرخص بكتير، وكمان إنت بتدفع على قد استخدامك بس (Pay-as-you-go) مش على سيرفر قاعد فاضي بالليل!",
    },
    glossary: [
      {
        term: "On-Premise",
        fullName: "On-Premises Infrastructure",
        arabicMeaning:
          "إن السيرفرات والهاردوير تكون مملوكة لشركتك وموجودة فعلياً جوه مبنى الشركة تحت إدارتك الكاملة.",
        quickExample:
          "شركة بتشتري 10 سيرفرات وتحطهم في أوضة مكيفة جوه مقرها وتعيّن مهندسين يصينوهم.",
      },
      {
        term: "Cloud Provider",
        arabicMeaning:
          "الشركة اللي بتملك داتا سنترز عملاقة حول العالم وبتأجّرلك منها موارد كمبيوتر (سيرفرات، تخزين، شبكات) أونلاين.",
        quickExample: "زي AWS (أول واحدة)، Microsoft Azure، و Google Cloud.",
      },
      {
        term: "Infrastructure",
        arabicMeaning:
          "البنية التحتية اللي بيشغّل عليها التطبيق: السيرفرات، التخزين، الشبكة، والكهرباء والتبريد.",
        quickExample:
          "الأساس اللي بتبني عليه عمارة (التطبيق بتاعك هو الشقق، والسيرفرات والشبكة هي الأساس).",
      },
      {
        term: "Data Center",
        arabicMeaning:
          "مبنى ضخم مليان آلاف السيرفرات متوصلة ببعض، فيه كهرباء احتياطية وتبريد قوي وحماية أمنية عالية.",
        quickExample: "المصنع الفعلي اللي جواه أجهزة AWS اللي بتشغّل مواقعنا.",
      },
      {
        term: "On-Demand",
        arabicMeaning:
          "تحت الطلب — تاخد الموارد (سيرفرات/تخزين) في اللحظة اللي تحتاجها وتوقفها أول ما تخلص من غير عقود طويلة.",
        quickExample:
          "زي أوبر: بتطلب عربية وقت مشوارك بس ومش مضطر تشتري عربية وتدفع صيانتها طول السنة.",
      },
      {
        term: "AWS Console",
        arabicMeaning:
          "لوحة التحكم الرسومية على المتصفح اللي بتدخل منها تختار الـ CPU والـ Storage وتدير كل خدمات AWS بسهولة.",
        quickExample:
          "صفحة الويب اللي بتفتحها على AWS وتدوس Launch عشان تشغّل سيرفر في دقيقة.",
      },
      {
        term: "Economics of Scale",
        arabicMeaning:
          "اقتصاديات الحجم: كل ما الشركة تكبر وتشتري هاردوير وطاقة بكميات مليونية، سعر الوحدة عليها بيقل جداً فتنزل السعر للعملاء.",
        quickExample:
          "السوبرماركت الكبير بيشتري مليون كرتونة فيبيع أرخص من المحل الصغير اللي بيشتري 5 كراتين.",
      },
      {
        term: "Free Tier",
        arabicMeaning:
          "باقة مجانية من AWS بتديك خدمات وسيرفر تجريبي لمدة 12 شهر عشان تتعلم وتبني مشاريع صغيرة من غير ما تدفع.",
        quickExample:
          "تشغّل سيرفر صغير مجاني سنة كاملة تتدرّب عليه وتبني بورتفوليو أو MVP.",
      },
      {
        term: "CapEx vs OpEx",
        fullName: "Capital vs Operational Expenditure",
        arabicMeaning:
          "CapEx هو المصروف الرأسمالي (دفعة كبيرة مقدماً لشراء سيرفرات وهاردوير لسنين)، أما OpEx فهو المصروف التشغيلي المستمر (تدفع على قد استخدامك شهرياً).",
        quickExample:
          "شراء سيرفر On-Premise بـ 200 ألف مقدم = CapEx. دفع 50 دولار شهرياً لـ AWS = OpEx.",
        noteFromPaper: "Cap Ex / Operator Ex",
      },
    ],
    mindMap: {
      title: "خريطة التحول من الـ On-Premise للـ Cloud",
      subtitle:
        "اضغط على أي مربع عشان تفهم إزاي الـ Cloud غيّر طريقة بناء الشركات من أول يوم",
      height: 350,
      nodes: [
        {
          id: "onprem",
          label: "On-Premise",
          sublabel: "شراء هاردوير + داتا سنتر",
          x: 685,
          y: 80,
          w: 185,
          h: 60,
          shape: "box",
          color: "rose",
          isLtr: true,
          details:
            "الطريقة التقليدية القديمة: قبل ما تبدأ مشروعك، بتدفع مبالغ ضخمة مقدماً (CapEx) عشان تشتري سيرفرات وتجهز مكان وتبريد، ولو المشروع منجحش الهاردوير بيفضل معاك خسارة.",
          realExample:
            "شركة زمان كانت بتستنى 3 شهور عشان السيرفرات تتشحن وتتركّب وتتوصل بالإنترنت.",
        },
        {
          id: "cloud",
          label: "Cloud Providers",
          sublabel: "AWS • Azure • GCP",
          x: 410,
          y: 80,
          w: 195,
          h: 64,
          shape: "ellipse",
          color: "yellow",
          isLtr: true,
          details:
            "AWS كانت أول شركة تطلق فكرة تأجير البنية التحتية السحابية للجمهور (2006)، وبعدها دخلت Azure و Google Cloud. حولت الـ Infrastructure من شهور لـ دقيقة واحدة!",
          extraTip:
            "الـ Cloud حولت المصروفات من CapEx (رأس مال ضخم مقدم) إلى OpEx (مصروف تشغيلي شهري على قد استخدامك).",
        },
        {
          id: "ondemand",
          label: "On-Demand",
          sublabel: "وقت الطلب في دقيقة",
          x: 135,
          y: 80,
          w: 180,
          h: 60,
          shape: "box",
          color: "blue",
          isLtr: true,
          details:
            "تفتح AWS Console وتطلب CPU و Storage وتجارب أو سيرفرات لموقف معين، وفي دقيقة السيرفر شغال. خلصت التجربة؟ اقفله ومش هتدفع جنيه زيادة.",
          realExample:
            "تيم Startup من 5 أشخاص بيعمل تجربة لميزة جديدة يومين، ويقفل السيرفرات بعد ما يخلص.",
        },
        {
          id: "startup",
          label: "Startup (5 أشخاص)",
          sublabel: "ينافس الشركات العملاقة",
          x: 165,
          y: 255,
          w: 190,
          h: 62,
          shape: "pill",
          color: "green",
          details:
            "قبل الـ Cloud مكنش ينفع 5 شباب يعملوا تطبيق يخدم ملايين المستخدمين لأن تكلفة الهاردوير كانت مستحيلة. النهاردة بنفس البنية التحتية اللي بتستخدمها Netflix!",
          extraTip:
            "الميزة دي اسمها Agility (السرعة والمرونة في التجربة والابتكار بدون خوف من الخسارة).",
        },
        {
          id: "eos",
          label: "Economics of Scale",
          sublabel: "ملايين السيرفرات = سعر أقل",
          x: 445,
          y: 255,
          w: 210,
          h: 62,
          shape: "box",
          color: "purple",
          isLtr: true,
          details:
            "AWS بتبني ملايين السيرفرات ومراكز التبريد وتشتري بالجملة فتخفّض التكلفة بشكل هائل، وتديك Free Tier سنة كاملة وأسعار أقل بكتير من شرائك الشخصي.",
          realExample:
            "تخفيضات AWS اتكررت أكتر من 100 مرة على مدار السنين بسبب كِبر حجمها.",
        },
        {
          id: "console",
          label: "AWS Console",
          sublabel: "CPU + Storage بضغطة زر",
          x: 695,
          y: 255,
          w: 170,
          h: 60,
          shape: "box",
          color: "orange",
          isLtr: true,
          details:
            "البوابة اللي بتتحكم منها في مواردك السحابية: تختار حجم المعالج (CPU)، مساحة التخزين (Storage)، والرامات وتشغّلهم في ثواني.",
        },
      ],
      edges: [
        { from: "onprem", to: "cloud", label: "التحول إلى" },
        { from: "cloud", to: "ondemand", label: "في دقيقة" },
        { from: "ondemand", to: "startup", label: "يمكّن" },
        { from: "cloud", to: "eos", label: "ليه رخيص؟" },
        { from: "cloud", to: "console", label: "التحكم عبر" },
        { from: "eos", to: "startup", dashed: true, label: "Free Tier" },
      ],
    },
    deepDives: [
      {
        title: "الفرق بين CapEx و OpEx — سر نجاح الـ Cloud",
        explanation:
          "في عالم الشركات، لما تشتري سيرفرات ومبنى قبل ما تكسب جنيه ده اسمه CapEx (مصروف رأسمالي مقدم وضخم). في الـ Cloud، إنت مش بتشتري هاردوير؛ إنت بتدفع فاتورة شهرية على قد ما استهلكت وده اسمه OpEx (مصروف تشغيلي مرن). ده اللي خلّى أي Startup صغير يبدأ بتكلفة قريبة من الصفر!",
        analogy:
          "زي الفرق بين إنك تشتري محطة كهرباء لبيتك (CapEx) وبين إنك تدفع فاتورة الكهرباء آخر الشهر على قد استهلاك العداد (OpEx).",
      },
      {
        title: "ليه الـ Free Tier مش معناه إن كل حاجة ببلاش للأبد؟",
        explanation:
          "AWS بتديك Free Tier عشان تتعلم وتجرّب (فيها خدمات مجانية لمدة 12 شهر زي سيرفر صغير، وخدمات مجانية دايماً بحد أقصى معين). لكن لو شغّلت سيرفر كبير خارج حدود الـ Free Tier أو نسيته شغال بعد السنة، هتتحاسب عليه عادي.",
        warning:
          "دائماً اعمل Billing Alarm (تنبيه فاتورة) على حسابك في AWS عشان لو استهلكت حاجة برا الـ Free Tier يبعتلك إيميل فوراً قبل ما تدفع!",
      },
    ],
    comparison: {
      title: "مقارنة واقعية: On-Premise vs AWS Cloud",
      subtitle:
        "بدّل بين التابين وشوف لو 5 أشخاص عايزين يطلقوا تطبيق أونلاين، إيه اللي بيحصل في الحالتين",
      left: {
        tabLabel: "On-Premise (سيرفراتك عندك)",
        badge: "الطريقة التقليدية",
        title: "شراء وبناء Data Center داخل الشركة",
        scenario:
          "تيم عايز يطلق موقع تجارة إلكترونية وقرر يشتري سيرفرات ويحطها في مقر الشركة ويديرها بنفسه.",
        howItWorks: [
          "بتخمّن عدد المستخدمين اللي هيجولك بعد سنة وتشتري سيرفرات على أساس التخمين ده.",
          "بتدفع تمن الهاردوير بالكامل مقدماً وتستنى أسابيع أو شهور للشحن والتركيب.",
          "بتجهّز أوضة مكيفة، كهرباء احتياطية (UPS)، إنترنت سريع، وفريق صيانة 24 ساعة.",
          "لو التخمين طلع غلط والناس كتيرة فجأة، الموقع يقع؛ ولو الناس قليلة، دفعت فلوس في سيرفرات فاضية!",
        ],
        pros: [
          "تحكم فيزيائي 100% في الأجهزة والأسلاك والبيانات جوه مبناك.",
          "مناسب لو عندك قوانين صارمة جداً تمنع خروج أي بيانات بره المبنى.",
        ],
        cons: [
          "تكلفة بداية ضخمة جداً (مستحيلة على Startup من 5 أشخاص).",
          "بطء شديد في التجهيز (أسابيع وشهور بدل دقيقة).",
          "إنت المسئول عن أعطال الهاردوير والتبريد والكهرباء والأمن الفيزيائي.",
        ],
        whenToChoose:
          "تختاره بس لو إنت مؤسسة كبيرة عندها أصلاً Data Center شغالة أو لوائح حكومية/بنكية تمنع تماماً استخدام الـ Cloud العام.",
      },
      right: {
        tabLabel: "AWS Cloud (سحابة تحت الطلب)",
        badge: "الطريقة الحديثة",
        title: "تأجير Infrastructure جاهزة On-Demand على AWS",
        scenario:
          "نفس التيم (5 أشخاص) فتح حساب AWS، استخدم الـ Free Tier، وشغّل تطبيقه في أقل من ساعة.",
        howItWorks: [
          "بتدخل على AWS Console وتختار الـ CPU والـ Storage اللي محتاجهم حالاً بس.",
          "في دقيقة واحدة السيرفر جاهز وشغال وتقدر ترفع عليه تطبيقك للناس.",
          "لو حبيت تعمل تجربة لميزة جديدة، بتفتح سيرفر مؤقت وتقفله بعد ساعتين وتدفع تمن الساعتين بس.",
          "بفضل Economics of Scale، السعر اللي بتدفعه أقل بكتير من تكلفة تشغيل نفس السيرفر عندك.",
        ],
        pros: [
          "تكلفة بداية شبه صفرية + Free Tier لمدة سنة كاملة للتجربة.",
          "سرعة خرافية: Infrastructure في دقيقة بدل شهور.",
          "مفيش تخمين لسعة السيرفرات ولا وجع دماغ تبريد وصيانة هاردوير.",
        ],
        cons: [
          "لازم تراقب الفاتورة كويس عشان متنساش موارد شغالة ملهاش لازمة.",
          "بتعتمد على الإنترنت وعلى مزوّد الخدمة في البنية التحتية الفيزيائية.",
        ],
        whenToChoose:
          "الخيار الأول للـ Startups وأغلب الشركات الحديثة اللي عايزة سرعة ابتكار، تكلفة منخفضة، وقدرة على الوصول للعالم كله فوراً.",
      },
    },
    quizQuestions: [
      {
        question:
          "إيه السبب الاقتصادي الرئيسي اللي بيخلّي AWS تقدر تقدم أسعار سيرفرات أرخص بكتير من إنك تشتري سيرفراتك بنفسك؟",
        options: [
          "لأن سيرفرات AWS مستعملة وقديمة",
          "بسبب مبدأ Economics of Scale (الشراء والتشغيل بملايين السيرفرات بالجملة)",
          "لأن الـ On-Premise مفيهوش CPU أو Storage",
          "لأن AWS بتشتغل بدون كهرباء وتبريد",
        ],
        correctIndex: 1,
        explanation:
          "مبدأ Economics of Scale (اقتصاديات الحجم) معناه إن AWS بتشتري وتدير ملايين السيرفرات والـ Data Centers بالجملة، فتكلفة السيرفر عليها بتقل جداً وتنعكس في أسعار أقل للعملاء.",
        tag: "Economics of Scale",
      },
      {
        question:
          "فريق Startup من 5 أشخاص عايز يعمل تجربة تقنية لمدة 3 أيام بس على سيرفرات قوية وبعدها يقفلها وميدفعش تاني. إيه المفهوم السحابي اللي بيحقق ده؟",
        options: [
          "On-Premise Data Center",
          "On-Demand Delivery (الموارد تحت الطلب)",
          "شراء هاردوير دائم في مقر الشركة",
          "الـ Fixed Yearly Contract",
        ],
        correctIndex: 1,
        explanation:
          "الـ On-Demand معناه إنك تطلب السيرفرات والموارد وقت الحاجة في دقيقة واحدة، وتقفلها أول ما تخلص التجربة من غير التزام طويل أو شراء هاردوير.",
        tag: "On-Demand",
      },
      {
        question:
          "أي من الاختيارات دي بيوصف التحول اللي بيحصل لما شركة تنقل من On-Premise إلى AWS Cloud؟",
        options: [
          "بتتحول من دفع مصروف متغير حسب الاستخدام لدفع مبلغ ضخم مقدم",
          "بتتحول من بناء Data Center في شهور إلى تجهيز Infrastructure في دقيقة",
          "بتتحمل مسئولية التبريد والكهرباء بنفسها أكتر من الأول",
          "مبتقدرش تستخدم AWS Console تاني",
        ],
        correctIndex: 1,
        explanation:
          "أكبر نقلة في الـ Cloud هي السرعة (Agility): بدل ما تبني Data Center في شهور وتشتري هاردوير، بتجهّز البنية التحتية في دقيقة وتدفع على قد استخدامك.",
        tag: "Cloud Value",
      },
    ],
    interviewQuestions: [
      {
        question:
          "لو سألوك في الإنترفيو: ليه شركة ناشئة (Startup) تختار AWS بدل ما تشتري سيرفرات On-Premise؟",
        level: "Junior",
        shortAnswer:
          "عشان بتحوّل التكلفة من مبلغ ضخم مقدم (CapEx) لمصروف بسيط على قد الاستخدام (OpEx)، وبتجهّز الـ Infrastructure في دقيقة واحدة بدل شهور، فالتيم الصغير يركز على المنتج بدل صيانة الهاردوير والتبريد.",
        keyPoints: [
          "اذكر مثال إن تيم من 5 أشخاص يقدر يطلق خدمة عالمية بدون رأس مال هاردوير.",
          "اذكر ميزة الـ On-Demand (تشغّل وتقفل وقت التجارب).",
          "اذكر الـ Free Tier والـ Economics of Scale اللي بيقللوا التكلفة.",
        ],
      },
      {
        question:
          "اشرح مفهوم Economics of Scale في الـ Cloud Computing ببساطة.",
        level: "Mid",
        shortAnswer:
          "هو الوفر الاقتصادي الناتج عن الحجم الضخم: AWS بتشتري ملايين السيرفرات وتبني مئات الـ Data Centers وتدير الطاقة والتبريد على نطاق عالمي، فالتكلفة المتوسطة لكل وحدة حسابية بتقل جداً، وده بيسمح لها بتقديم أسعار أقل من أي شركة تشتري هاردوير لنفسها.",
        keyPoints: [
          "الشراء بالجملة (Bulk purchasing) يقلل سعر الهاردوير.",
          "مشاركة الموارد بين ملايين العملاء يمنع إهدار السيرفرات الفاضية.",
          "النتيجة المباشرة: Pay-as-you-go بأسعار تنافسية وتخفيضات مستمرة.",
        ],
      },
      {
        question:
          "فخ شائع: هل الـ Cloud دايماً أرخص من الـ On-Premise في كل الحالات؟",
        level: "Senior / Trap",
        shortAnswer:
          "لأ مش دايماً بشكل أعمى! الـ Cloud أرخص بكتير لما يكون شغلك متغير أو محتاج مرونة أو لسه بتبدأ. لكن لو شركة ضخمة عندها أحمال ثابتة 100% طول السنة (24/7) ومستخدمتش خطط توفير في AWS (زي Reserved Instances) أو نسيت موارد شغالة من غير مراقبة، فاتورة الـ Cloud ممكن تبقى أغلى من الـ On-Premise!",
        keyPoints: [
          "الـ Cloud محتاج إدارة تكاليف (Cost Optimization) مش مجرد تشغيل موارد.",
          "لازم تفرّق بين الحمل المتغير (المثالي للـ Cloud) والحمل الثابت الضخم.",
          "ذكر نقطة الـ CapEx vs OpEx والسرعة في الوصول للسوق (Time to Market) كقيمة مضافة غير السعر.",
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPTER 2 — SCALABILITY, ELASTICITY & TRAFFIC (ورقة 2 + 3 + 4 + 5)
  // =========================================================================
  {
    id: "scalability-elasticity",
    pageNumber: 2,
    sheetRef: "ورقة 2 – 5",
    tabLabel: "2. Scale & Traffic",
    tabColor: "#ef4444",
    tabTextColor: "#ffffff",
    badge: "التوسع • المرونة • الضغط",
    title: "الـ Scalability والـ Elasticity وإدارة ضغط الـ Traffic",
    subtitle:
      "الفرق الجوهري بين إن السيستم يكبر بس (Scalability) وبين إنه يكبر ويصغر أوتوماتيك حسب الضغط (Elasticity)، وإزاي نتعامل مع Peak Traffic و Traffic Spike.",
    penHighlightQuote:
      "الـ Scalability يعني تقدر تزود على طول؛ الـ Elasticity يعني تزيد وتقل أوتوماتيك حسب الطلب (Auto-Scaling) — فتدفع Pay-as-you-go على قدر استخدامك!",
    myNotes: [
      {
        term: "On-Demand Capacity & Automatic CPU",
        arabicNote:
          "في الـ Cloud عكس الـ On-Prem، الـ Capacity (السعة) بتشتغل معاك On-Demand على طول، والـ CPU والموارد تقدر تتغير Automatic حسب الحمل.",
        highlight: "sky",
      },
      {
        term: "الفرق بين Scalability و Elasticity",
        arabicNote: "دي أهم مقارنة في ورقك (مكتوبة في ورقة 2 و 3 و 4):",
        highlight: "yellow",
        subItems: [
          "Scalability: السيستم بيزيد على طول (قدرة السيستم إنه يتوسّع ويشيل Load أكبر مع الوقت).",
          "Elasticity (مكتوبة Elasability في ورقة 4): بيزيد ويقل حسب الطلب! يعني زيادة وتقليل الموارد (Resources) أوتوماتيك على حسب الـ Load (Automatic Scalability / Auto-Scaling).",
        ],
        tag: "سؤال مضمون في الإنترفيو",
      },
      {
        term: "أنواع الـ Scale: Vertical vs Horizontal",
        arabicNote: "عشان تكبّر قدراتك قدامك طريقتين أساسيتين:",
        highlight: "mint",
        subItems: [
          "Vertical Scale (Scale Up) ← حجم السيرفر: بتكبّر السيرفر نفسه (تزود CPU/RAM بتغيير الـ EC2 Instance Type). عيوبه: بيحصل Downtime (السيرفر لازم يقف عشان يتغيّر) + الـ Machine ليها حد أقصى مش هينفع نزود عن كده!",
          "Horizontal Scale (Scale Out / Scale In) ← عدد السيرفرات (EC2 Instances) مع Load Balancer يوزّع الضغط بينهم.",
          "Scale Out → Add more instances (تزود سيرفرات جديدة لما الضغط يزيد).",
          "Scale In → Remove instances (تشيل السيرفرات الزيادة لما الضغط يقل عشان متدفعش على الفاضي).",
        ],
        tag: "مهم جداً",
      },
      {
        term: "Auto-Scaling & Serverless Scaling & Pay-as-you-go",
        arabicNote:
          "الـ Elasticity بتتحقق عملياً بالـ Auto-Scaling (طاقة تزيد وتقل تلقائياً بناءً على الضغط)، وفي الـ Serverless الـ Scaling بيحصل أوتوماتيك لوحده، وكل ده بيخلّيك تدفع Pay-as-you-go (على قدر استخدامك بالظبط).",
        highlight: "sky",
      },
      {
        term: "Peak Load / Peak Traffic vs Traffic Spike",
        arabicNote: "لازم تفرّق بين نوعين الضغط اللي بييجوا على تطبيقك:",
        highlight: "rose",
        subItems: [
          "Peak Traffic (Peak Load) → ضغط عالي بيحصل خلال فترة زمنية متوقعة ومعروفة (زي Black Friday أو مواعيد الذروة بالليل أو يوم نزول النتيجة).",
          "Traffic Spike → الضغط زاد فجأة (صدمة / مفاجئ غير متوقع — زي بوست طلع ترند فجأة أو خبر عاجل).",
        ],
        tag: "تركاية امتحان",
      },
    ],
    stickyWarning: {
      title: "📌 خلاصة القلم الأحمر (متتلخبطش بين الاتجاهات الأربعة!)",
      body: "Vertical = فوق وتحت (Scale Up / Scale Down) يعني بتكبّر أو تصغّر نفس السيرفر (بس فيه Downtime وحد أقصى). Horizontal = يمين وشمال (Scale Out / Scale In) يعني بتزود أو تنقص عدد السيرفرات جنب بعض مع Load Balancer — ومفيش Downtime ولا حد عملي!",
    },
    glossary: [
      {
        term: "Scalability",
        arabicMeaning:
          "قابلية التوسع: قدرة النظام إنه يكبر ويشيل عدد مستخدمين وحمل (Load) أكبر من غير ما يقع.",
        quickExample:
          "تطبيق بدأ بـ 100 مستخدم وقدر يكبر لحد مليون مستخدم بسلاسة.",
      },
      {
        term: "Elasticity",
        arabicMeaning:
          "المرونة التلقائية: قدرة النظام إنه يزود موارده لما الضغط يزيد، والأهم إنه يرجع يقللها أوتوماتيك لما الضغط يهدى عشان يوفر فلوس.",
        quickExample:
          "الأستك (المطاط): يتشد وقت الزحمة (10 سيرفرات) ويرجع ينكمش وقت الهدوء (سيرفرين).",
        noteFromPaper: "Elasability",
      },
      {
        term: "Vertical Scaling (Scale Up)",
        arabicMeaning:
          "التوسع الرأسي: إنك تكبّر إمكانيات نفس السيرفر (رامات أكبر، CPU أسرع) بدل ما تجيب سيرفرات تانية.",
        quickExample:
          "تبدّل عربيتك الملاكي بأتوبيس كبير عشان تشيل ناس أكتر (بس ليه حد أقصى!).",
      },
      {
        term: "Horizontal Scaling (Scale Out / In)",
        arabicMeaning:
          "التوسع الأفقي: إنك تزود عدد السيرفرات المتشابهة (Scale Out) أو تشيل الزيادة منها (Scale In).",
        quickExample:
          "بدل ما تكبّر كاشير واحد، تفتح 5 شبابيك كاشير جنب بعض وقت الزحمة وتقفل 3 منهم بالليل.",
      },
      {
        term: "Downtime",
        arabicMeaning:
          "وقت التوقف: الفترة اللي السيرفر أو الموقع بيكون فيها واقع ومش متاح للمستخدمين.",
        quickExample:
          "لما تعمل Vertical Scale لسيرفر وحيد، بتضطر تطفيه وتشغله تاني فالموقع بيقف دقيقتين.",
      },
      {
        term: "Load Balancer",
        arabicMeaning:
          "موزّع الأحمال: شرطي مرور واقف قدام السيرفرات يوزّع طلبات المستخدمين بالتساوي على السيرفرات الشغالة.",
        quickExample:
          "موظف استقبال بيوجّه كل زبون للشباك الفاضي عشان مفيش شباك يقع من الزحمة.",
      },
      {
        term: "EC2 Instance / Instance Type",
        arabicMeaning:
          "EC2 هو السيرفر الافتراضي على AWS، و Instance Type هو «مقاس» السيرفر (كام CPU وكام RAM).",
        quickExample:
          "تغيير الـ Instance Type من صغير لمتوسط ده بالظبط مثال على Vertical Scaling.",
      },
      {
        term: "Auto-Scaling",
        arabicMeaning:
          "آلية في AWS بتراقب الضغط وتزود أو تنقص عدد السيرفرات أوتوماتيك حسب قواعد إنت محددها.",
        quickExample:
          "قاعدة: لو الـ CPU عدّى 70% زوّد سيرفرين، ولو نزل تحت 30% اقفل سيرفر.",
      },
      {
        term: "Peak Traffic vs Traffic Spike",
        arabicMeaning:
          "Peak Traffic هو ذروة متوقعة وموسمية، أما Traffic Spike فهي قفزة مفاجئة وصادمة غير متوقعة في عدد الزوار.",
        quickExample:
          "ذروة أوردرات الأكل وقت الفطار في رمضان = Peak Traffic. ترند مفاجئ على تيك توك = Traffic Spike.",
      },
      {
        term: "Pay-as-you-go",
        arabicMeaning:
          "ادفع على قد استخدامك فقط: بتتحاسب بالساعة أو بالثانية على الموارد اللي استهلكتها فعلياً.",
        quickExample:
          "لو شغّلت 10 سيرفرات ساعتين بس وقت الذروة، بتدفع تمن الساعتين دول بس مش الشهر كله.",
      },
    ],
    mindMap: {
      title: "خريطة الـ Scalability و الـ Elasticity وأنواع التوسع",
      subtitle:
        "اضغط على أي عقدة عشان تشوف الفرق الدقيق بين كل مفهوم ودوره في حماية تطبيقك وتوفير فلوسك",
      height: 390,
      nodes: [
        {
          id: "load",
          label: "Traffic / Load",
          sublabel: "Peak (متوقع) أو Spike (فجأة)",
          x: 410,
          y: 55,
          w: 220,
          h: 58,
          shape: "ellipse",
          color: "yellow",
          isLtr: true,
          details:
            "أي تطبيق بيواجه ضغط متغير: إما Peak Traffic معروف ميعاده (زي موسم عروض أو ساعة ذروة يومية) أو Traffic Spike مفاجئ بيضرب السيرفر مرة واحدة.",
          extraTip:
            "في الـ Peak المتوقع تقدر تعمل Scheduled Scaling قبلها بدقائق؛ في الـ Spike لازم Dynamic Auto-Scaling يلحقك تلقائي!",
        },
        {
          id: "scalability",
          label: "Scalability",
          sublabel: "الزيادة على طول ↗",
          x: 640,
          y: 165,
          w: 185,
          h: 58,
          shape: "box",
          color: "blue",
          isLtr: true,
          details:
            "قدرة السيستم على النمو والتوسع لاستيعاب أحمال أكبر على المدى الطويل. بتركز على إزاي «تكبر» لما شغلك يكبر.",
          realExample:
            "شركة عدد مستخدميها زاد من 10 آلاف لـ 500 ألف خلال سنة.",
        },
        {
          id: "elasticity",
          label: "Elasticity",
          sublabel: "يزيد ويقل أوتوماتيك ↕",
          x: 180,
          y: 165,
          w: 195,
          h: 58,
          shape: "box",
          color: "green",
          isLtr: true,
          details:
            "المرونة التلقائية: تزوّد الموارد وقت الضغط وترجع تقللها أوتوماتيك وقت الهدوء عن طريق Auto-Scaling عشان تستفيد بأقصى درجة من Pay-as-you-go.",
          realExample:
            "تطبيق توصيل طعام بيشغّل 20 سيرفر وقت الغداء ويرجعهم لـ 3 سيرفرات الفجر أوتوماتيك.",
        },
        {
          id: "vertical",
          label: "Vertical Scale",
          sublabel: "Scale Up • تكبير نفس السيرفر",
          x: 635,
          y: 310,
          w: 215,
          h: 64,
          shape: "box",
          color: "rose",
          isLtr: true,
          details:
            "بتغيّر الـ EC2 Instance Type لحجم أكبر (CPU و RAM أعلى). سهل في الأول، لكن مشكلته إن فيه Downtime أثناء التغيير + فيه حد أقصى لحجم المكنة (Hardware Limit).",
          extraTip:
            "بينفع أكتر مع قواعد البيانات اللي صعب تتقسم، لكنه مش حل لا نهائي!",
        },
        {
          id: "horizontal",
          label: "Horizontal Scale",
          sublabel: "Scale Out / Scale In",
          x: 340,
          y: 310,
          w: 210,
          h: 64,
          shape: "box",
          color: "purple",
          isLtr: true,
          details:
            "بتزود عدد السيرفرات (Add more instances = Scale Out) أو تقللهم (Remove instances = Scale In). مفيش Downtime وتقدر تتوسع بشكل شبه لا نهائي!",
          realExample:
            "بدل سيرفر عملاق واحد بـ 64GB RAM، تشغّل 8 سيرفرات كل واحد 8GB ورا Load Balancer.",
        },
        {
          id: "lb",
          label: "Load Balancer",
          sublabel: "توزيع الضغط بالتساوي",
          x: 105,
          y: 310,
          w: 165,
          h: 60,
          shape: "pill",
          color: "orange",
          isLtr: true,
          details:
            "الـ Horizontal Scaling مينفعش من غير Load Balancer! هو الواجهة الوحيدة اللي بتستقبل الناس وتوزعهم على السيرفرات الشغالة، ولو سيرفر وقع مبيبعتلوش طلبات.",
        },
      ],
      edges: [
        { from: "load", to: "scalability", label: "نمو مستمر" },
        { from: "load", to: "elasticity", label: "تذبذب سريع" },
        { from: "scalability", to: "vertical", label: "حجم السيرفر" },
        { from: "scalability", to: "horizontal", label: "عدد السيرفرات" },
        { from: "elasticity", to: "horizontal", label: "Auto-Scaling" },
        { from: "horizontal", to: "lb", bidirectional: true, label: "مع" },
      ],
    },
    deepDives: [
      {
        title: "ليه الـ Elasticity مرتبطة ارتباط مباشر بالـ Pay-as-you-go؟",
        explanation:
          "تخيّل إنك عملت Scale Out وقت الذروة من 2 سيرفر لـ 20 سيرفر عشان الموقع ميقعش، بس نسيت تعمل Scale In بالليل لما الناس نامت! كده إنت عملت Scalability بس ضيّعت ميزة الـ Elasticity ودفعت تمن 18 سيرفر فاضيين. الـ Elasticity هي اللي بتربط الأداء العالي بتوفير الفلوس.",
        analogy:
          "زي تكييف Inverter ذكي: يشتغل بأقصى طاقة لما الأوضة تكون حر، ولما الجو يبرد يهدّي استهلاكه لوحده عشان فاتورة الكهرباء متولعش!",
      },
      {
        title: "ليه الـ Horizontal Scaling هو روح الـ Cloud؟",
        explanation:
          "لأن في الـ Vertical Scaling مهما كبّرت السيرفر هتوصل لأكبر مكنة موجودة في العالم وتقف، وكمان لو السيرفر الوحيد ده عطل الموقع كله بيقف (Single Point of Failure). أما في الـ Horizontal Scaling عندك كذا سيرفر مع Load Balancer، فلو واحد وقع الباقي شايل، ومفيش Downtime وقت الزيادة!",
        warning:
          "الشرط الوحيد لنجاح الـ Horizontal Scaling إن تطبيقك يكون Stateless (يعني بيانات جلسة المستخدم متخزنة في داتابيز/كاش مشترك، مش جوه سيرفر واحد بس).",
      },
    ],
    comparison: {
      title: "مقارنة عملية: Vertical Scaling vs Horizontal Scaling",
      subtitle:
        "بدّل بين التابين وشوف إمتى تكبّر نفس السيرفر وإمتى تزود عدد السيرفرات",
      left: {
        tabLabel: "Vertical Scaling (Scale Up)",
        badge: "تكبير الحجم",
        title: "تكبير نفس السيرفر (تغيير الـ EC2 Instance Type)",
        scenario:
          "عندك قاعدة بيانات أو تطبيق بسيط شغال على سيرفر 4GB RAM وبدأ يبطّأ، فقررت ترفعه لـ 16GB RAM.",
        howItWorks: [
          "بتوقف الـ EC2 Instance الحالي (Stop).",
          "بتغيّر الـ Instance Type لمقاس أكبر (CPU و RAM أعلى).",
          "بتشغّل السيرفر تاني (Start) فبيقوم بإمكانيات أعلى.",
          "التطبيق نفسه مش محتاج أي تعديل في الكود ولا محتاج Load Balancer.",
        ],
        pros: [
          "بسيط جداً وسريع في التنفيذ ومش بيحتاج تغيير معمارية التطبيق.",
          "ممتاز لقواعد البيانات التقليدية اللي صعب تتوزع على أكتر من سيرفر.",
        ],
        cons: [
          "لازم يحصل Downtime (توقف مؤقت) أثناء تغيير حجم السيرفر.",
          "ليه حد أقصى (Hardware Limit) مش هتقدر تعدّيه مهما دفعت.",
          "لو السيرفر الوحيد عطل، السيستم كله بيقع (Single Point of Failure).",
        ],
        whenToChoose:
          "تختاره في البدايات أو للأنظمة البسيطة وقواعد البيانات لما يكون فيه نافذة صيانة مسموح فيها بتوقف بسيط ولسه بعيد عن الحد الأقصى.",
      },
      right: {
        tabLabel: "Horizontal Scaling (Scale Out / In)",
        badge: "زيادة العدد + Load Balancer",
        title: "زيادة وتقليل عدد السيرفرات مع Load Balancer",
        scenario:
          "متجر إلكتروني داخل على تخفيضات Black Friday (Peak Traffic) أو إعلان نزل وسبب Traffic Spike فجائي.",
        howItWorks: [
          "بتحط Load Balancer قدام مجموعة EC2 Instances متشابهة.",
          "لما الضغط يعلى، الـ Auto-Scaling بيعمل Scale Out ويضيف سيرفرات جديدة فوراً.",
          "الـ Load Balancer يبدأ يوزّع الزوار على السيرفرات الجديدة من غير ما أي مستخدم يحس.",
          "لما الضغط يهدى، بيعمل Scale In ويشيل السيرفرات الزيادة أوتوماتيك لتوفير التكلفة.",
        ],
        pros: [
          "بدون أي Downtime أثناء الزيادة أو النقصان.",
          "توسّع شبه لا نهائي (تقدر توصل لمئات وآلاف السيرفرات).",
          "اعتمادية عالية (High Availability): لو سيرفر وقع، الباقي بيكمل شغل عادي.",
        ],
        cons: [
          "محتاج Load Balancer وتصميم تطبيق Stateless عشان يشتغل صح.",
          "إعداداته الأولية أعقد شوية من مجرد تكبير سيرفر واحد.",
        ],
        whenToChoose:
          "الخيار الذهبي لأي تطبيق ويب أو API في الـ Production عايز يفضل شغال 24/7 ويستوعب أي Peak Traffic أو Traffic Spike أوتوماتيك.",
      },
    },
    quizQuestions: [
      {
        question:
          "تطبيق مبيعات عدد زواره بيزيد 10 أضعاف الساعة 8 بالليل ويرجع يقل جداً الساعة 3 الفجر، وعايزين السيرفرات تزيد وتقل أوتوماتيك عشان ندفع على قد الاستخدام بس. المفهوم ده اسمه إيه؟",
        options: [
          "Vertical Scaling",
          "Elasticity (عن طريق Auto-Scaling)",
          "On-Premise Capacity",
          "Downtime Management",
        ],
        correctIndex: 1,
        explanation:
          "الـ Elasticity هي بالظبط قدرة الموارد إنها تزيد وقت الضغط وترجع تقل (Scale In) أوتوماتيك وقت الهدوء، وده اللي بيوفر التكلفة في نموذج Pay-as-you-go.",
        tag: "Elasticity",
      },
      {
        question:
          "مهندس قرر يغيّر الـ EC2 Instance Type من t3.small إلى t3.xlarge عشان السيرفر بطيء. إيه نوع الـ Scaling ده وإيه أكبر عيبين فيه؟",
        options: [
          "Horizontal Scaling — عيبه إنه بيحتاج Load Balancer",
          "Vertical Scaling (Scale Up) — عيبه وجود Downtime وحد أقصى للهاردوير",
          "Scale Out — عيبه إنه بيحذف السيرفرات",
          "Serverless Scaling — عيبه إنه مجاني فقط",
        ],
        correctIndex: 1,
        explanation:
          "تغيير حجم نفس الـ Instance هو Vertical Scaling (Scale Up)، ومشكلته الأساسية إنك لازم توقف السيرفر (Downtime) وإن فيه سقف أقصى لحجم المكنة.",
        tag: "Vertical Scale",
      },
      {
        question:
          "إنفلونسر مشهور عمل فيديو عن موقعك من غير ما يبلغك فجأة دخل 50 ألف زائر في 5 دقائق! الحالة دي اسمها إيه؟",
        options: [
          "Peak Traffic متوقع",
          "Traffic Spike (صدمة فجائية غير متوقعة)",
          "Scale In",
          "Economics of Scale",
        ],
        correctIndex: 1,
        explanation:
          "الـ Traffic Spike هو ارتفاع فجائي وصادم وغير متوقع في الزيارات، عكس الـ Peak Traffic اللي بيكون في أوقات ومواسم معروفة مسبقاً.",
        tag: "Traffic Patterns",
      },
    ],
    interviewQuestions: [
      {
        question:
          "إيه الفرق الدقيق بين Scalability و Elasticity؟ (سؤال بيتكرر في 90% من إنترفيوهات الـ Cloud!)",
        level: "Junior",
        shortAnswer:
          "الـ Scalability هي قدرة النظام إنه يتوسع ويكبر عشان يشيل حمل أكبر على المدى الطويل. أما الـ Elasticity فهي المرونة التلقائية إن الموارد تزيد وقت الضغط وترجع تقل أوتوماتيك وقت الهدوء (Scale Out & Scale In) عشان متدفعش فلوس على موارد فاضية.",
        keyPoints: [
          "Scalability = اتجاه النمو (يكبر ويشيل أكتر).",
          "Elasticity = زيادة + تقليل تلقائي حسب الطلب الفعلي (Auto-Scaling).",
          "الـ Elasticity هي اللي بتحقق أقصى استفادة من Pay-as-you-go.",
        ],
      },
      {
        question:
          "إمتى الـ Vertical Scaling بيبقى مش كفاية، وليه بنحتاج Load Balancer مع الـ Horizontal Scaling؟",
        level: "Mid",
        shortAnswer:
          "الـ Vertical Scaling بيفشل لما توصل للحد الأقصى للمكنة أو لما متقدرش تتحمل Downtime أو خطر إن سيرفر واحد يوقع السيستم كله. مع الـ Horizontal Scaling بنشغّل كذا سيرفر، والـ Load Balancer ضروري عشان يدي المستخدم عنوان واحد ويوزّع الطلبات على السيرفرات السليمة بس.",
        keyPoints: [
          "اذكر الـ Hardware Limit والـ Downtime كقيود الـ Vertical.",
          "وضّح الفرق بين Scale Out (إضافة) و Scale In (إزالة).",
          "اذكر دور الـ Load Balancer في توزيع الضغط وعمل Health Checks.",
        ],
      },
      {
        question:
          "لو تطبيقك بيواجه Peak Traffic كل يوم جمعة، وفي نفس الوقت معرض لـ Traffic Spikes فجائية — إزاي تصمم استراتيجية الـ Scaling؟",
        level: "Senior / Trap",
        shortAnswer:
          "بندمج نوعين: للـ Peak Traffic المتوقع يوم الجمعة بنستخدم Scheduled Scaling يجهّز السيرفرات قبل الزحمة بدقائق عشان مفيش تأخير. وللـ Traffic Spikes المفاجئة بنستخدم Dynamic Auto-Scaling (أو Serverless زي Lambda) يستجيب تلقائياً لأي قفزة فجائية في الـ CPU أو عدد الطلبات.",
        keyPoints: [
          "الـ Scheduled Scaling مثالي للـ Peak Traffic المعروف ميعاده.",
          "الـ Dynamic Auto-Scaling أو Serverless مثالي للـ Traffic Spike غير المتوقع.",
          "التنبيه على أهمية الـ Scale In السليم عشان الفاتورة متفضلش عالية بعد ما الصدمة تعدّي.",
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPTER 3 — SERVICE MODELS: IaaS / PaaS / Serverless / SaaS (ورقة 7 + 8)
  // =========================================================================
  {
    id: "cloud-service-models",
    pageNumber: 3,
    sheetRef: "ورقة 7 – 8",
    tabLabel: "3. Service Models",
    tabColor: "#8b5cf6",
    tabTextColor: "#ffffff",
    badge: "نماذج الخدمات • التحكم vs المسئولية",
    title: "نماذج خدمات الـ Cloud: IaaS و PaaS و Serverless و SaaS",
    subtitle:
      "كل ما تطلع درجة لفوق، AWS بتشيل عنك همّ الإدارة والصيانة، لكن في المقابل بتاخد منك جزء من الـ Control — إزاي تختار التوازن الصح؟",
    penHighlightQuote:
      "معادلة بين Control والمسئولية: كل ما الـ Cloud تاخد إدارات أكتر هتاخد منك Control أكتر — لازم تختار النموذج اللي يناسبك!",
    myNotes: [
      {
        term: "IaaS (Infrastructure as a Service)",
        arabicNote:
          "بتاخد من الكلاود Storage و VM (سيرفر افتراضي)، وأنت بتعمل Control في كل حاجة وعليك مسئولية أكتر! أنت اللي فوق الـ Infra:",
        highlight: "rose",
        subItems: [
          "أنت المسئول عن: نظام التشغيل (OS)، الـ Security (حماية السيرفر وتحديثاته)، والـ Software اللي بتسطّبه عليه.",
          "تحكم أعلى جداً (High Control) ↔ مسئولية وإدارة أكتر عليك.",
        ],
        tag: "أعلى تحكم",
      },
      {
        term: "PaaS (Platform as a Service)",
        arabicNote:
          "بيشيل درجة عن الـ IaaS! أنت بتحط الكود بتاعك بس، والسيرفر وإدارته مسئولية AWS — الكلاود هو اللي بيشغّل كل الكلام ده.",
        highlight: "sky",
        subItems: [
          "مثال من ورقك: ECS (تشغيل الـ Containers) — السيرفر → AWS هي المسئولة عنه.",
          "بتركّز على الكود والتطبيق بتاعك وتسيب همّ السيرفر وتحديثاته لـ AWS.",
        ],
      },
      {
        term: "Serverless → مثل Lambda Function",
        arabicNote:
          "درجة أعلى من الراحة! مع Lambda Function أنت مش محتاج تشوف الكابل ولا الرامات ولا السيرفرات اللي بتشغّل عليه، ومش محتاج حتى تشوف Configuration — بترفع دالة الكود بس وهي بتشتغل وتعمل Scaling لوحدها!",
        highlight: "mint",
        subItems: [
          "مش محتاج تشوف كابلات ولا رامات ولا Configuration.",
          "الـ Scaling بيحصل أوتوماتيك وبتدفع بس وقت ما الـ Function تتنفذ!",
        ],
        tag: "بدون إدارة سيرفرات",
      },
      {
        term: "SaaS (Software as a Service)",
        arabicNote:
          "أنت مش محتاج تكتب كود أصلاً! على طول بتستخدم خدمة وتطبيق جاهز بالكامل على الإنترنت:",
        highlight: "yellow",
        subItems: [
          "Email Server (تستخدم خدمة إيميل جاهزة على طول)",
          "Applications جاهزة من AWS زي: WorkSpaces و Chime",
        ],
        tag: "جاهز للاستخدام فوراً",
      },
      {
        term: "معادلة الـ Control ↔ المسئولية",
        arabicNote:
          "القاعدة الذهبية في ورقة 8: فيه مبادلة (Trade-off) دايماً بين الـ Control والمسئولية — كل ما الـ Cloud تاخد إدارات أكتر وتريحك، هتاخد منك Control أكتر، فلازم تختار اللي يناسب مشروعك وتكلفتك.",
        highlight: "rose",
      },
    ],
    stickyWarning: {
      title: "📌 خلاصة القلم الأحمر (سلّم الراحة مقابل التحكم!)",
      body: "احفظها كـ سلّم من تحت لفوق: IaaS (تاخد سيرفر فاضي وتعمل كل حاجة) ← PaaS (ترفع الكود و AWS تدير السيرفر) ← Serverless / Lambda (ترفع Function ومش بتشوف سيرفر ولا config أصلاً) ← SaaS (مبتكتبش كود أصلاً، بتستخدم التطبيق جاهز زي Chime أو Gmail)!",
    },
    glossary: [
      {
        term: "IaaS",
        fullName: "Infrastructure as a Service",
        arabicMeaning:
          "البنية التحتية كخدمة: بتأجّر سيرفرات افتراضية وتخزين وشبكة، وإنت اللي بتدير نظام التشغيل والـ Security والـ Software.",
        quickExample: "تأجير سيرفر Amazon EC2 وتنزيل Linux و Nginx عليه بنفسك.",
      },
      {
        term: "PaaS",
        fullName: "Platform as a Service",
        arabicMeaning:
          "المنصة كخدمة: منصة جاهزة بتشغّل عليها الكود بتاعك، و AWS بتدير السيرفر والتحديثات والـ Scaling عنك.",
        quickExample:
          "تشغيل تطبيقك على AWS Elastic Beanstalk أو ECS Fargate من غير ما تدير السيرفر نفسه.",
      },
      {
        term: "Serverless",
        arabicMeaning:
          "حساب بدون إدارة سيرفرات: السيرفرات موجودة في الخلفية عند AWS، لكن إنت مبتشوفهاش ولا بتعملها Configuration وبتدفع بس وقت تشغيل الكود.",
        quickExample:
          "AWS Lambda: دالة بتشتغل ثانية واحدة لما مستخدم يرفع صورة وتتصغّر وبعدين تقف.",
      },
      {
        term: "AWS Lambda",
        arabicMeaning:
          "أشهر خدمة Serverless في AWS: بتشغّل الكود بتاعك استجابة لحدث معين بدون ما تجهز رامات أو سيرفرات.",
        quickExample:
          "لما عميل يعمل طلب شراء، Lambda تشتغل ثانية تبعتله فاتورة وتقفل.",
      },
      {
        term: "SaaS",
        fullName: "Software as a Service",
        arabicMeaning:
          "البرمجيات كخدمة: تطبيق كامل وجاهز بتستخدمه مباشرة كمستخدم نهائي من غير ما تكتب كود ولا تدير أي سيرفر.",
        quickExample:
          "Amazon WorkSpaces (كمبيوتر مكتبي سحابي)، Amazon Chime (مكالمات واجتماعات)، أو Gmail.",
      },
      {
        term: "ECS",
        fullName: "Elastic Container Service",
        arabicMeaning:
          "خدمة من AWS لتشغيل وإدارة الـ Containers (زي Docker) بسهولة، وبتشيل عنك همّ إدارة السيرفرات.",
        quickExample:
          "ترفع الـ Container بتاع الباك إند على ECS و AWS تتولى تشغيله وتوزيعه.",
      },
      {
        term: "Control vs Responsibility",
        arabicMeaning:
          "المبادلة بين التحكم والمسئولية: كل ما تطلب تحكم أكبر في التفاصيل، هتتحمل مسئولية صيانة وأمان أكبر؛ والعكس صحيح.",
        quickExample:
          "في IaaS تتحكم في كل إعداد في السيرفر لكن مسئول عن تحديثات الأمان؛ في SaaS مفيش تعب بس مبتغيرش كود البرنامج.",
      },
    ],
    mindMap: {
      title: "سلّم نماذج خدمات الـ Cloud (التحكم مقابل الراحة)",
      subtitle:
        "كل ما تتحرك من اليمين للشمال: المسئولية عليك بتقل، والـ Control اللي في إيدك بيقل، و AWS بتشيل عنك أكتر!",
      height: 360,
      nodes: [
        {
          id: "iaas",
          label: "IaaS",
          sublabel: "VM + Storage (زي EC2)",
          x: 700,
          y: 110,
          w: 170,
          h: 68,
          shape: "box",
          color: "rose",
          isLtr: true,
          details:
            "أعلى تحكم وأعلى مسئولية عليك. AWS بتديك الهاردوير والسيرفر الافتراضي (VM) والتخزين، وأنت بتدير الـ OS والـ Security والـ Software بتاعك.",
          realExample:
            "زي إنك تأجّر شقة على الطوب الأحمر: إنت بتشطبها وتفرشها على مزاجك، بس إنت اللي بتتعب في كل حاجة.",
        },
        {
          id: "paas",
          label: "PaaS",
          sublabel: "كودك بس (زي ECS)",
          x: 505,
          y: 110,
          w: 170,
          h: 68,
          shape: "box",
          color: "blue",
          isLtr: true,
          details:
            "بيشيل درجة كاملة عن الـ IaaS! مش محتاج تهتم بتحديثات نظام التشغيل أو صيانة السيرفر — بتحط الكود بتاعك و AWS تشغّله.",
          realExample:
            "زي شقة متشطبة ومفروشة: بتجيب هدومك وتعيش فيها على طول من غير سباكة ولا دهان.",
        },
        {
          id: "serverless",
          label: "Serverless",
          sublabel: "Lambda (بدون Config)",
          x: 310,
          y: 110,
          w: 175,
          h: 68,
          shape: "box",
          color: "green",
          isLtr: true,
          details:
            "مبتشوفش كابلات ولا رامات ولا سيرفرات ولا Configuration. بترفع Function صغيرة تشتغل وقت الحدث وتعمل Scaling لوحدها وتدفع بالمللي ثانية!",
          realExample:
            "زي عربية أوبر: مفيش صيانة ولا بنزين ولا ركنة، بتركب المشوار وتدفع تمن الدقايق اللي ركبتها بس.",
        },
        {
          id: "saas",
          label: "SaaS",
          sublabel: "Chime • WorkSpaces • Email",
          x: 115,
          y: 110,
          w: 175,
          h: 68,
          shape: "box",
          color: "yellow",
          isLtr: true,
          details:
            "مبتكتبش كود أصلاً! تطبيق كامل جاهز للاستخدام الفوري زي خدمات الإيميل، Amazon WorkSpaces، و Amazon Chime.",
          realExample:
            "زي إنك تاكل في مطعم: مبتطبخش ومبتغسلش مواعين، بتطلب الأكلة جاهزة وتاكل على طول.",
        },
        {
          id: "control",
          label: "تحكم أعلى + مسئولية أكبر عليك",
          sublabel: "OS • Security • Software",
          x: 590,
          y: 280,
          w: 270,
          h: 58,
          shape: "pill",
          color: "orange",
          details:
            "في جهة الـ IaaS عندك حرية كاملة تعدل في النظام والـ Security والـ Software، لكن أي ثغرة أو تحديث في السيرفر مسئوليتك إنت.",
        },
        {
          id: "managed",
          label: "راحة أعلى + إدارة كاملة من AWS",
          sublabel: "Control أقل لكن سرعة أكبر",
          x: 230,
          y: 280,
          w: 270,
          h: 58,
          shape: "pill",
          color: "purple",
          details:
            "في جهة الـ Serverless و الـ SaaS، AWS بتشيل كل العبء التشغيلي عنك عشان تركز في البيزنس، لكن بتلتزم بالحدود والإعدادات اللي الخدمة بتسمح بيها.",
        },
      ],
      edges: [
        { from: "iaas", to: "paas", label: "راحة أكتر" },
        { from: "paas", to: "serverless", label: "بدون سيرفر" },
        { from: "serverless", to: "saas", label: "بدون كود" },
        { from: "iaas", to: "control", dashed: true },
        { from: "paas", to: "control", dashed: true },
        { from: "serverless", to: "managed", dashed: true },
        { from: "saas", to: "managed", dashed: true },
        { from: "control", to: "managed", bidirectional: true, label: "Trade-off" },
      ],
    },
    deepDives: [
      {
        title: "تشبيه البيتزا المشهور عشان عمرك ما تنسى الفرق!",
        explanation:
          "تخيّل إنك عايز تاكل بيتزا:\n• On-Premise: بتعجن الدقيق وتجهز الفرن والكهرباء وتطبخها في البيت (كل حاجة عليك).\n• IaaS: بتشتري عجينة وصلصة وجبنة جاهزة، بس إنت اللي بتسويها في فرنك في البيت.\n• PaaS: بتطلب بيتزا دليفري جاهزة، إنت بس بتحط الترابيزة وتاكل.\n• SaaS: بتروح المطعم وتاكل على الترابيزة وتقوم من غير ما تعمل أي حاجة!",
        analogy:
          "في كل خطوة بتتنازل عن جزء من الـ Control (مش هتتحكم في نوع الدقيق في المطعم)، بس بتكسب وقت وراحة ضخمة!",
      },
      {
        title: "هل Serverless معناها مفيش سيرفرات فعلاً؟",
        explanation:
          "لأ طبعاً! الكود في النهاية لازم يشتغل على سيرفر حقيقي جوه Data Center بتاعة AWS. كلمة Serverless معناها «مفيش سيرفرات إنت بتفكر فيها أو تديرها» — لا بتختار رامات ولا بتعمل تحديثات أمان ولا بتشغّل Auto-Scaling بإيدك. زي ما كتبت في ورقك: مش محتاج تشوف الكابل ولا الرامات ولا الـ Configuration!",
        warning:
          "اختيار Serverless (زي Lambda) عظيم للمهام السريعة والمتقطعة، لكنه مش مناسب لكل حاجة (مثلاً لو عندك عملية بتشتغل 5 ساعات متواصلة، EC2 أو ECS أنسب).",
      },
    ],
    comparison: {
      title: "مقارنة عملية: IaaS (تحكم كامل) vs Serverless & SaaS (إدارة كاملة)",
      subtitle:
        "بدّل بين التابين وشوف معادلة الـ Control والمسئولية بتتطبق إزاي في قرارات الشركات",
      left: {
        tabLabel: "IaaS (زي EC2 + Storage)",
        badge: "أعلى Control • أعلى مسئولية",
        title: "استئجار بنية تحتية خام والتحكم في كل تفصيلة",
        scenario:
          "شركة عندها برنامج قديم محتاج إعدادات نظام تشغيل خاصة جداً وبرامج أمان محددة لازم تتسطّب على السيرفر نفسه.",
        howItWorks: [
          "بتحجز سيرفر افتراضي (VM) ومساحة Storage من AWS.",
          "بتختار نظام التشغيل (Linux أو Windows) وتعمله Security Hardening بنفسك.",
          "بتسطّب السوفتوير والـ Runtime بتاعك وتتابع تحديثات الأمان والـ Backups.",
          "بتضبط الـ Scaling والـ Load Balancer بنفسك حسب احتياجك.",
        ],
        pros: [
          "مرونة وتحكم كامل (Full Control) في نظام التشغيل والإعدادات.",
          "تقدر تشغّل عليه أي برنامج مهما كان قديم أو ليه متطلبات خاصة.",
        ],
        cons: [
          "مجهود إداري كبير: إنت المسئول عن تحديثات الـ OS والأمان والـ Patching.",
          "محتاج مهندس DevOps/SysAdmin يتابع السيرفرات باستمرار.",
        ],
        whenToChoose:
          "تختاره لما تحتاج تحكم دقيق في نظام التشغيل أو لما تنقل تطبيقات قديمة (Lift & Shift) من On-Premise للـ Cloud.",
      },
      right: {
        tabLabel: "PaaS / Serverless / SaaS",
        badge: "أقل مسئولية • سرعة خرافية",
        title: "تسليم إدارة السيرفرات لـ AWS والتركيز على المنتج",
        scenario:
          "فريق برمجة صغير عايز يطلق API سريعة (بـ Lambda أو ECS) وعايز أداة اجتماعات وإيميلات للشركة (بـ SaaS زي Chime) من غير ما يعيّن فريق صيانة سيرفرات.",
        howItWorks: [
          "للأدوات اليومية (الإيميل والاجتماعات) بتستخدم SaaS جاهز فوراً من غير سطر كود.",
          "لتطبيقك الأساسي بتستخدم PaaS (زي ECS) فبترفع الكود بس و AWS تدير السيرفر.",
          "للمهام التلقائية السريعة بتستخدم Serverless (Lambda) من غير أي Configuration للسيرفر.",
          "AWS بتتولى التحديثات والأمان والـ Scaling أوتوماتيك في الخلفية.",
        ],
        pros: [
          "أسرع وقت للإطلاق (Time to Market) وأقل عبء صيانة على الفريق.",
          "توفير كبير في التكلفة خصوصاً مع Serverless لأنك بتدفع وقت التنفيذ فقط.",
        ],
        cons: [
          "تحكم أقل في تفاصيل الهاردوير ونظام التشغيل اللي في الخلفية.",
          "بتلتزم بقواعد وحدود المنصة أو الخدمة الجاهزة اللي اخترتها.",
        ],
        whenToChoose:
          "الخيار الأفضل لأغلب المشاريع الحديثة والفرق اللي عايزة تركز 100% على كتابة الميزات للعملاء مش صيانة السيرفرات.",
      },
    },
    quizQuestions: [
      {
        question:
          "فريق عايز يرفع دالة كود صغيرة تشتغل أوتوماتيك لما ملف يترفع، من غير ما يشوفوا رامات ولا سيرفرات ولا يعملوا Configuration. إيه الأنسب؟",
        options: [
          "IaaS (سيرفر افتراضي يديره الفريق بالكامل)",
          "Serverless (مثل AWS Lambda Function)",
          "SaaS (مثل Amazon Chime)",
          "On-Premise Data Center",
        ],
        correctIndex: 1,
        explanation:
          "AWS Lambda هي نموذج Serverless: مبتشوفش كابلات ولا رامات ولا Configuration، بترفع الـ Function بس و AWS بتشغّلها وتعملها Scaling لوحدها.",
        tag: "Serverless",
      },
      {
        question:
          "شركة محتاجة نظام إيميلات وتطبيق اجتماعات للموظفين فوراً من غير ما المبرمجين يكتبوا كود أصلاً. ده يندرج تحت أي نموذج؟",
        options: ["IaaS", "PaaS", "SaaS", "Serverless"],
        correctIndex: 2,
        explanation:
          "الـ SaaS (Software as a Service) هو استخدام تطبيق جاهز بالكامل مباشرة بدون كتابة كود، زي Email Server و Amazon Chime و WorkSpaces.",
        tag: "SaaS",
      },
      {
        question:
          "حسب معادلة الـ Control والمسئولية، أي نموذج بيديك أعلى تحكم (Control) وفي نفس الوقت بيحط عليك أعلى مسئولية في الـ OS والـ Security؟",
        options: ["SaaS", "Serverless", "PaaS", "IaaS"],
        correctIndex: 3,
        explanation:
          "في IaaS إنت فوق الـ Infrastructure مباشرة، فبتاخد أعلى Control لكن بتتحمل مسئولية إدارة الـ OS والـ Security والـ Software بنفسك.",
        tag: "Control vs Responsibility",
      },
    ],
    interviewQuestions: [
      {
        question:
          "فرّق ببساطة بين IaaS و PaaS و SaaS و Serverless بمثال من AWS لكل واحد.",
        level: "Junior",
        shortAnswer:
          "IaaS بتأجّر بنية تحتية خام وتدير الـ OS والـ Security بنفسك (زي EC2). PaaS بترفع الكود بس و AWS تدير السيرفر (زي ECS / Elastic Beanstalk). Serverless بترفع Function بدون أي تفكير في سيرفرات أو Configuration (زي Lambda). SaaS بتستخدم تطبيق جاهز بدون كتابة كود أصلاً (زي WorkSpaces و Chime).",
        keyPoints: [
          "اربط كل نموذج بمستوى الـ Control والمسئولية.",
          "اذكر مثال واضح لكل نوع من خدمات AWS.",
          "وضّح إن Serverless مش معناه مفيش سيرفرات، معناه مفيش إدارة سيرفرات عليك.",
        ],
      },
      {
        question:
          "ليه الشركات مش كلها بتستخدم SaaS أو Serverless طالما هما أريح بكتير من IaaS؟",
        level: "Mid",
        shortAnswer:
          "بسبب معادلة الـ Control مقابل المسئولية (Trade-off)! كل ما الخدمة تريحك أكتر، بتاخد منك تحكم أكتر. لو عندك متطلبات تخصيص دقيقة في نظام التشغيل، أو تطبيق قديم، أو لوائح أمان خاصة، ساعتها هتحتاج الـ Control العالي اللي في IaaS أو PaaS.",
        keyPoints: [
          "مفيش نموذج واحد «الأحسن مطلقاً» — الاختيار حسب احتياج المشروع.",
          "كلما زادت إدارة AWS قلّ الـ Control المتاح لك.",
          "الشركات الكبيرة غالباً بتستخدم خليط من الأربعة في نفس الوقت حسب كل خدمة.",
        ],
      },
      {
        question:
          "مطور قالك: «في IaaS أنا على AWS، يبقى AWS مسئولة عن أمان السيرفر والتحديثات بتاعتي». ردك إيه؟",
        level: "Senior / Trap",
        shortAnswer:
          "الكلام ده غلط وخطير جداً! في نموذج المسئولية المشتركة (Shared Responsibility Model)، AWS مسئولة عن أمان «الـ Cloud نفسه» (الهاردوير والمباني والشبكة الفيزيائية). أما في IaaS، فأنت المسئول عن أمان «ما بداخل الـ Cloud»: تحديثات الـ OS، الـ Firewall، صلاحيات المستخدمين، وحماية الـ Software والبيانات.",
        keyPoints: [
          "فرّق بين Security OF the Cloud (مسئولية AWS) و Security IN the Cloud (مسئوليتك).",
          "في IaaS مسئوليتك في الأمان أكبر بكتير منها في PaaS أو Serverless.",
          "إهمال تحديثات الـ OS في IaaS هو سبب رئيسي لاختراق السيرفرات.",
        ],
      },
    ],
  },
];
