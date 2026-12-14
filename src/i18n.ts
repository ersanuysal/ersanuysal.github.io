export const languages = { en: 'English', tr: 'Türkçe' } as const;
export type Lang = keyof typeof languages;
export const langs = Object.keys(languages) as Lang[];

export const site = {
  name: 'Ersan Uysal',
  email: 'ersanuysal@gmail.com',
  linkedin: 'https://www.linkedin.com/in/ersan-uysal-6b832955',
  github: '', // add your GitHub profile URL here; the link appears when filled
};

export const ui = {
  en: {
    metaTitle: 'Ersan Uysal – AI Strategy & Transformation',
    metaDescription:
      'Ersan Uysal leads AI transformation in e-commerce at LC Waikiki and builds the solutions himself: award-winning Virtual Try-On, agentic AI and production LLM products.',
    nav: { projects: 'Projects', capabilities: 'Capabilities', experience: 'Experience', contact: 'Contact' },
    cv: 'Download CV',
    themeLabel: 'Switch light or dark theme',
    skip: 'Skip to content',
    eyebrow: 'AI Strategy & Transformation · LC Waikiki · Istanbul',
    headline: 'Turning AI Strategy into Real Business Value.',
    intro:
      "I'm Ersan Uysal. For more than six years I've worked on international e-commerce products at LC Waikiki. Over the last year and a half I've built my work around AI: six AI solutions I developed, including the award-winning Virtual Try-On, are now in use, and I took each one from idea to launch myself.",
    stats: [
      { value: '6', label: 'AI solutions I built or led, all in use' },
      { value: '2026', label: 'LC Waikiki internal award for the Virtual Try-On transformation' },
      { value: '17+', label: 'years in technology, from IT and integrations to e-commerce and AI' },
    ],
    featuredLabel: 'Featured · Award-winning project',
    readCase: 'Read the case study',
    projectsTitle: 'AI projects',
    projectsIntro: 'Every project below is in use at LC Waikiki. I designed, built and shipped each one.',
    capabilitiesTitle: 'Capabilities',
    capabilities: [
      { title: 'Strategy & leadership', items: ['AI strategy & use-case prioritisation', 'Enterprise AI transformation', 'AI product management', 'International e-commerce'] },
      { title: 'Building', items: ['LLM applications, shipped to production', 'Agentic AI with MCP', 'Prompt & context engineering', 'AI workflow automation', 'Generative image AI & Virtual Try-On'] },
      { title: 'Evaluation & governance', items: ['Multi-model evaluation', 'AI cost tracking per task', 'Measurement before benefit claims'] },
    ],
    toolsLabel: 'Tools',
    tools: 'Claude · GPT · Nano Banana · Seedream · Eachlabs · Azure AI Foundry · Figma MCP · Node.js · n8n · Make.com',
    experienceTitle: 'Experience',
    journey:
      "I started my career in enterprise systems and integrations, then co-founded my own e-commerce venture in Sydney. At LC Waikiki I led marketplace integrations in more than 10 countries and the launch of the company's first mobile app in Kazakhstan. Today I turn that business and technology experience into AI solutions that reach production.",
    experience: [
      { when: '2025 – now', role: 'AI & E-Commerce CX Strategy Manager', org: 'LC Waikiki · Istanbul' },
      { when: '2021 – 2026', role: 'International E-Commerce Product Manager', org: 'LC Waikiki · marketplace integrations in 10+ countries; ran in parallel with the AI role from 2025' },
      { when: '2020 – 2021', role: 'International E-Commerce Business Analysis Specialist', org: 'LC Waikiki' },
      { when: '2007 – 2020', role: 'Earlier', org: 'Co-founder, Moodeca (cross-border e-commerce) · Software Analysis Specialist, Red Bull Türkiye · Software Support Specialist, Vodafone Türkiye · IT Security Specialist, Logsign · IT Support Specialist, IBM Türkiye' },
    ],
    educationTitle: 'Education',
    education: [
      'Computer Engineering, BSc · Newport University, Istanbul',
      'Business Administration, BA · Anadolu University',
      'Diploma of Information Technology · Strathfield College, Sydney',
      'Information Management, Associate degree · Sakarya University',
    ],
    recognitionTitle: 'Recognition & teaching',
    recognition: [
      { label: 'Award · 2026', title: 'LC Waikiki internal award', text: 'For the AI Virtual Try-On & Studio Transformation project.' },
      { label: 'Lecture · 2026', title: 'AI in e-commerce', text: "Doğuş University, Sektör Kampüste programme: Virtual Try-On and AI-driven customer experience." },
    ],
    contactTitle: "Let's talk about AI that ships.",
    cvEn: 'CV · English (PDF)',
    cvTr: 'CV · Türkçe (PDF)',
    allProjects: 'All projects',
    caseStudy: 'Case study',
    specRole: 'Role',
    specStatus: 'Status',
    specStack: 'Technologies',
    specYear: 'Year',
    specAward: 'Award',
    specOutcome: 'Outcome',
    next: 'Next case study',
    footer: 'Built with Astro',
    ariaMain: 'Main',
    illustration: 'Illustration: explains the approach, not a screenshot or real output',
    ariaToc: 'On this page',
    ariaGallery: 'Gallery',
  },
  tr: {
    metaTitle: 'Ersan Uysal – Yapay Zekâ Stratejisi ve Dönüşümü',
    metaDescription:
      "Ersan Uysal, LC Waikiki'de e-ticarette yapay zekâ dönüşümüne liderlik ediyor ve çözümleri kendisi geliştiriyor: ödüllü Virtual Try-On, agentic AI ve canlıdaki LLM ürünleri.",
    nav: { projects: 'Projeler', capabilities: 'Yetkinlikler', experience: 'Deneyim', contact: 'İletişim' },
    cv: "CV'yi indir",
    themeLabel: 'Açık veya koyu temaya geç',
    skip: 'İçeriğe geç',
    eyebrow: 'Yapay Zekâ Stratejisi ve Dönüşümü · LC Waikiki · İstanbul',
    headline: 'Yapay Zekâ Stratejisini Gerçek İş Değerine Dönüştürmek.',
    intro:
      "Ben Ersan Uysal. 6 yılı aşkın süredir LC Waikiki'de uluslararası e-ticaret ürünleri üzerinde çalışıyorum. Son 1,5 yılda işimi yapay zekâ üzerine kurdum: ödüllü Virtual Try-On dahil geliştirdiğim altı AI çözümü bugün kullanımda ve her birini fikirden yayına kadar kendim taşıdım.",
    stats: [
      { value: '6', label: 'geliştirdiğim veya yönettiğim, hepsi kullanımda olan AI çözümü' },
      { value: '2026', label: 'Virtual Try-On dönüşümü için LC Waikiki kurum içi ödülü' },
      { value: '17+', label: 'yıl teknoloji deneyimi: BT ve entegrasyondan e-ticaret ve yapay zekâya' },
    ],
    featuredLabel: 'Öne çıkan · Ödüllü proje',
    readCase: 'Proje detayını oku',
    projectsTitle: 'Yapay zekâ projeleri',
    projectsIntro: "Aşağıdaki projelerin hepsi LC Waikiki'de kullanımda. Her birini ben tasarladım, geliştirdim ve yayına aldım.",
    capabilitiesTitle: 'Yetkinlikler',
    capabilities: [
      { title: 'Strateji ve liderlik', items: ['AI stratejisi ve kullanım senaryosu önceliklendirme', 'Kurumsal yapay zekâ dönüşümü', 'AI ürün yönetimi', 'Uluslararası e-ticaret'] },
      { title: 'Geliştirme', items: ['Canlıya alınmış LLM uygulamaları', 'MCP ile agentic AI', 'Prompt ve bağlam mühendisliği', 'AI iş akışı otomasyonu', 'Üretken görsel AI ve Virtual Try-On'] },
      { title: 'Değerlendirme ve yönetişim', items: ['Çoklu model değerlendirme', 'İş başına AI maliyet takibi', 'Fayda iddiasından önce ölçüm'] },
    ],
    toolsLabel: 'Araçlar',
    tools: 'Claude · GPT · Nano Banana · Seedream · Eachlabs · Azure AI Foundry · Figma MCP · Node.js · n8n · Make.com',
    experienceTitle: 'Deneyim',
    journey:
      "Kariyerime kurumsal sistemler ve entegrasyonlarla başladım; ardından Sidney'de kendi e-ticaret girişimimi kurdum. LC Waikiki'de 10'dan fazla ülkede pazaryeri entegrasyonlarına ve Kazakistan'daki ilk mobil uygulamanın lansmanına liderlik ettim. Bugün bu iş ve teknoloji birikimini, gerçek iş süreçlerinde çalışan yapay zekâ çözümlerine dönüştürüyorum.",
    experience: [
      { when: '2025 – bugün', role: 'Yapay Zekâ ve E-Ticaret Müşteri Deneyimi Strateji Yöneticisi', org: 'LC Waikiki · İstanbul' },
      { when: '2021 – 2026', role: 'Uluslararası E-Ticaret Ürün Yöneticisi', org: "LC Waikiki · 10'dan fazla ülkede pazaryeri entegrasyonları; 2025'ten itibaren AI rolüyle paralel" },
      { when: '2020 – 2021', role: 'Uluslararası E-Ticaret İş Analizi Uzmanı', org: 'LC Waikiki' },
      { when: '2007 – 2020', role: 'Önceki deneyimler', org: 'Kurucu Ortak, Moodeca (sınır ötesi e-ticaret) · Yazılım Analizi Uzmanı, Red Bull Türkiye · Yazılım Destek Uzmanı, Vodafone Türkiye · BT Güvenlik Uzmanı, Logsign · BT Destek Uzmanı, IBM Türkiye' },
    ],
    educationTitle: 'Eğitim',
    education: [
      'Bilgisayar Mühendisliği, Lisans · Newport University, İstanbul',
      'İşletme Yönetimi, Lisans · Anadolu Üniversitesi',
      'Bilgi Teknolojileri Diploması · Strathfield College, Sidney',
      'Bilgi Yönetimi, Ön Lisans · Sakarya Üniversitesi',
    ],
    recognitionTitle: 'Ödül ve eğitimler',
    recognition: [
      { label: 'Ödül · 2026', title: 'LC Waikiki kurum içi ödülü', text: 'AI Virtual Try-On ve Stüdyo Dönüşümü projesi için.' },
      { label: 'Eğitim · 2026', title: "E-ticarette yapay zekâ", text: "Doğuş Üniversitesi, Sektör Kampüste programı: Virtual Try-On ve yapay zekâ destekli müşteri deneyimi." },
    ],
    contactTitle: 'Yapay zekâ dönüşümünüz için tanışalım.',
    cvEn: 'CV · English (PDF)',
    cvTr: 'CV · Türkçe (PDF)',
    allProjects: 'Tüm projeler',
    caseStudy: 'Proje',
    specRole: 'Rol',
    specStatus: 'Durum',
    specStack: 'Teknolojiler',
    specYear: 'Yıl',
    specAward: 'Ödül',
    specOutcome: 'Sonuç',
    next: 'Sonraki proje',
    footer: 'Astro ile geliştirildi',
    ariaMain: 'Ana menü',
    illustration: 'Açıklayıcı çizim: yaklaşımı anlatır, ekran görüntüsü ya da gerçek çıktı değildir',
    ariaToc: 'Bu sayfada',
    ariaGallery: 'Galeri',
  },
} as const;

export const cvFiles = { en: '/cv/Ersan_Uysal_CV_EN.pdf', tr: '/cv/Ersan_Uysal_CV_TR.pdf' };
