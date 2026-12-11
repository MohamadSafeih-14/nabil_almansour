import type { Lang } from './content';

export const home = {
  en: {
    hero: {
      eyebrow: 'Attorney at Law in Damascus',
      headline: 'Legal Counsel Built for High-Stakes Decisions',
      subheadline:
        'I deliver practical, results-driven representation for businesses, executives, and individuals navigating complex legal challenges.',
      primaryCta: 'Request a Consultation',
      secondaryCta: 'Explore Practice Areas',
      imageAlt: 'Nabil Al-Mansour, attorney at law, in a professional setting',
    },
    metrics: [
      { value: '25+', label: 'Years of combined courtroom and transactional experience' },
      { value: '$140M+', label: 'Recovered and protected for clients' },
      { value: '400+', label: 'Businesses and families advised with trusted counsel' },
      { value: '98%', label: 'Client retention rate' },
    ],
    practice: {
      kicker: 'Practice Areas',
      title: 'Focused counsel for the moments that matter',
      intro:
        'I combine deep subject-matter knowledge with a clear, business-minded approach so you can move forward with confidence.',
      areas: [
        {
          slug: 'business-corporate-law',
          icon: 'briefcase',
          title: 'Business & Corporate Law',
          desc: 'Entity formation, commercial contracts, mergers and acquisitions, and outside general counsel services tailored to growing companies.',
        },
        {
          slug: 'civil-commercial-litigation',
          icon: 'scales',
          title: 'Civil & Commercial Litigation',
          desc: 'Assertive representation in contract disputes, partnership conflicts, and high-value commercial claims.',
        },
        {
          slug: 'employment-law',
          icon: 'people',
          title: 'Employment Law',
          desc: 'Proactive workplace compliance, executive agreements, and defense or prosecution of wrongful termination and wage disputes.',
        },
        {
          slug: 'estate-planning-probate',
          icon: 'estate',
          title: 'Estate Planning & Probate',
          desc: 'Comprehensive wills, revocable living trusts, succession planning, and trust administration to protect generational wealth.',
        },
      ],
      learnMore: 'Learn more',
    },
    why: {
      kicker: 'Why Work With Me',
      title: 'Counsel built on clarity, access, and resolve',
      points: [
        {
          title: 'Direct Attorney Access',
          desc: 'Your matter is handled directly by me—never handed off to an unfamiliar junior team.',
        },
        {
          title: 'Business-First Strategy',
          desc: 'I align legal strategy with your commercial timeline, risk tolerance, and financial goals.',
        },
        {
          title: 'Transparent Billing',
          desc: 'Clear fee structures, regular status updates, and zero surprise invoices.',
        },
      ],
    },
    testimonials: {
      kicker: 'Client Testimonials',
      title: 'Trusted by leaders and families alike',
      items: [
        {
          quote:
            'Nabil stepped into a contentious vendor dispute and resolved it before it ever reached trial. His preparation and calm under pressure saved our company months of distraction.',
          author: 'Elena Rostova',
          role: 'COO, a regional logistics company',
        },
        {
          quote:
            'He structured our Series A financing and reworked our customer contracts in under three weeks. It felt like having in-house legal counsel.',
          author: 'Marcus Vance',
          role: 'Founder, a technology startup',
        },
        {
          quote:
            'Updating our family trust felt overwhelming until we met with Nabil Al-Mansour. He explained every option in plain language and handled every detail.',
          author: 'David & Priya Nair',
          role: 'Private Clients',
        },
      ],
    },
    cta: {
      headline: 'Ready to Protect What You’ve Built?',
      subtext:
        'Speak directly with me to evaluate your options and map out your next steps.',
      button: 'Book Your Confidential Consultation',
    },
  },
  ar: {
    hero: {
      eyebrow: 'محامٍ في دمشق',
      headline: 'استشارات قانونية مبنية للقرارات المصيرية',
      subheadline:
        'أقدّم تمثيلاً عمليًا وفعّالاً للشركات والمديرين التنفيذيين والأفراد الذين يواجهون تحديات قانونية معقدة.',
      primaryCta: 'اطلب استشارة',
      secondaryCta: 'استكشف مجالات الممارسة',
      imageAlt: 'نبيل المنصور، محامٍ، في بيئة مهنية',
    },
    metrics: [
      { value: '+25', label: 'عامًا من الخبرة المشتركة في التقاضي والمعاملات' },
      { value: '+140 مليون دولار', label: 'تم استردادها وحمايتها لصالح العملاء' },
      { value: '+400', label: 'شركة وعائلة نالت مشورة موثوقة' },
      { value: '98%', label: 'معدل احتفاظ بالعملاء' },
    ],
    practice: {
      kicker: 'مجالات الممارسة',
      title: 'مشورة مركّزة للحظات التي تصنع الفارق',
      intro:
        'أجمع بين معرفة متخصصة عميقة ونهج واضح يراعي احتياجات الأعمال، لتتمكن من المضي قدمًا بثقة.',
      areas: [
        {
          slug: 'business-corporate-law',
          icon: 'briefcase',
          title: 'قانون الشركات والأعمال',
          desc: 'تأسيس الشركات، العقود التجارية، الاندماج والاستحواذ، وخدمات المستشار القانوني الخارجي المصممة للشركات النامية.',
        },
        {
          slug: 'civil-commercial-litigation',
          icon: 'scales',
          title: 'التقاضي المدني والتجاري',
          desc: 'تمثيل حازم في نزاعات العقود، وخلافات الشراكة، والمطالبات التجارية عالية القيمة.',
        },
        {
          slug: 'employment-law',
          icon: 'people',
          title: 'قانون العمل',
          desc: 'امتثال استباقي في مكان العمل، اتفاقيات التنفيذيين، والدفاع أو الملاحقة في قضايا الفصل التعسفي ونزاعات الأجور.',
        },
        {
          slug: 'estate-planning-probate',
          icon: 'estate',
          title: 'التخطيط العقاري وإجراءات الوصايا',
          desc: 'وصايا شاملة، صناديق ائتمانية حية قابلة للإلغاء، تخطيط التعاقب، وإدارة الأمانات لحماية الثروة العابرة للأجيال.',
        },
      ],
      learnMore: 'اعرف المزيد',
    },
    why: {
      kicker: 'لماذا تعمل معي',
      title: 'استشارة تقوم على الوضوح والوصول المباشر والحسم',
      points: [
        {
          title: 'وصول مباشر إلى المحامي',
          desc: 'أتولى ملفك بنفسي مباشرة — ولا يُسلَّم أبدًا إلى فريق مبتدئ غير معروف.',
        },
        {
          title: 'استراتيجية تضع الأعمال أولًا',
          desc: 'أُنسجم استراتيجيتي القانونية مع جدولك التجاري ومستوى تحمل المخاطر وأهدافك المالية.',
        },
        {
          title: 'فوترة شفافة',
          desc: 'هياكل رسوم واضحة، تحديثات منتظمة عن سير العمل، ولا فواتير مفاجئة.',
        },
      ],
    },
    testimonials: {
      kicker: 'آراء العملاء',
      title: 'موضع ثقة القادة والعائلات على حد سواء',
      items: [
        {
          quote:
            'تدخل نبيل في نزاع محتدم مع أحد الموردين وأنهاه قبل الوصول إلى المحاكمة. إن استعداده وهدوءه تحت الضغط وفّرا على شركتنا أشهرًا من التشتيت.',
          author: 'إيلينا روستوفا',
          role: 'المديرة التنفيذية للعمليات، باسيفيك ريدج لوجستكس',
        },
        {
          quote:
            'قام بهيكلة تمويل الجولة (أ) وإعادة صياغة عقود عملائنا في أقل من ثلاثة أسابيع. شعرت وكأن لدينا مستشارًا قانونيًا داخليًا.',
          author: 'ماركوس فانس',
          role: 'المؤسس، نورثستار أناليتكس',
        },
        {
          quote:
            'كان تنظيم وصيتنا وشؤون عائلتنا أمرًا مربكًا حتى التقينا بنبيل المنصور. شرح كل خيار بلغة واضحة وتولى كل التفاصيل.',
          author: 'ديفيد وبريا ناير',
          role: 'عملاء خاصون',
        },
      ],
    },
    cta: {
      headline: 'هل أنت مستعد لحماية ما بنيته؟',
      subtext: 'تحدث معي مباشرة لتقييم خياراتك ورسم خطواتك القادمة.',
      button: 'احجز استشارتك السرية',
    },
  },
} as const;

export const about = {
  en: {
    kicker: 'About Nabil',
    title: 'Big-firm rigor. Personal commitment.',
    storyTitle: 'My Approach',
    story: [
      'I founded my practice on the belief that sophisticated legal representation should be accessible, responsive, and grounded in common sense. I bring big-firm rigor with the personal attention of a solo practice. Whether negotiating a multi-million-dollar acquisition or guiding a family through estate administration, I focus on clear communication and measurable outcomes.',
    ],
    values: [
      { label: 'Grounded in principle', text: 'Accessible, responsive, and grounded in common sense.' },
      { label: 'Focused on outcomes', text: 'Clear communication and measurable results in every matter.' },
    ],
    teamKicker: 'Your Attorney',
    teamTitle: 'Experienced counsel you can rely on',
    attorneys: [
      {
        name: 'Nabil Al-Mansour',
        title: 'Attorney at Law',
        focus: 'Business Law, Civil Litigation, Employment Law & Estate Planning',
        bio: 'Nabil Al-Mansour has spent 16 years representing business owners, companies, executives, and families in negotiations and before the courts. Known for sharp advocacy and pragmatic, business-minded counsel, he handles matters ranging from complex contract disputes and employment claims to business transactions and estate planning. Clients work directly with Nabil from the first call to final resolution.',
        education: 'LL.B., Faculty of Law, Damascus University; Diploma in Commercial Law',
        admissions: 'Syrian Bar Association (Damascus)',
        recognition: 'Recognized for excellence in commercial and civil practice (2021–2026)',
        initials: 'JH',
        photo: '/hero-lawyer.jpg',
      },
    ],
    labels: {
      focus: 'Practice Focus',
      education: 'Education',
      admissions: 'Bar Admissions',
      recognition: 'Recognition',
    },
  },
  ar: {
    kicker: 'نبذة عني',
    title: 'صرامة المكاتب الكبرى. التزام شخصي.',
    storyTitle: 'منهجي',
    story: [
      'أسستُ ممارستي القانونية على قناعة بأن التمثيل القانوني المتقن يجب أن يكون متاحًا وسريع الاستجابة ومرتبطًا بالمنطق العملي. أقدّم صرامة المكاتب الكبرى مع الاهتمام الشخصي الذي يوفره العمل المستقل. وسواء كنت أفاوض على صفقة استحواذ بملايين الدولارات أو أرشد عائلة خلال إجراءات إدارة التركة، فإنني أركز على التواصل الواضح والنتائج القابلة للقياس.',
    ],
    values: [
      { label: 'قائم على مبدأ', text: 'إتاحة الوصول، سرعة الاستجابة، والارتكاز إلى المنطق العملي.' },
      { label: 'أركز على النتائج', text: 'تواصل واضح ونتائج قابلة للقياس في كل قضية.' },
    ],
    teamKicker: 'محاميكم',
    teamTitle: 'مستشار خبير يمكنك الاعتماد عليه',
    attorneys: [
      {
        name: 'نبيل المنصور',
        title: 'محامٍ',
        focus: 'قانون الأعمال، التقاضي المدني، قانون العمل والتخطيط العقاري',
        bio: 'أمضى نبيل المنصور 16 عامًا في تمثيل أصحاب الأعمال والشركات والمديرين التنفيذيين والعائلات في المفاوضات وأمام المحاكم. يُعرف بمرافعاته الحازمة ومشورته العملية التي تراعي واقع الأعمال، ويتولى قضايا تتراوح بين نزاعات العقود المعقدة وقضايا العمل والمعاملات التجارية وتنظيم الشؤون العائلية والإرثية. يعمل العملاء مباشرة مع نبيل من الاتصال الأول حتى إغلاق الملف.',
        education: 'إجازة في الحقوق، كلية الحقوق – جامعة دمشق؛ دبلوم في القانون التجاري',
        admissions: 'نقابة المحامين في سورية (دمشق)',
        recognition: 'تقدير مهني في الممارسة التجارية والمدنية (2021–2026)',
        initials: 'JH',
        photo: '/hero-lawyer.jpg',
      },
    ],
    labels: {
      focus: 'مجال الممارسة',
      education: 'التعليم',
      admissions: 'عضويات نقابة المحامين',
      recognition: 'التقدير المهني',
    },
  },
} as const;