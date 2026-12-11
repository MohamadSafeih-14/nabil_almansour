import type { Lang } from './content';

export const practices = {
  en: {
    kicker: 'Practice Areas',
    title: 'Depth of expertise. Clarity of execution.',
    intro:
      'I provide focused legal counsel across four core disciplines, combining rigorous preparation with practical, business-aware judgment.',
    items: [
      {
        id: 'business-corporate-law',
        icon: 'briefcase',
        title: 'Business & Corporate Law',
        lead: 'I serve as a long-term legal partner to startups, family-owned enterprises, and mid-market companies from launch through exit.',
        points: [
          'Corporate formation (LLCs, S-Corps, C-Corps) and founder equity agreements',
          'Commercial contract drafting, review, and vendor negotiation',
          'Mergers, acquisitions, and asset purchase transactions',
          'Corporate governance, board resolutions, and shareholder agreements',
        ],
      },
      {
        id: 'civil-commercial-litigation',
        icon: 'scales',
        title: 'Civil & Commercial Litigation',
        lead: 'When negotiation stalls, I prepare every case as if it is going to trial—giving you maximum leverage at the bargaining table and in the courtroom.',
        points: [
          'Breach of contract and commercial collections',
          'Partnership, shareholder, and LLC member disputes',
          'Unfair competition and trade secret misappropriation',
          'Pre-litigation demand letters, mediation, and arbitration',
        ],
      },
      {
        id: 'employment-law',
        icon: 'people',
        title: 'Employment Law',
        lead: 'Workplace regulations evolve constantly. I help employers build compliant policies and represent executives in high-stakes transitions.',
        points: [
          'Employee handbooks, offer letters, and independent contractor audits',
          'Executive compensation, non-solicitation, and severance agreements',
          'Defense against wage-and-hour, discrimination, and wrongful termination claims',
          'Internal workplace investigations',
        ],
      },
      {
        id: 'estate-planning-probate',
        icon: 'estate',
        title: 'Estate Planning & Probate',
        lead: 'Thoughtful planning spares your family unnecessary court delays, taxes, and conflict.',
        points: [
          'Revocable living trusts and pour-over wills',
          'Durable powers of attorney and advance healthcare directives',
          'Business succession planning for owners and partners',
          'Trust administration and probate representation',
        ],
      },
    ],
  },
  ar: {
    kicker: 'مجالات الممارسة',
    title: 'عمق في الخبرة. وضوح في التنفيذ.',
    intro:
      'أقدّم استشارات قانونية مركزة في أربعة تخصصات أساسية، أجمع فيها بين الإعداد الدقيق والحكم العملي الذي يراعي واقع الأعمال.',
    items: [
      {
        id: 'business-corporate-law',
        icon: 'briefcase',
        title: 'قانون الشركات والأعمال',
        lead: 'أعمل كشريك قانوني طويل الأمد للشركات الناشئة والمؤسسات العائلية والشركات متوسطة الحجم من مرحلة التأسيس وحتى التخارج.',
        points: [
          'تأسيس الشركات (ذ.م.م، S-Corp، C-Corp) واتفاقيات حصص المؤسسين',
          'صياغة العقود التجارية ومراجعتها والتفاوض مع الموردين',
          'عمليات الاندماج والاستحواذ وصفقات شراء الأصول',
          'حوكمة الشركات وقرارات مجلس الإدارة واتفاقيات المساهمين',
        ],
      },
      {
        id: 'civil-commercial-litigation',
        icon: 'scales',
        title: 'التقاضي المدني والتجاري',
        lead: 'عندما تتعثر المفاوضات، أُعدّ كل قضية كما لو كانت متجهة إلى المحاكمة — مما يمنحك أقصى قوة تفاوضية على طاولة المفاوضات وفي قاعة المحكمة.',
        points: [
          'الإخلال بالعقود والتحصيل التجاري',
          'نزاعات الشراكة والمساهمين وأعضاء الشركات ذات المسؤولية المحدودة',
          'المنافسة غير العادلة وسوء استخدام الأسرار التجارية',
          'خطابات الإنذار قبل التقاضي والوساطة والتحكيم',
        ],
      },
      {
        id: 'employment-law',
        icon: 'people',
        title: 'قانون العمل',
        lead: 'تتغير لوائح العمل باستمرار. أساعد أصحاب العمل على بناء سياسات متوافقة مع الأنظمة وأمثّل المديرين التنفيذيين في المراحل الانتقالية عالية المخاطر.',
        points: [
          'أدلة الموظفين وخطابات العرض وتدقيق تصنيف المتعاقدين المستقلين',
          'تعويضات التنفيذيين واتفاقيات عدم الاستقطاب وإنهاء الخدمة',
          'الدفاع ضد دعاوى الأجور وساعات العمل والتمييز والفصل التعسفي',
          'التحقيقات الداخلية في مكان العمل',
        ],
      },
      {
        id: 'estate-planning-probate',
        icon: 'estate',
        title: 'التخطيط العقاري وإجراءات الوصايا',
        lead: 'التخطيط المدروس يجنب عائلتك تأخيرات المحاكم غير الضرورية والضرائب والنزاعات.',
        points: [
          'الصناديق الائتمانية الحية القابلة للإلغاء والوصايا التكميلية',
          'التوكيلات الدائمة وتوجيهات الرعاية الصحية المسبقة',
          'تخطيط تعاقب الأعمال للمالكين والشركاء',
          'إدارة الأمانات والتمثيل في إجراءات إثبات الوصايا',
        ],
      },
    ],
  },
} as const;

export const results = {
  en: {
    kicker: 'Case Results',
    title: 'Measured outcomes. Real impact.',
    intro:
      'Every matter is different, but our approach is consistent: preparation, leverage, and a relentless focus on the client’s objective.',
    items: [
      {
        tag: 'Commercial Litigation',
        value: '$4.8M Settlement',
        title: 'Commercial Contract Dispute',
        summary:
          'Represented a regional software distributor in a breach-of-contract action against a national supplier, securing a full recovery of lost margins and legal fees prior to trial.',
      },
      {
        tag: 'Employment Defense',
        value: 'Complete Dismissal',
        title: 'Executive Misclassification Claim',
        summary:
          'Obtained summary judgment for a 120-person engineering firm facing a multi-claim employment lawsuit, eliminating over $1.2M in alleged liability.',
      },
      {
        tag: 'Corporate Transaction',
        value: '$18M Acquisition',
        title: 'Tech-Enabled Services',
        summary:
          'Served as lead transaction counsel for the sellers of a healthcare logistics company, structuring tax-efficient terms and resolving legacy IP licensing issues within a 45-day closing window.',
      },
      {
        tag: 'Trusts & Estates',
        value: 'Contested Trust Resolution',
        title: 'Multi-Party Estate Dispute',
        summary:
          'Mediated a multi-party estate dispute involving commercial real estate assets, preserving family ownership and avoiding prolonged probate litigation.',
      },
    ],
    disclaimer: 'Prior results do not guarantee a similar outcome.',
  },
  ar: {
    kicker: 'نتائج القضايا',
    title: 'نتائج ملموسة. أثر حقيقي.',
    intro:
      'تختلف كل قضية عن الأخرى، لكن نهجنا ثابت: إعداد محكم، قوة تفاوضية، وتركيز لا يلين على هدف العميل.',
    items: [
      {
        tag: 'تقاضي تجاري',
        value: 'تسوية بقيمة 4.8 مليون دولار',
        title: 'نزاع عقد تجاري',
        summary:
          'مثّلنا موزع برمجيات إقليميًا في دعوى إخلال بالعقد ضد مورد وطني، وحققنا استردادًا كاملًا للهوامش المفقودة وأتعاب المحاماة قبل الوصول إلى المحاكمة.',
      },
      {
        tag: 'الدفاع في قضايا العمل',
        value: 'رفض كامل للدعوى',
        title: 'دعوى تصنيف خاطئ لموظف تنفيذي',
        summary:
          'حصلنا على حكم مستعجل لصالح شركة هندسية تضم 120 موظفًا كانت تواجه دعوى عمل متعددة المطالبات، ما أدى إلى إسقاط مسؤولية مُدّعاة تجاوزت 1.2 مليون دولار.',
      },
      {
        tag: 'صفقة شركات',
        value: 'صفقة استحواذ بقيمة 18 مليون دولار',
        title: 'خدمات تقنية لوجستية',
        summary:
          'عملنا كمستشار قانوني رئيسي للبائعين في شركة لوجستيات رعاية صحية، حيث قمنا بهيكلة شروط ضريبية فعّالة ومعالجة مشكلات تراخيص الملكية الفكرية القديمة ضمن نافذة إغلاق مدتها 45 يومًا.',
      },
      {
        tag: 'الأمانات والتركات',
        value: 'تسوية نزاع حول أمانة',
        title: 'نزاع تركة متعدد الأطراف',
        summary:
          'تولينا الوساطة في نزاع تركة متعدد الأطراف يتعلق بأصول عقارية تجارية، مما حافظ على ملكية العائلة وتجنب تقاضيًا طويلًا لإثبات الوصية.',
      },
    ],
    disclaimer: 'النتائج السابقة لا تضمن تحقيق نتيجة مماثلة.',
  },
} as const;

export const faq = {
  en: {
    kicker: 'Frequently Asked Questions',
    title: 'Clear answers, before you take the next step',
    intro: 'A few of the questions we hear most often. If you don’t see yours, we’re happy to help.',
    items: [
      {
        q: 'How do I schedule an initial consultation?',
        a: 'You can request a consultation using the online contact form or by calling +963 11 555 0194. I will personally follow up to schedule a 30-minute call within one business day.',
      },
      {
        q: 'What should I bring to my first meeting?',
        a: 'Bring any relevant contracts, correspondence, court notices, or timelines related to your issue, along with a brief summary of your goals. If you are unsure what is relevant, simply share a short overview when booking.',
      },
      {
        q: 'How do you structure legal fees?',
        a: 'I offer hourly billing for litigation and complex advisory work, flat-fee packages for estate planning and standard business formations, and monthly retainer options for ongoing outside general counsel. All fee terms are confirmed in writing before work begins.',
      },
      {
        q: 'Does submitting the contact form create an attorney-client relationship?',
        a: 'No. Contacting me through this website or via email does not establish an attorney-client relationship, which only begins once a written engagement agreement is signed by both you and me.',
      },
    ],
  },
  ar: {
    kicker: 'الأسئلة الشائعة',
    title: 'إجابات واضحة قبل أن تتخذ خطوتك التالية',
    intro: 'بعض الأسئلة التي نسمعها كثيرًا. إذا لم تجد سؤالك، يسعدنا مساعدتك.',
    items: [
      {
        q: 'كيف يمكنني حجز استشارة أولية؟',
        a: 'يمكنك طلب استشارة عبر نموذج التواصل على الموقع أو بالاتصال على الرقم 0194 555 11 963+. سأتواصل معك شخصيًا لجدولة مكالمة مدتها 30 دقيقة خلال يوم عمل واحد.',
      },
      {
        q: 'ماذا يجب أن أحضر إلى الاجتماع الأول؟',
        a: 'أحضر أي عقود أو مراسلات أو إشعارات محكمة أو جداول زمنية ذات صلة بموضوعك، إلى جانب ملخص موجز لأهدافك. إذا لم تكن متأكدًا مما هو ذو صلة، فما عليك سوى مشاركة لمحة مختصرة عند الحجز.',
      },
      {
        q: 'كيف تحدد أتعاب المحاماة؟',
        a: 'أقدّم فوترة بالساعة للتقاضي والأعمال الاستشارية المعقدة، وباقات برسوم ثابتة للتخطيط العقاري وتأسيس الشركات القياسي، وخيارات أتعاب شهرية لخدمات المستشار القانوني الخارجي المستمرة. يتم تأكيد جميع شروط الرسوم كتابيًا قبل بدء العمل.',
      },
      {
        q: 'هل يؤدي إرسال نموذج التواصل إلى إنشاء علاقة محامٍ بموكل؟',
        a: 'لا. إن التواصل معي عبر هذا الموقع أو البريد الإلكتروني لا يُنشئ علاقة محامٍ بموكل، والتي لا تبدأ إلا بعد توقيع اتفاقية توكيل خطية من قبلك ومنّي.',
      },
    ],
  },
} as const;

export const contactPage = {
  en: {
    kicker: 'Contact',
    title: 'Tell Us About Your Legal Matter',
    subtext:
      'Complete the form below and I will respond within one business day. Please do not include confidential or time-sensitive information in your initial message.',
    fields: {
      name: 'Full Name',
      email: 'Email Address',
      phone: 'Phone Number',
      practiceArea: 'Practice Area',
      summary: 'Brief Summary of Your Matter',
      summaryPlaceholder: 'Please provide a brief overview of your situation and goals...',
      selectPlaceholder: 'Select a practice area',
      consent: 'I understand that submitting this form does not create an attorney-client relationship.',
      submit: 'Send Message',
      sending: 'Sending...',
      successTitle: 'Message received',
      successBody: 'Thank you. I will respond personally within one business day.',
      required: 'Please complete all required fields and confirm the acknowledgment.',
    },
    options: ['Business Law', 'Civil Litigation', 'Employment Law', 'Estate Planning', 'Other'],
    direct: {
      title: 'Direct Contact',
      visit: 'Office Location',
      call: 'Call Us',
      email: 'Email Us',
      hours: 'Office Hours',
    },
    note: 'For urgent court deadlines or time-sensitive matters, please call directly.',
  },
  ar: {
    kicker: 'اتصل بنا',
    title: 'أخبرنا عن مسألتك القانونية',
    subtext:
      'أكمل النموذج أدناه وسأرد عليك شخصيًا خلال يوم عمل واحد. يُرجى عدم تضمين معلومات سرية أو حساسة من حيث الوقت في رسالتك الأولية.',
    fields: {
      name: 'الاسم الكامل',
      email: 'البريد الإلكتروني',
      phone: 'رقم الهاتف',
      practiceArea: 'مجال الممارسة',
      summary: 'ملخص موجز عن مسألتك',
      summaryPlaceholder: 'يرجى تقديم لمحة موجزة عن وضعك وأهدافك...',
      selectPlaceholder: 'اختر مجال الممارسة',
      consent: 'أُقرّ بأن إرسال هذا النموذج لا يُنشئ علاقة محامٍ بموكل.',
      submit: 'إرسال الرسالة',
      sending: 'جارٍ الإرسال...',
      successTitle: 'تم استلام الرسالة',
      successBody: 'شكرًا لك. سأرد عليك شخصيًا خلال يوم عمل واحد.',
      required: 'يرجى إكمال جميع الحقول المطلوبة وتأكيد الإقرار.',
    },
    options: ['قانون الأعمال', 'التقاضي المدني', 'قانون العمل', 'التخطيط العقاري', 'أخرى'],
    direct: {
      title: 'التواصل المباشر',
      visit: 'موقع المكتب',
      call: 'اتصلوا بنا',
      email: 'راسلونا عبر البريد',
      hours: 'ساعات العمل',
    },
    note: 'بالنسبة للمواعيد القضائية العاجلة أو المسائل الحساسة للوقت، يُرجى الاتصال مباشرة.',
  },
} as const;

export type PageKey = 'home' | 'about' | 'practice' | 'results' | 'faq' | 'contact';
export function getContent(_lang: Lang) {
  return { home, about, practices, results, faq, contactPage };
}
