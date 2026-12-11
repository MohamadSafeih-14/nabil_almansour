export type Lang = 'en' | 'ar';

export const languages: Lang[] = ['en', 'ar'];
export const defaultLang: Lang = 'en';

export const ui = {
  en: {
    langLabel: 'English',
    langCode: 'EN',
    switchTo: 'العربية',
    nav: {
      home: 'Home',
      about: 'About',
      practiceAreas: 'Practice Areas',
      caseResults: 'Case Results',
      faq: 'FAQ',
      contact: 'Contact',
      cta: 'Schedule a Consultation',
    },
    firm: {
      name: 'Nabil Al-Mansour',
      tagline: 'Attorney at Law | Strategic Counsel. Decisive Advocacy.',
      practiceFocus: 'Business Law, Civil Litigation, Employment Law, and Estate Planning',
      address: 'Abu Rummaneh, Al-Jalaa Street, Bldg. 12, Floor 3, Damascus, Syria',
      phone: '+963 11 555 0194',
      phoneHref: 'tel:+963115550194',
      email: 'contact@nabilalmansour.example',
      emailHref: 'mailto:contact@nabilalmansour.example',
      whatsapp: '+963 11 555 0194',
      whatsappHref: 'https://wa.me/963115550194',
      whatsappLabel: 'WhatsApp',
      whatsappCta: 'Chat on WhatsApp',
      whatsappNote: 'Fastest response',
      hours: 'Sunday–Thursday, 9:00 AM – 5:00 PM',
      hoursLabel: 'Office Hours',
    },
    theme: {
      light: 'Light mode',
      dark: 'Dark mode',
      toggle: 'Toggle color theme',
    },
    footer: {
      disclaimerLabel: 'Legal Disclaimer:',
      disclaimer:
        'The information on this website is for general informational purposes only and does not constitute legal advice. Viewing this site or communicating with Nabil Al-Mansour through it does not create an attorney-client relationship. This website is for informational purposes only.',
      copyright: '© 2026 Nabil Al-Mansour, Attorney at Law. All rights reserved.',
      privacy: 'Privacy Policy',
      terms: 'Terms of Use',
    },
    meta: {
      homeTitle: 'Nabil Al-Mansour | Attorney at Law in Damascus',
      homeDesc:
        'Nabil Al-Mansour delivers practical, results-driven representation in business law, civil litigation, employment law, and estate planning in Damascus.',
      aboutTitle: 'About | Nabil Al-Mansour, Attorney at Law',
      aboutDesc: 'Learn about Nabil Al-Mansour\'s background, experience, and approach to sophisticated, responsive legal representation.',
      practiceTitle: 'Practice Areas | Nabil Al-Mansour, Attorney at Law',
      practiceDesc: 'Explore our business law, civil litigation, employment law, and estate planning services.',
      resultsTitle: 'Case Results | Nabil Al-Mansour, Attorney at Law',
      resultsDesc: 'Representative matters and outcomes achieved by Nabil Al-Mansour for his clients.',
      faqTitle: 'FAQ | Nabil Al-Mansour, Attorney at Law',
      faqDesc: 'Answers to common questions about consultations, fees, and working with Nabil Al-Mansour.',
      contactTitle: 'Contact | Nabil Al-Mansour, Attorney at Law',
      contactDesc: 'Contact Nabil Al-Mansour to schedule a confidential consultation.',
    },
  },
  ar: {
    langLabel: 'العربية',
    langCode: 'AR',
    switchTo: 'English',
    nav: {
      home: 'الرئيسية',
      about: 'من نحن',
      practiceAreas: 'مجالات الممارسة',
      caseResults: 'نتائج القضايا',
      faq: 'الأسئلة الشائعة',
      contact: 'اتصل بنا',
      cta: 'احجز استشارة',
    },
    firm: {
      name: 'نبيل المنصور',
      tagline: 'محامٍ | استشارات استراتيجية. مرافعة حاسمة.',
      practiceFocus: 'قانون الأعمال، التقاضي المدني، قانون العمل، والتخطيط العقاري',
      address: 'أبو رمانة، شارع الجلاء، بناء 12، الطابق الثالث، دمشق، سوريا',
      phone: '+963 11 555 0194',
      phoneHref: 'tel:+963115550194',
      email: 'contact@nabilalmansour.example',
      emailHref: 'mailto:contact@nabilalmansour.example',
      whatsapp: '+963 11 555 0194',
      whatsappHref: 'https://wa.me/963115550194',
      whatsappLabel: 'واتساب',
      whatsappCta: 'تواصل عبر واتساب',
      whatsappNote: 'الاستجابة الأسرع',
      hours: 'الأحد – الخميس، 9:00 صباحًا – 5:00 مساءً',
      hoursLabel: 'ساعات العمل',
    },
    theme: {
      light: 'الوضع الفاتح',
      dark: 'الوضع الداكن',
      toggle: 'تبديل المظهر اللوني',
    },
    footer: {
      disclaimerLabel: 'إخلاء مسؤولية قانوني:',
      disclaimer:
        'المعلومات الواردة في هذا الموقع هي لأغراض إعلامية عامة فقط ولا تُعدّ استشارة قانونية. إن تصفح هذا الموقع أو التواصل مع نبيل المنصور من خلاله لا يُنشئ علاقة محامٍ بموكل. المعلومات الواردة في هذا الموقع لأغراض إرشادية فقط.',
      copyright: '© 2026 نبيل المنصور، محامٍ. جميع الحقوق محفوظة.',
      privacy: 'سياسة الخصوصية',
      terms: 'شروط الاستخدام',
    },
    meta: {
      homeTitle: 'نبيل المنصور | محامٍ في دمشق',
      homeDesc:
        'يقدّم نبيل المنصور تمثيلاً عمليًا وفعّالاً في قانون الأعمال والتقاضي المدني وقانون العمل والتخطيط العقاري في دمشق.',
      aboutTitle: 'نبذة عني | نبيل المنصور، محامٍ',
      aboutDesc: 'تعرّف على خلفية نبيل المنصور وخبرته ونهجه في تقديم خدمات قانونية راقية وسريعة الاستجابة.',
      practiceTitle: 'مجالات الممارسة | نبيل المنصور، محامٍ',
      practiceDesc: 'استكشف خدماتنا في قانون الأعمال والتقاضي المدني وقانون العمل والتخطيط العقاري.',
      resultsTitle: 'نتائج القضايا | نبيل المنصور، محامٍ',
      resultsDesc: 'نماذج من القضايا والنتائج التي حققها نبيل المنصور لعملائه.',
      faqTitle: 'الأسئلة الشائعة | نبيل المنصور، محامٍ',
      faqDesc: 'إجابات على الأسئلة الشائعة حول الاستشارات والرسوم والتعامل مع نبيل المنصور.',
      contactTitle: 'اتصل بنا | نبيل المنصور، محامٍ',
      contactDesc: 'تواصل مع نبيل المنصور لحجز استشارة سرية.',
    },
  },
} as const;

export function getLangFromUrl(url: URL): Lang {
  const [, maybe] = url.pathname.split('/');
  if (maybe === 'ar') return 'ar';
  return 'en';
}

export function localePath(lang: Lang, path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (lang === 'en') return clean === '//' ? '/' : clean;
  return clean === '/' ? '/ar/' : `/ar${clean}`;
}

export function switchLangPath(url: URL, target: Lang): string {
  const path = url.pathname;
  const bare = path.startsWith('/ar') ? path.replace(/^\/ar/, '') || '/' : path;
  return localePath(target, bare);
}

export function dirFor(lang: Lang): 'ltr' | 'rtl' {
  return lang === 'ar' ? 'rtl' : 'ltr';
}

export function t(lang: Lang) {
  return ui[lang];
}
