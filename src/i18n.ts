export type Language = 'tr' | 'en';

export const translations = {
  tr: {
    languageLabel: 'Dil',
    switchLanguage: 'EN',
    hero: {
      badge: "BİOZİ Bio Link'in yeni hali",
      titleStart: 'Bio link sayfanı',
      titleHighlight: '2 dakikada',
      titleEnd: 'oluştur',
      subtitle: 'Linklerini ekle, temanı seç, analizlerini gör, anında güncelle.',
      googlePlay: "Google Play'den indir",
      appStore: "App Store'dan indir",
      phoneUsername: '@kullaniciadi',
      phoneBio: 'Bio metnin buraya',
      phoneLinks: ['Instagram', 'Twitter', 'YouTube', 'Website'],
    },
    features: {
      titleStart: 'Her şey',
      titleHighlight: 'dahil',
      subtitle: 'İhtiyacın olan her özellik, tek uygulamada',
      items: [
        { title: 'Hızlı Kurulum', description: '2 dakikada hazır' },
        { title: 'Tema Seçimi', description: 'Farklı tasarımlar seç' },
        { title: 'İstatistikler', description: 'Tıklamalarını takip et' },
        { title: 'Anlık Güncelleme', description: 'Değiştir ve hemen yayında' },
      ],
    },
    phonePreview: {
      titleStart: 'Temalar arasında',
      titleHighlight: 'anında geçiş',
      subtitle: 'Onlarca hazır tema arasından seç, kendi tarzını yarat. Her değişiklik anında yayında.',
      phoneUsername: '@kullaniciadi',
      phoneBio: 'Bio metnin buraya',
      themes: [
        { name: 'Ocean', links: ['Instagram', 'Twitter', 'YouTube', 'Website'] },
        { name: 'Sunset', links: ['Portfolio', 'Blog', 'Contact', 'Shop'] },
        { name: 'Forest', links: ['LinkedIn', 'GitHub', 'Medium', 'Email'] },
      ],
    },
    howItWorks: {
      titleStart: 'Nasıl',
      titleHighlight: 'çalışır?',
      subtitle: "4 basit adımda bio link'in hazır",
      steps: [
        { title: 'Hesap oluştur', description: 'Ücretsiz hesabını aç' },
        { title: 'Linklerini ekle', description: 'Tüm linklerini tek yerde topla' },
        { title: 'Temanı seç', description: 'Kendi stilini yarat' },
        { title: 'Paylaş', description: 'Hemen kullanmaya başla' },
      ],
    },
    finalCta: {
      titleStart: 'Şimdi başla,',
      titleHighlight: 'tüm linklerini',
      titleEnd: 'tek sayfada topla',
      subtitle: 'Profesyonel bio link sayfanı dakikalar içinde oluştur.',
      googlePlay: "Google Play'den indir",
      appStore: "App Store'dan indir",
      freeStart: 'Ücretsiz başla',
    },
    footer: {
      copyright: '© 2024 BİOZİ. Tüm hakları saklıdır.',
      privacy: 'Gizlilik Politikası',
      terms: 'Kullanım Şartları',
      contact: 'İletişim',
    },
    legal: {
      close: 'Kapat',
      lastUpdated: 'Son güncelleme',
      privacy: {
        title: 'Gizlilik Politikası',
        date: '31 Mart 2026',
        sections: [
          {
            heading: '1. Toplanan Veriler',
            body: "BİOZİ, hesap oluşturma ve hizmeti sunma amacıyla ad, e-posta adresi, profil bağlantıları ve kullanım istatistikleri gibi verileri toplar.",
          },
          {
            heading: '2. Verilerin Kullanımı',
            body: 'Toplanan veriler; hesabını yönetmek, uygulama deneyimini iyileştirmek, teknik sorunları çözmek ve güvenliği sağlamak için kullanılır.',
          },
          {
            heading: '3. Verilerin Saklanması ve Güvenlik',
            body: 'Verilerin güvenliği için güncel teknik ve idari önlemler uygulanır. Veriler yalnızca gerekli süre boyunca saklanır.',
          },
          {
            heading: '4. Üçüncü Taraf Hizmetler',
            body: 'Analiz ve altyapı hizmetlerinde güvenilir üçüncü taraf servisler kullanılabilir. Bu sağlayıcılarla yalnızca hizmet için gerekli veriler paylaşılır.',
          },
          {
            heading: '5. Hakların',
            body: "Hesap bilgilerine erişme, düzeltme, silme ve veri işleme itirazı gibi haklarını destek ekibimiz üzerinden kullanabilirsin.",
          },
        ],
      },
      terms: {
        title: 'Kullanım Şartları',
        date: '31 Mart 2026',
        sections: [
          {
            heading: '1. Hizmetin Kapsamı',
            body: "BİOZİ, kullanıcıların tek bir bio link sayfasında bağlantılarını yönetmesini ve paylaşmasını sağlayan bir hizmettir.",
          },
          {
            heading: '2. Kullanıcı Sorumluluğu',
            body: 'Hesap bilgilerin ve paylaştığın içerikten sen sorumlusun. Yasalara aykırı, yanıltıcı veya hak ihlali içeren içerikler yasaktır.',
          },
          {
            heading: '3. Yasaklı Kullanım',
            body: 'Spam, kötü amaçlı yazılım yayma, sahtecilik, telif hakkı ihlali ve sistemi kötüye kullanma faaliyetleri kabul edilmez.',
          },
          {
            heading: '4. Hizmette Değişiklik',
            body: 'BİOZİ, hizmet özelliklerini geliştirme veya güncelleme hakkını saklı tutar. Önemli değişiklikler kullanıcıya duyurulur.',
          },
          {
            heading: '5. Hesap Askıya Alma',
            body: 'Şartlara aykırı kullanım tespit edildiğinde, kullanıcı güvenliği için hesap geçici veya kalıcı olarak askıya alınabilir.',
          },
        ],
      },
    },
  },
  en: {
    languageLabel: 'Language',
    switchLanguage: 'TR',
    hero: {
      badge: 'BİOZİ Reimagined Bio Link',
      titleStart: 'Create your bio link page',
      titleHighlight: 'in 2 minutes',
      titleEnd: '',
      subtitle: 'Add your links, choose your theme, view analytics, and update instantly.',
      googlePlay: 'Download on Google Play',
      appStore: 'Download on App Store',
      phoneUsername: '@username',
      phoneBio: 'Your bio goes here',
      phoneLinks: ['Instagram', 'Twitter', 'YouTube', 'Website'],
    },
    features: {
      titleStart: 'Everything',
      titleHighlight: 'included',
      subtitle: 'All the features you need in one app',
      items: [
        { title: 'Fast Setup', description: 'Ready in 2 minutes' },
        { title: 'Theme Selection', description: 'Choose from stylish designs' },
        { title: 'Analytics', description: 'Track your clicks' },
        { title: 'Instant Updates', description: 'Edit and publish right away' },
      ],
    },
    phonePreview: {
      titleStart: 'Switch between themes',
      titleHighlight: 'instantly',
      subtitle: 'Choose from ready-made themes and create your own style. Every change is live instantly.',
      phoneUsername: '@username',
      phoneBio: 'Your bio goes here',
      themes: [
        { name: 'Ocean', links: ['Instagram', 'Twitter', 'YouTube', 'Website'] },
        { name: 'Sunset', links: ['Portfolio', 'Blog', 'Contact', 'Shop'] },
        { name: 'Forest', links: ['LinkedIn', 'GitHub', 'Medium', 'Email'] },
      ],
    },
    howItWorks: {
      titleStart: 'How it',
      titleHighlight: 'works?',
      subtitle: 'Your bio link is ready in 4 simple steps',
      steps: [
        { title: 'Create account', description: 'Open your free account' },
        { title: 'Add your links', description: 'Collect all links in one place' },
        { title: 'Choose your theme', description: 'Build your own style' },
        { title: 'Share', description: 'Start using it right away' },
      ],
    },
    finalCta: {
      titleStart: 'Start now,',
      titleHighlight: 'gather all your links',
      titleEnd: 'on one page',
      subtitle: 'Create your professional bio link page in minutes.',
      googlePlay: 'Download on Google Play',
      appStore: 'Download on App Store',
      freeStart: 'Start for free',
    },
    footer: {
      copyright: '© 2024 BİOZİ. All rights reserved.',
      privacy: 'Privacy Policy',
      terms: 'Terms of Use',
      contact: 'Contact',
    },
    legal: {
      close: 'Close',
      lastUpdated: 'Last updated',
      privacy: {
        title: 'Privacy Policy',
        date: 'March 31, 2026',
        sections: [
          {
            heading: '1. Data We Collect',
            body: 'BİOZİ collects data such as name, email address, profile links, and usage analytics to provide and improve the service.',
          },
          {
            heading: '2. How We Use Data',
            body: 'Collected data is used to manage your account, improve product experience, resolve technical issues, and ensure security.',
          },
          {
            heading: '3. Data Retention and Security',
            body: 'We apply current technical and administrative safeguards to protect your data and retain it only as long as necessary.',
          },
          {
            heading: '4. Third-Party Services',
            body: 'Trusted third-party providers may be used for infrastructure and analytics. Only required data is shared for service delivery.',
          },
          {
            heading: '5. Your Rights',
            body: 'You can request access, correction, deletion, or objection to data processing by contacting our support team.',
          },
        ],
      },
      terms: {
        title: 'Terms of Use',
        date: 'March 31, 2026',
        sections: [
          {
            heading: '1. Service Scope',
            body: 'BİOZİ provides a platform for users to collect and manage links on a single bio link page.',
          },
          {
            heading: '2. User Responsibility',
            body: 'You are responsible for your account and content. Illegal, misleading, or rights-infringing content is prohibited.',
          },
          {
            heading: '3. Prohibited Use',
            body: 'Spam, malware distribution, impersonation, copyright infringement, and system abuse are not allowed.',
          },
          {
            heading: '4. Service Changes',
            body: 'BİOZİ may improve or update service features over time. Important changes will be communicated to users.',
          },
          {
            heading: '5. Account Suspension',
            body: 'Accounts that violate these terms may be temporarily or permanently suspended to protect the platform and users.',
          },
        ],
      },
    },
  },
} as const;

export type AppTranslations = (typeof translations)[Language];
