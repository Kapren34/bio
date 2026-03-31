import { useState } from 'react';
import { Languages } from 'lucide-react';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { PhonePreview } from './components/PhonePreview';
import { HowItWorks } from './components/HowItWorks';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { LegalModal } from './components/LegalModal';
import { AnimatedBackground } from './components/AnimatedBackground';
import { Language, translations } from './i18n';

function App() {
  const [language, setLanguage] = useState<Language>('tr');
  const [activeLegal, setActiveLegal] = useState<'privacy' | 'terms' | null>(null);
  const t = translations[language];

  return (
    <div className="relative min-h-screen bg-[#0a0a0f] text-white overflow-hidden">
      <AnimatedBackground />
      <div className="fixed top-4 right-4 z-50">
        <button
          onClick={() => setLanguage((prev) => (prev === 'tr' ? 'en' : 'tr'))}
          className="inline-flex items-center gap-2 px-3 py-2 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 text-xs sm:text-sm font-semibold hover:bg-white/15 transition-colors"
        >
          <Languages className="w-4 h-4" />
          {t.languageLabel}: {t.switchLanguage}
        </button>
      </div>
      <Hero t={t.hero} />
      <Features t={t.features} />
      <PhonePreview t={t.phonePreview} />
      <HowItWorks t={t.howItWorks} />
      <FinalCTA t={t.finalCta} />
      <Footer
        t={t.footer}
        onOpenPrivacy={() => setActiveLegal('privacy')}
        onOpenTerms={() => setActiveLegal('terms')}
      />
      {activeLegal && (
        <LegalModal
          type={activeLegal}
          t={t.legal}
          onClose={() => setActiveLegal(null)}
        />
      )}
    </div>
  );
}

export default App;
