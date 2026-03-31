import { AppTranslations } from '../i18n';

type FooterProps = {
  t: AppTranslations['footer'];
  onOpenPrivacy: () => void;
  onOpenTerms: () => void;
};

export function Footer({ t, onOpenPrivacy, onOpenTerms }: FooterProps) {
  return (
    <footer className="relative py-12 px-4 sm:px-6 border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        <div className="pt-2 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
          <p>{t.copyright}</p>

          <div className="flex gap-4 sm:gap-6 flex-wrap justify-center">
            <button type="button" onClick={onOpenPrivacy} className="hover:text-white transition-colors duration-300">
              {t.privacy}
            </button>
            <button type="button" onClick={onOpenTerms} className="hover:text-white transition-colors duration-300">
              {t.terms}
            </button>
            <a href="#" className="hover:text-white transition-colors duration-300">
              {t.contact}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
