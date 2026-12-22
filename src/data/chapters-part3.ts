import type { ChapterPage } from "@/types/notebook";

export const chaptersPart3: ChapterPage[] = [
  // =========================================================================
  // CHAPTER 7 — EDGE LOCATIONS & CLOUDFRONT CDN (ورقة 16 + 17 + 18)
  // =========================================================================
  {
    id: "edge-locations-cdn",
    pageNumber: 7,
    sheetRef: "ورقة 16 – 18",
    tabLabel: "7. Edge & CDN",
    tabColor: "#06b6d4",
    tabTextColor: "#ffffff",
    badge: "تسريع المحتوى • Cache • CloudFront",
    title: "الـ Edge Locations و Amazon CloudFront (CDN) والـ Caching",
    subtitle:
      "لو سيرفرك في أوروبا ومستخدمك في القاهرة، إزاي يفتح الصور والفيديوهات في لحظة من غير ما يسافر لأوروبا في كل Request؟ هنا بيجي دور الـ Edge Locations و CloudFront!",
    penHighlightQuote:
      "الـ Edge Location بيقرّب الداتا من المستخدمين (مثلاً قريب من القاهرة) ويخزّن نسخة Static في الـ Cache — والخدمة اللي بتعمل ده في AWS هي Amazon CloudFront (CDN)!",
    myNotes: [
      {
        term: "Edge Location → تقريب الداتا من المستخدمين",
        arabicNote:
          "مراكز صغيرة منتشرة في مئات المدن حول العالم (أكتر بكتير من الـ Regions!) مهمتها تقرّب المحتوى من المستخدمين:",
        highlight: "yellow",
        subItems: [
          "تخيّل Website أو Application فيه صور كتيرة وفيديوهات وملفات Static.",
          "لما مستخدم في مصر يبعت Request ← بدل ما يروح لحد Region بعيد في أوروبا أو أمريكا، بيتخدم من أقرب Edge Location (مثلاً قريب من القاهرة)!",
        ],
        tag: "مثال القاهرة من ورقك",
      },
      {
        term: "الـ Cache (نسخة احتياطية للملفات الـ Static)",
        arabicNote:
          "الـ Edge Location فيه Cache بيحتفظ بنسخة مؤقتة (احتياطية) من الملفات الـ Static (زي الصور واللوجو والفيديوهات وملفات الواجهة) طالما متغيّرتش لفترة معينة (TTL)!",
        highlight: "mint",
        subItems: [
          "أول مستخدم بس هو اللي طلبه بيجيب الملف من الـ Region الأصلي ويتخزّن في الـ Cache.",
          "أي مستخدم تاني في القاهرة بعدها بياخد النسخة فوراً من الـ Cache بسرعة صاروخية!",
        ],
      },
      {
        term: "Amazon CloudFront → خدمة الـ CDN في AWS",
        arabicNote:
          "الـ CloudFront هو خدمة الـ CDN (Content Delivery Network) بتاعة AWS — يعني الشبكة اللي بتشتغل فوق الـ Edge Locations عشان تسرّع الـ Web Applications وتعمل Caching قريب من كل مستخدم.",
        highlight: "sky",
        subItems: [
          "Edge Location ← Amazon CloudFront ← CDN",
        ],
        tag: "مضمون في الامتحان",
      },
      {
        term: "شجرة البنية التحتية العالمية الـ 3 (ملخص ورقة 17)",
        arabicNote: "لازم تفرّق بوضوح تام بين الـ 3 مستويات بتوع AWS Global Infrastructure:",
        highlight: "rose",
        subItems: [
          "1️⃣ Region: الأب الكبير — منطقة جغرافية كاملة جواها الـ Availability Zones.",
          "2️⃣ Availability Zone (AZ): مراكز البيانات الفعلية المعزولة جوه الـ Region اللي بتشغّل سيرفراتك وداتابيزك.",
          "3️⃣ Edge Location: نقاط طرفية منتشرة في مئات المدن (حتى في دول مفيهاش Region زي مصر!) بتستخدمها CloudFront للـ Caching وتقليل الـ Latency.",
        ],
      },
    ],
    stickyWarning: {
      title: "📌 خلاصة القلم الأحمر (الفرق بين Region و Edge Location!)",
      body: "ما ينفعش تشغّل قاعدة بيانات أو سيرفر EC2 كامل على Edge Location! الـ Region/AZ هو المكان اللي فيه سيرفراتك الأصلية (Origin)، أما الـ Edge Location فهي نقطة Caching سريعة (عن طريق CloudFront CDN) موجودة في مدن أكتر بكتير (زي القاهرة) عشان توصّل الصور والفيديوهات والملفات الثابتة للمستخدمين في أجزاء من الثانية!",
    },
    glossary: [
      {
        term: "Edge Location",
        arabicMeaning:
          "نقطة طرفية (موقع صغير قريب من المستخدمين في مئات المدن حول العالم) تُستخدم لتخزين نسخة مؤقتة (Cache) من المحتوى لتسليمها بأقل Latency ممكن.",
        quickExample:
          "مصر مفيهاش AWS Region حالياً، لكن فيها AWS Edge Locations في القاهرة تسرّع المواقع للمستخدمين المصريين!",
      },
      {
        term: "CDN",
        fullName: "Content Delivery Network",
        arabicMeaning:
          "شبكة توصيل المحتوى: شبكة عالمية من السيرفرات الموزعة جغرافياً (Edge Locations) تنسخ المحتوى وتوصّله لكل زائر من أقرب نقطة ليه.",
        quickExample:
          "بدل ما كل زوار العالم يحمّلوا نفس صورة المنتج من سيرفر واحد في أمريكا، كل واحد بيحمّلها من أقرب مدينة ليه.",
      },
      {
        term: "Amazon CloudFront",
        arabicMeaning:
          "خدمة الـ CDN الرسمية من AWS اللي بتستخدم مئات الـ Edge Locations لتوصيل الصور والفيديوهات والـ APIs بسرعة وأمان عالي.",
        quickExample:
          "بتربط موقعك أو الـ S3 Bucket بـ CloudFront فيتسرّع لكل المستخدمين حول العالم فوراً.",
      },
      {
        term: "Cache / Caching",
        arabicMeaning:
          "الذاكرة المؤقتة: حفظ نسخة قريبة وجاهزة من الملفات اللي مش بتتغير كتير (Static) لفترة زمنية محددة عشان الرد يبقى فوري ومنضغطش على السيرفر الأصلي.",
        quickExample:
          "المتجر يحفظ صور المنتجات في الكاش 24 ساعة، فلو 100 ألف واحد فتحوا الصفحة، السيرفر الأصلي ميتعبش.",
      },
      {
        term: "Static Content",
        arabicMeaning:
          "المحتوى الثابت اللي شكله واحد لكل المستخدمين ومبيتغيرش في كل ثانية (زي الصور، الفيديوهات، ملفات التصميم CSS/JS، وملفات PDF).",
        quickExample:
          "لوجو الموقع وصور المنتجات وفيديو الإعلان — كلها Static Content مثالية للـ Caching.",
      },
      {
        term: "Origin",
        arabicMeaning:
          "المصدر الأصلي للملفات (زي S3 Bucket أو سيرفر EC2 جوه الـ AWS Region) اللي CloudFront بيجيب منه الملف أول مرة قبل ما يحطه في الـ Cache.",
        quickExample:
          "الـ Origin بتاعك في Region فرانكفورت، والـ Edge Location في القاهرة بيسحب منه مرة واحدة ويوزع على المصريين.",
      },
    ],
    mindMap: {
      title: "خريطة رحلة الطلب مع Amazon CloudFront & Edge Locations",
      subtitle:
        "اضغط على أي عقدة عشان تشوف إيه اللي بيحصل لما مستخدم في القاهرة يطلب صور موقعك اللي متخزّن في أوروبا",
      height: 370,
      nodes: [
        {
          id: "user",
          label: "User (في القاهرة)",
          sublabel: "بيفتح موقع فيه صور كتيرة",
          x: 700,
          y: 120,
          w: 190,
          h: 64,
          shape: "pill",
          color: "blue",
          details:
            "مستخدم في مصر فتح الـ Website أو الـ Application بتاعك اللي فيه صور وفيديوهات كتيرة. لو الطلب سافر لحد أمريكا أو أوروبا كل مرة، الموقع هيبقى بطيء.",
        },
        {
          id: "edge",
          label: "Edge Location",
          sublabel: "قريب من القاهرة (CloudFront CDN)",
          x: 410,
          y: 120,
          w: 225,
          h: 68,
          shape: "ellipse",
          color: "yellow",
          isLtr: true,
          details:
            "أقرب نقطة Edge Location لـ AWS CloudFront جنب المستخدم! بتسأل نفسها: هل النسخة الـ Static دي موجودة عندي في الـ Cache ولسه صالحة؟",
          realExample:
            "CloudFront عندها أكتر من 600+ نقطة Edge Location حول العالم في مدن رئيسية زي القاهرة والرياض ودبي ولندن.",
        },
        {
          id: "hit",
          label: "Cache Hit ✓",
          sublabel: "رد فوري في مللي ثانية!",
          x: 560,
          y: 285,
          w: 200,
          h: 62,
          shape: "box",
          color: "green",
          isLtr: true,
          details:
            "لو الملف موجود في الـ Cache، الـ Edge Location بترد على المستخدم في القاهرة فوراً من غير ما تروح للـ Region الأصلي خالص! ده بيقلل الـ Latency ويخفف الحمل على سيرفراتك.",
        },
        {
          id: "miss",
          label: "Cache Miss (أول مرة)",
          sublabel: "يروح للـ Origin ويخزّن نسخة",
          x: 260,
          y: 285,
          w: 215,
          h: 62,
          shape: "box",
          color: "orange",
          isLtr: true,
          details:
            "لو الملف مش في الـ Cache (أول طلب أو مدة الصلاحية خلصت)، الـ Edge Location بتجيبه من الـ Origin Region، تديه للمستخدم، وتحفظ منه نسخة في الـ Cache للناس اللي بعده!",
        },
        {
          id: "origin",
          label: "AWS Region (Origin)",
          sublabel: "S3 / EC2 جوه الـ AZs",
          x: 115,
          y: 120,
          w: 185,
          h: 64,
          shape: "box",
          color: "purple",
          isLtr: true,
          details:
            "المصدر الأصلي لتطبيقك وصورك (مثلاً Region فرانكفورت في أوروبا). بفضل CloudFront، الـ Origin مش بيتضرب بكل طلبات المستخدمين — بس أول طلب!",
        },
      ],
      edges: [
        { from: "user", to: "edge", label: "Request" },
        { from: "edge", to: "hit", label: "موجود في الكاش" },
        { from: "hit", to: "user", dashed: true, label: "رد سريع جداً" },
        { from: "edge", to: "miss", label: "مش موجود" },
        { from: "miss", to: "origin", label: "يجيب الأصل" },
        { from: "origin", to: "edge", dashed: true, label: "يحفظ في Cache" },
      ],
    },
    deepDives: [
      {
        title: "ليه CloudFront مش بس بيسرّع الموقع — ده كمان بيوفر فلوس ويحمي السيرفر!",
        explanation:
          "تخيّل موقعك عليه مليون زائر شافوا نفس صورة البانر. من غير CloudFront، سيرفراتك في الـ Region هتستقبل مليون طلب وتدفع تكلفة Compute و Bandwidth ضخمة. مع CloudFront، الـ Edge Location بيسحب الصورة مرة واحدة بس ويوزعها على المليون، فحمل سيرفراتك بيقل بنسبة 90%+ وكمان بيساعد يحميك من هجمات DDoS!",
        analogy:
          "بدل ما كل سكان المعادي يسافروا المصنع في 6 أكتوبر يشتروا علبة لبن (Origin)، فيه سوبرماركت على أول الشارع (Edge Location) جاب كرتونة مرة واحدة وبيبيع للحي كله في دقيقة!",
      },
      {
        title: "إيه الـ Regional Edge Cache؟ (الطبقة السرية في النص!)",
        explanation:
          "في AWS، بين الـ Edge Location الصغيرة وبين الـ Origin Region فيه طبقة أكبر اسمها Regional Edge Cache (مساحة تخزينها أكبر فبتحتفظ بالملفات الأقل طلباً لفترة أطول). فلو ملف اتمسح من الـ Edge Location الصغيرة في القاهرة، بيدور في الـ Regional Edge Cache الأول قبل ما يتعب الـ Origin الأصلي!",
        warning:
          "لو غيّرت صورة أو ملف على السيرفر الأصلي بنفس الاسم، المستخدمين ممكن يفضلوا يشوفوا النسخة القديمة لحد ما مدة الـ Cache (TTL) تخلص — إلا لو عملت Cache Invalidation أو غيّرت اسم الملف (Versioning).",
      },
    ],
    comparison: {
      title: "مقارنة عملية: Origin Region فقط vs CloudFront + Edge Locations",
      subtitle:
        "بدّل بين التابين وشوف الفرق الحقيقي في السرعة والحمل لما مستخدمينك يكونوا موزعين في دول مختلفة",
      left: {
        tabLabel: "Region واحد فقط (بدون CDN)",
        badge: "كل الطلبات بتسافر للأصل",
        title: "كل مستخدم يتصل مباشرة بالـ AWS Region الأصلي",
        scenario:
          "تطبيق متجر صور وفيديوهات مستضاف في Region أمريكا أو أوروبا، ومعظم زواره من مصر والخليج.",
        howItWorks: [
          "كل زائر في القاهرة يفتح الصفحة ← المتصفح يبعت 30 طلب للصور والملفات لحد أوروبا أو أمريكا.",
          "البيانات بتقطع آلاف الكيلومترات ذهاباً وإياباً في كل مرة (Latency عالي).",
          "سيرفرات الـ Origin بتتحمل 100% من ضغط الطلبات المتكررة على نفس الصور.",
          "أي تحديث للملف بيظهر فوراً لكن على حساب البطء وتكلفة أعلى على السيرفرات.",
        ],
        pros: [
          "بسيط جداً في البداية ومفيش إعدادات Cache أو Invalidation.",
          "مناسب لو كل مستخدمينك في نفس البلد اللي فيها الـ Region والملفات قليلة.",
        ],
        cons: [
          "بطء ملحوظ (Latency عالي) للمستخدمين البعيدين عن الـ Region.",
          "حمل ضخم ومكرر على سيرفراتك وقاعدة بياناتك وقت الزحمة.",
        ],
        whenToChoose:
          "تختاره فقط في أنظمة داخلية صغيرة كل مستخدميها جنب نفس الـ Region أو في مرحلة التجربة الأولية.",
      },
      right: {
        tabLabel: "Amazon CloudFront (CDN + Edge)",
        badge: "سرعة عالمية • Caching ذكي",
        title: "توزيع وتخزين المحتوى في أقرب Edge Location لكل مستخدم",
        scenario:
          "نفس المتجر، لكن تم ربطه بـ Amazon CloudFront لتوزيع الصور والملفات الـ Static عبر الـ Edge Locations (منها القاهرة).",
        howItWorks: [
          "أول مستخدم في القاهرة يطلب الصورة ← CloudFront يجيبها من الـ Origin ويحفظها في الـ Cache المحلي.",
          "الـ 10,000 مستخدم اللي بعده في القاهرة ياخدوا الصورة مباشرة من الـ Edge Location في مللي ثانية!",
          "الـ Origin Region بيرتاح جداً لأن أغلب الطلبات المتكررة مبقتش توصله أصلاً.",
          "البيانات بتتنقل عبر شبكة AWS الخاصة السريعة مش الإنترنت العام البطيء.",
        ],
        pros: [
          "أقل Latency ممكن للمستخدمين في أي دولة حتى لو مفيهاش AWS Region (زي مصر).",
          "تخفيف ضخم للحمل عن سيرفراتك الأصلية وتقليل تكلفة الـ Scaling.",
          "حماية إضافية مدمجة ضد هجمات DDoS وتشفير HTTPS جاهز.",
        ],
        cons: [
          "محتاج تفهم مدة الكاش (TTL) وإزاي تحدّث الملفات لما تتغيّر (Invalidation / Versioning).",
        ],
        whenToChoose:
          "الخيار الأساسي لأي موقع ويب، متجر إلكتروني، منصة كورسات/فيديو، أو تطبيق ليه مستخدمين في مدن ودول مختلفة.",
      },
    },
    quizQuestions: [
      {
        question:
          "عندك موقع فيه صور وفيديوهات كتيرة متخزنة في Region أوروبا، وعايز المستخدمين في القاهرة يحملوها بأقل Latency ممكن عن طريق الـ Caching. إيه الخدمة المناسبة من AWS؟",
        options: [
          "AWS Outposts",
          "Amazon CloudFront (باستخدام Edge Locations)",
          "AWS IAM",
          "Vertical Scaling",
        ],
        correctIndex: 1,
        explanation:
          "Amazon CloudFront هي خدمة الـ CDN في AWS اللي بتستخدم الـ Edge Locations القريبة من المستخدمين (زي القاهرة) عشان تخزّن نسخ Static في الـ Cache وتوصلها بسرعة فائقة.",
        tag: "CloudFront & Edge",
      },
      {
        question:
          "إيه الترتيب الصح للفرق بين Region و Availability Zone و Edge Location في البنية العالمية لـ AWS؟",
        options: [
          "الـ Edge Location جواها Regions والـ Region جواها CDN",
          "الـ Region منطقة جغرافية جواها AZs لتشغيل السيرفرات، أما الـ Edge Location فنقاط طرفية للـ Caching (CloudFront CDN)",
          "التلاتة نفس المعنى بالظبط",
          "الـ Availability Zone بتستخدم للـ Caching فقط",
        ],
        correctIndex: 1,
        explanation:
          "الـ Region هي الأب الجغرافي اللي جواه عدة AZs (مراكز بيانات معزولة)، بينما الـ Edge Locations نقاط طرفية منتشرة في مدن أكتر بكتير لتسريع توصيل المحتوى عبر CloudFront.",
        tag: "Global Infrastructure",
      },
      {
        question:
          "الـ Edge Location بتخزّن إيه بالظبط في الـ Cache عشان ترد بسرعة على المستخدمين؟",
        options: [
          "سيرفرات Outposts 42U كاملة",
          "نسخ مؤقتة من المحتوى الـ Static (زي الصور والفيديوهات وملفات الموقع) طالما متغيّرتش لفترة معينة",
          "حسابات موظفين IAM فقط",
          "مباني الداتا سنتر الفيزيائية",
        ],
        correctIndex: 1,
        explanation:
          "الـ Cache في الـ Edge Location بيحتفظ بنسخة من الملفات الـ Static (صور، فيديوهات، ملفات واجهة) لفترة محددة عشان يرد فوراً بدون الرجوع للـ Region في كل Request.",
        tag: "Static Caching",
      },
    ],
    interviewQuestions: [
      {
        question:
          "إيه هو الـ CDN وإزاي Amazon CloudFront و الـ Edge Locations بيشتغلوا مع بعض؟",
        level: "Junior",
        shortAnswer:
          "الـ CDN (Content Delivery Network) شبكة سيرفرات موزعة عالمياً بتقرّب المحتوى من المستخدم. في AWS الخدمة هي Amazon CloudFront، وبتشتغل فوق مئات الـ Edge Locations المنتشرة حول العالم لتخزين نسخة Cache من الملفات الـ Static (صور، فيديوهات، JS/CSS) قريبة من المستخدمين فتقلل الـ Latency بشكل كبير.",
        keyPoints: [
          "وضّح الفرق بين أول طلب (Cache Miss) والطلبات اللي بعدها (Cache Hit).",
          "اذكر مثال إن المستخدم في القاهرة بيتخدم من Edge Location قريب بدل السفر لـ Region أوروبا.",
          "اذكر إنها بتخفف الضغط على الـ Origin Server كمان.",
        ],
      },
      {
        question:
          "إمتى أختار Multi-Region وإمتى أكتفي بـ Region واحد مع CloudFront؟",
        level: "Mid",
        shortAnswer:
          "لو معظم مشكلتك هي سرعة تحميل الصور والفيديوهات والصفحات الـ Static لمستخدمين حول العالم، Region واحد مع CloudFront أوفر وأبسط بكتير! لكن لو عندك عمليات كتابة لحظية على قاعدة البيانات (Dynamic Writes) أو قوانين تفرض تخزين بيانات كل دولة داخلها (زي GDPR)، ساعتها بتحتاج Multi-Region.",
        keyPoints: [
          "CloudFront مثالي لتسريع المحتوى الثابت (Read-heavy / Static) بتكلفة قليلة.",
          "Multi-Region مطلوب للامتثال القانوني أو تقليل Latency الكتابة المباشرة في الداتابيز.",
          "الاتنين بيكملوا بعض مش بالضرورة بديل لبعض في الأنظمة الضخمة.",
        ],
      },
      {
        question:
          "عميل اشتكى إنه رفع صورة جديدة للمنتج على السيرفر، بس الزوار لسه شايفين الصورة القديمة على الموقع! إيه السبب وإزاي تحلها؟",
        level: "Senior / Trap",
        shortAnswer:
          "السبب إن الصورة القديمة لسه متخزّنة في الـ Cache بتاع الـ Edge Location في CloudFront ومدة صلاحيتها (TTL) مخلصتش. الحل يا إما نعمل Cache Invalidation في CloudFront عشان يمسح النسخة القديمة، أو (الأفضل والأوفر) نستخدم File Versioning (تغيير اسم الملف زي banner-v2.png) عشان CloudFront يسحب النسخة الجديدة فوراً!",
        keyPoints: [
          "فهم سلوك الـ TTL (Time to Live) في الـ Caching.",
          "الـ File Versioning (تغيير اسم الملف) أرخص وأسرع من عمل Invalidation متكرر.",
          "دي مشكلة حقيقية بتقابل كل مطور فرونت إند وباك إند بيشتغل مع CDN.",
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPTER 8 — AWS SHARED RESPONSIBILITY MODEL (ورقة 22 + 23)
  // =========================================================================
  {
    id: "shared-responsibility-model",
    pageNumber: 8,
    sheetRef: "ورقة 22 – 23",
    tabLabel: "8. Shared Security",
    tabColor: "#ec4899",
    tabTextColor: "#ffffff",
    badge: "الأمان • المسئولية المشتركة • Audit",
    title: "نموذج المسئولية المشتركة في AWS (Shared Responsibility Model)",
    subtitle:
      "مين المسئول عن الأمان في الـ Cloud؟ إيه اللي AWS بتحميه (OF the Cloud) وإيه اللي مسئوليتك إنت (IN the Cloud)، وإزاي الحدود دي بتتغير بين EC2 و RDS!",
    penHighlightQuote:
      "AWS مسئولة عن أمن «السحابة نفسها» (Hardware و Data Center والشبكة الفيزيائية) — وإنت مسئول عن أمن «اللي جوه السحابة» (بياناتك، التشفير، الصلاحيات، وإعدادات S3)!",
    myNotes: [
      {
        term: "مسئولية AWS — Security OF the Cloud (ملكش دعوة بيهم أصلاً!)",
        arabicNote:
          "كل ما يخص البنية التحتية الفيزيائية وتشغيل السحابة نفسها مسئولية AWS بالكامل:",
        highlight: "mint",
        subItems: [
          "Hardware / Rack (الأجهزة الفيزيائية وتبديلها والتخلص الآمن من الأقراص التالفة).",
          "Data Center (المباني، الحراسة الأمنية، الكهرباء، التبريد).",
          "الشبكة الفيزيائية ومنع اعتراض الكابلات (Physical Network Interception) بين مراكز البيانات.",
        ],
        tag: "Security OF the Cloud",
      },
      {
        term: "مسئوليتك أنت — Security IN the Cloud (داخل الـ Cloud)",
        arabicNote:
          "أي حاجة إنت بتحطها جوه السحابة وإزاي بتعملها Configuration مسئوليتك إنت بالكامل:",
        highlight: "rose",
        subItems: [
          "بياناتك (Data) وتصنيفها وتشفيرها (Encryption)!",
          "Identity & Authorization (إدارة المستخدمين والصلاحيات في IAM: مين يدخل على إيه).",
          "إعدادات الخدمات (Configuration): مثال من ورقك ← S3 Bucket! لو سبت الـ Bucket مفتوح Public للناس كلها وبياناتك اتسربت، ده خطأ Config بتاعك إنت مش خطأ AWS!",
        ],
        tag: "Security IN the Cloud",
      },
      {
        term: "⚠️ تصحيح علمي مهم جداً لنقطة «encrypted or not» في ورقة 22!",
        arabicNote:
          "في ورقة 22 كانت «encrypted or not» مكتوبة تحت AWS مع «اعتراض» — هنا لازم نفرّق بدقة عشان الامتحان:",
        highlight: "yellow",
        subItems: [
          "✅ حماية الكابلات والشبكة الفيزيائية لـ AWS ومنع «اعتراض» الترافيك بين مراكز البيانات ← دي فعلاً مسئولية AWS.",
          "❗ لكن قرار «هل بياناتك إنت (في S3 أو الداتابيز أو السيرفر) تبقى Encrypted or not» وتفعيل التشفير وإدارة المفاتيح ← ده مسئوليتك إنت كعميل (Security IN the Cloud)!",
        ],
        tag: "تصحيح مهم للامتحان!",
      },
      {
        term: "Security Audit والفرق بين EC2 و RDS (ورقة 23)",
        arabicNote:
          "حدود المسئولية بتتغير حسب نوع الخدمة اللي بتستخدمها (وبتسأل عليها في الـ Security Audit):",
        highlight: "sky",
        subItems: [
          "في خدمات زي EC2 (IaaS): لو عملت Setup لـ OS و Database بنفسك ← أنت المسئول عن الـ OS والـ Database (تحديثاتهم وأمانهم و Setup بتاعهم)!",
          "في خدمات مُدارة زي RDS (مكتوبة cards/rds في الورق — المقصود Amazon RDS): AWS بتدير الـ OS وتحديثات محرك الـ Database عنك، وإنت مسئول بس عن بياناتك وجداولك وإعدادات الصلاحيات والـ Firewall!",
        ],
        tag: "تركاية EC2 vs RDS",
      },
    ],
    stickyWarning: {
      title: "📌 خلاصة القلم الأحمر (جملة واحدة تحل 100% من أسئلة الأمان!)",
      body: "احفظ المعادلة دي بالظبط: AWS = Security OF the Cloud (الأرض والمبنى والهاردوير والـ Rack والشبكة الفيزيائية). العميل (إنت) = Security IN the Cloud (بياناتك + تشفيرها + IAM Identity & Authorization + إعدادات S3 Bucket + تحديثات الـ OS على EC2)!",
    },
    glossary: [
      {
        term: "Shared Responsibility Model",
        arabicMeaning:
          "نموذج المسئولية المشتركة: القاعدة اللي بتقسم مسئولية الأمان والامتثال بوضوح بين AWS (أمن السحابة نفسها) والعميل (أمن كل ما بداخل السحابة).",
        quickExample:
          "زي شقة متأجّرة في كمبوند: إدارة الكمبوند مسئولة عن السور وبوابة العمارة (AWS)، وإنت مسئول تقفل باب شقتك بالمفتاح وتحمي دهبك جواها (أنت).",
      },
      {
        term: "Security OF the Cloud",
        arabicMeaning:
          "أمن السحابة نفسها (مسئولية AWS): حماية المباني والـ Data Centers والهاردوير والـ Racks والشبكة الفيزيائية والـ Hypervisor.",
        quickExample:
          "تأمين بوابات الداتا سنتر بالكاميرات وتدمير الهاردات التالفة مسئولية AWS بالكامل.",
      },
      {
        term: "Security IN the Cloud",
        arabicMeaning:
          "أمن ما بداخل السحابة (مسئوليتك إنت): حماية بياناتك، تشفيرها، صلاحيات المستخدمين (IAM)، إعدادات الـ Firewalls، والـ S3 Buckets.",
        quickExample:
          "لو موظف ساب كلمة السر سهلة أو فتح S3 Bucket للجمهور، دي مسئولية العميل.",
      },
      {
        term: "Identity & Authorization",
        arabicMeaning:
          "الهوية والصلاحيات: إثبات «إنت مين؟» (Identity / Authentication) و«مسموحلك تعمل إيه؟» (Authorization) — ودي بتديرها في AWS بخدمة IAM.",
        quickExample:
          "المتدرب مسموحله يقرأ الملفات بس، والمدير مسموحله يحذف ويعدل.",
      },
      {
        term: "S3 Bucket",
        fullName: "Amazon Simple Storage Service Bucket",
        arabicMeaning:
          "حاوية تخزين سحابية للملفات والصور والنسخ الاحتياطية في AWS — أشهر مثال على مسئولية العميل في ضبط الـ Config والخصوصية والتشفير.",
        quickExample:
          "تخزّن فواتير العملاء في S3 Bucket وتقفله Private وتشغّل عليه Encryption.",
      },
      {
        term: "Amazon RDS",
        fullName: "Relational Database Service",
        arabicMeaning:
          "خدمة قواعد بيانات مُدارة من AWS (زي MySQL و PostgreSQL): AWS بتدير السيرفر والـ OS وتحديثات محرك الداتابيز، وإنت بتركز على بياناتك وصلاحياتك.",
        quickExample:
          "عكس إنك تسطّب MySQL بنفسك على EC2 وتقعد تحدث Linux وتعمل Backups بإيدك.",
        noteFromPaper: "rds / cards",
      },
      {
        term: "Security Audit",
        arabicMeaning:
          "المراجعة الأمنية: فحص دوري للتأكد إن كل الإعدادات (الـ OS، الصلاحيات، التشفير، الـ S3 Buckets) متأمنة ومطابقة للمعايير والقوانين.",
        quickExample:
          "مدقق أمان يراجع حسابك ويتأكد إن مفيش S3 Bucket مفتوح Public بالغلط وإن كل الحسابات عليها MFA.",
      },
    ],
    mindMap: {
      title: "خريطة AWS Shared Responsibility Model (مين مسئول عن إيه؟)",
      subtitle:
        "اضغط على أي طبقة عشان تشوف بوضوح خط الفصل بين مسئولية AWS ومسئوليتك إنت",
      height: 380,
      nodes: [
        {
          id: "customer",
          label: "مسئوليتك أنت (Customer)",
          sublabel: "Security IN the Cloud",
          x: 410,
          y: 55,
          w: 270,
          h: 58,
          shape: "ellipse",
          color: "rose",
          details:
            "أي حاجة إنت بتحطها جوه حساب AWS وإزاي بتعملها Config مسئوليتك إنت: بياناتك، تشفيرها، صلاحيات المستخدمين، وإعدادات الخدمات.",
        },
        {
          id: "data",
          label: "بياناتك + التشفير",
          sublabel: "Data & Encryption + S3 Config",
          x: 670,
          y: 165,
          w: 215,
          h: 62,
          shape: "box",
          color: "orange",
          details:
            "إنت اللي بتملك بياناتك، وإنت المسئول عن تفعيل التشفير عليها وضبط خصوصية الـ S3 Bucket عشان متتسربش للعامة!",
          extraTip:
            "افتكر التصحيح المهم: قرار تشفير بياناتك (Encrypted or not) هو مسئوليتك إنت كعميل!",
        },
        {
          id: "iam",
          label: "Identity & Auth",
          sublabel: "IAM Users • Roles • MFA",
          x: 410,
          y: 165,
          w: 205,
          h: 62,
          shape: "box",
          color: "purple",
          isLtr: true,
          details:
            "تحديد مين يدخل على الحساب (Identity) وإيه الصلاحيات المسموحة ليه (Authorization) بتطبيق مبدأ أقل صلاحية (Least Privilege) وتفعيل MFA.",
        },
        {
          id: "osdb",
          label: "OS & Database",
          sublabel: "عليك في EC2 • على AWS في RDS",
          x: 150,
          y: 165,
          w: 215,
          h: 62,
          shape: "box",
          color: "yellow",
          isLtr: true,
          details:
            "دي الطبقة المتحركة! لو شغّال على EC2 (IaaS) وعامل Setup لداتابيز، فإنت مسئول عن تحديثات الـ OS والداتابيز. أما في RDS (Managed) فـ AWS بتدير الـ OS وتحديثات المحرك عنك!",
        },
        {
          id: "aws",
          label: "مسئولية AWS (Security OF the Cloud)",
          sublabel: "Hardware / Rack • Data Center • الشبكة الفيزيائية",
          x: 410,
          y: 310,
          w: 560,
          h: 72,
          shape: "box",
          color: "green",
          details:
            "AWS بتحميك بالكامل تحت الخط ده: مباني الـ Data Centers، الحراسة الفيزيائية، الـ Hardware و الـ Racks، الكهرباء والتبريد، وحماية الشبكة الفيزيائية من الاعتراض — كل ده ملكش دعوة بيه أصلاً!",
          realExample:
            "مستحيل إنت كمطور تدخل Data Center بتاعة AWS تفحص كابلاتها؛ AWS بتقدم لك تقارير تدقيق عالمية (AWS Artifact) تثبت إنها مؤمّنة بالكامل.",
        },
      ],
      edges: [
        { from: "customer", to: "data" },
        { from: "customer", to: "iam" },
        { from: "customer", to: "osdb" },
        { from: "data", to: "aws", dashed: true, label: "خط الفصل" },
        { from: "iam", to: "aws", dashed: true, label: "مسئولية مشتركة" },
        { from: "osdb", to: "aws", dashed: true, label: "تتحرك في RDS" },
      ],
    },
    deepDives: [
      {
        title: "الطبقة التالتة اللي بتسعد المصححين: المسئولية المشتركة فعلياً (Shared Controls)!",
        explanation:
          "في حاجات بتتقسم بينكم انتو الاتنين:\n• التحديثات (Patch Management): AWS بتحدّث الهاردوير والـ Hypervisor والخدمات المُدارة (زي RDS)، وإنت بتحدّث نظام التشغيل (OS) والتطبيقات على EC2.\n• الوعي والتدريب (Awareness & Training): AWS بتدرّب موظفينها، وإنت بتدرّب موظفين شركتك ميعملوش أخطاء أمنية (زي تسريب Access Keys أو فتح S3 Bucket Public!).",
        analogy:
          "زي قيادة عربية إيجار: شركة الإيجار مسئولة إن الفرامل والموتور سلام (AWS)، وإنت مسئول تسوق بحذر وتربط الحزام ومتسيبش المفتاح في العربية (أنت).",
      },
      {
        title: "ليه تسريب الـ S3 Bucket هو أشهر كارثة أمنية في العالم؟",
        explanation:
          "كتير من الاختراقات الشهيرة لشركات كبيرة حصلت مش لأن AWS اتخترقت، لكن لأن مهندس نسي وعمل Configuration غلط لـ S3 Bucket وخلاه Public Read للإنترنت كله! AWS النهاردة بتقفل الـ Public Access افتراضياً (Block Public Access)، لكن تظل إعدادات الـ Config والصلاحيات مسئوليتك في أي Security Audit.",
        warning:
          "أوعى ترفع ملفات سرية على S3 من غير ما تتأكد إن Block Public Access شغال، وإن التشفير (Encryption) متفعّل، وإن صلاحيات الـ IAM على قد الحاجة فقط!",
      },
    ],
    comparison: {
      title: "مقارنة عملية: مسئوليتك على EC2 (IaaS) vs Amazon RDS (Managed)",
      subtitle:
        "بدّل بين التابين وشوف خط الـ Shared Responsibility بيتحرك إزاي لما تستخدم خدمة مُدارة بدل ما تعمل Setup بنفسك",
      left: {
        tabLabel: "قاعدة بيانات على EC2 (أنت عامل Setup)",
        badge: "مسئولية أعلى عليك",
        title: "تنصيب وإدارة الـ OS و الـ Database بنفسك على EC2",
        scenario:
          "فتحت سيرفر EC2 فاضي وسطّبت عليه Linux و PostgreSQL بإيدك.",
        howItWorks: [
          "AWS مسئولة بس عن الـ Hardware والـ Data Center والشبكة الفيزيائية.",
          "أنت المسئول عن تحديثات الأمان لنظام التشغيل (OS Patching).",
          "أنت المسئول عن تحديث محرك الـ Database وعمل الـ Backups والـ High Availability.",
          "أنت المسئول عن التشفير، الـ Firewall، وصلاحيات المستخدمين والبيانات.",
        ],
        pros: [
          "تحكم كامل 100% في إعدادات نظام التشغيل ومحرك قاعدة البيانات.",
          "تقدر تسطّب أي إضافات أو إصدارات نادرة مش مدعومة في الخدمات المُدارة.",
        ],
        cons: [
          "عبء أمني وتشغيلي كبير جداً عليك في كل Security Audit.",
          "أي تأخير في تحديث ثغرة في الـ OS أو الـ DB يعرّض بياناتك للاختراق.",
        ],
        whenToChoose:
          "تختاره بس لو محتاج صلاحيات Root على نظام التشغيل أو عندك قاعدة بيانات قديمة مش مدعومة في RDS.",
      },
      right: {
        tabLabel: "Amazon RDS (خدمة مُدارة)",
        badge: "AWS تشيل عنك الـ OS والـ DB Patching",
        title: "تشغيل قاعدة البيانات عبر خدمة RDS المُدارة من AWS",
        scenario:
          "شغّلت نفس قاعدة بيانات PostgreSQL لكن باستخدام خدمة Amazon RDS بدل ما تسطبها بنفسك على EC2.",
        howItWorks: [
          "AWS بتدير الـ Hardware + Data Center + نظام التشغيل (OS) + تحديثات محرك الداتابيز + الـ Automated Backups!",
          "إنت مش بتدخل على الـ OS أصلاً ومش بتقلق من ثغراته.",
          "مسئوليتك بتركّز بس على: بياناتك وجداولك، تفعيل التشفير، إعدادات الشبكة (Security Groups)، وصلاحيات مستخدمي الداتابيز.",
          "نجاحك في الـ Security Audit بيبقى أسهل وأسرع بكتير!",
        ],
        pros: [
          "مسئولية أمنية وتشغيلية أقل بكتير عليك (أمان أعلى بمجهود أقل).",
          "Multi-AZ و Backups وتحديثات أمنية أوتوماتيك بضغطة زر.",
        ],
        cons: [
          "مفيش دخول مباشر (SSH) على نظام التشغيل اللي ورا قاعدة البيانات.",
        ],
        whenToChoose:
          "الخيار الأول والأذكى لـ 95% من التطبيقات الحديثة عشان تشيل همّ الـ OS وتحديثات الداتابيز من على كتافك.",
      },
    },
    quizQuestions: [
      {
        question:
          "حسب AWS Shared Responsibility Model، أي من المهام التالية هي مسئولية العميل (Security IN the Cloud) وليست مسئولية AWS؟",
        options: [
          "حماية مباني الـ Data Center بالكاميرات والحراسة",
          "استبدال الـ Hardware والـ Rack التالف",
          "ضبط إعدادات الخصوصية والتشفير لـ S3 Bucket وصلاحيات IAM",
          "تأمين الشبكة الفيزيائية بين مراكز بيانات AWS",
        ],
        correctIndex: 2,
        explanation:
          "بياناتك، تفعيل التشفير عليها، إعدادات الـ S3 Bucket (Config)، وصلاحيات IAM (Identity & Authorization) كلها مسئوليتك إنت كعميل (Security IN the Cloud)!",
        tag: "Security IN the Cloud",
      },
      {
        question:
          "في شركة مشغّلة قاعدة بيانات على Amazon EC2 (عاملين Setup بنفسهم) وشركة تانية مشغّلاها على Amazon RDS. مين المسئول عن تحديثات نظام التشغيل (OS Patching) في الحالتين؟",
        options: [
          "AWS في الحالتين",
          "العميل في الحالتين",
          "العميل في حالة EC2، و AWS في حالة RDS",
          "مفيش حد مسئول عن تحديث الـ OS",
        ],
        correctIndex: 2,
        explanation:
          "في EC2 (IaaS) العميل مسئول عن تحديث وإدارة الـ OS والـ Database اللي سطّبها، أما في RDS (خدمة مُدارة) فـ AWS هي اللي بتدير وتحدّث الـ OS ومحرك الداتابيز.",
        tag: "EC2 vs RDS",
      },
      {
        question:
          "مين المسئول عن حماية الـ Hardware والـ Data Center ومنع اعتراض الكابلات الفيزيائية جوه مراكز بيانات AWS؟",
        options: [
          "AWS بالكامل (Security OF the Cloud)",
          "العميل عن طريق الـ AWS Console",
          "مطور الفرونت إند",
          "الـ S3 Bucket Configuration",
        ],
        correctIndex: 0,
        explanation:
          "الـ Hardware والـ Rack ومباني الـ Data Center والشبكة الفيزيائية كلها Security OF the Cloud — مسئولية AWS بالكامل وملكش دعوة بيها أصلاً!",
        tag: "Security OF the Cloud",
      },
    ],
    interviewQuestions: [
      {
        question:
          "اشرح AWS Shared Responsibility Model في 30 ثانية بوضوح.",
        level: "Junior",
        shortAnswer:
          "النموذج بيقسّم الأمان لجزئين: AWS مسئولة عن Security OF the Cloud (مباني الـ Data Centers، الـ Hardware والـ Rack، الكهرباء، والشبكة الفيزيائية). والعميل مسئول عن Security IN the Cloud (بياناته، تشفيرها، صلاحيات IAM، إعدادات الخدمات زي S3 Bucket، وتحديثات الـ OS في خدمات زي EC2).",
        keyPoints: [
          "احفظ التعبيرين الإنجليزيين بالظبط: Security OF the Cloud vs Security IN the Cloud.",
          "اذكر مثال S3 Bucket Configuration و IAM كمسئولية واضحة للعميل.",
          "اذكر إن حدود المسئولية بتتغير حسب نوع الخدمة (EC2 vs RDS vs Lambda).",
        ],
      },
      {
        question:
          "إزاي بتختلف مسئوليتك في الـ Security Audit بين EC2 و RDS و S3؟",
        level: "Mid",
        shortAnswer:
          "على EC2 (IaaS) إنت مسئول عن كل حاجة من أول الـ OS والـ Firewall لحد التطبيق والبيانات. على RDS (Managed) AWS بتشيل عنك الـ OS وتحديثات محرك الداتابيز وإنت بتركّز على الصلاحيات والبيانات والتشفير. وعلى S3 (Abstracted) إنت مش بتشوف سيرفرات أصلاً، فمسئوليتك بتبقى 100% في تصنيف البيانات وتشفيرها وضبط سياسات الوصول (Bucket Policies).",
        keyPoints: [
          "اربطها بفصل 3 (IaaS vs PaaS vs Managed): كل ما الخدمة تبقى مُدارة أكتر، مسئولية AWS بتزيد ومسئوليتك بتتركز في البيانات والـ Config.",
          "في كل الأحوال، بياناتك و IAM دايماً مسئوليتك إنت!",
        ],
      },
      {
        question:
          "سؤال فخ: هل AWS بتشفّر بياناتك تلقائياً وتتحمل مسئولية تسريبها لو سبت الـ S3 Bucket مفتوح؟",
        level: "Senior / Trap",
        shortAnswer:
          "لأ! ملكية البيانات، وتصنيفها، وتحديد إعدادات التشفير وإدارة المفاتيح (Encryption)، وضبط صلاحيات الوصول للـ S3 Bucket كلها مسئولية العميل (Security IN the Cloud). حتى لو AWS بتوفرلك أدوات قوية للتشفير (زي KMS و S3 Default Encryption) وبتقفل الـ Public Access افتراضياً، لو إنت فتحت الـ Bucket للجمهور فالمسئولية القانونية والأمنية عليك إنت بالكامل!",
        keyPoints: [
          "فرّق بوضوح بين «الأدوات اللي AWS بتوفرها» وبين «مسئولية تفعيلها وضبطها».",
          "حماية الشبكة الفيزيائية لـ AWS ≠ حماية بياناتك من خطأ Config في S3 أو IAM.",
          "الـ Security Audit بيركّز دايماً على أخطاء الـ Misconfiguration لأنها السبب رقم 1 في اختراقات الكلاود.",
        ],
      },
    ],
  },
];
