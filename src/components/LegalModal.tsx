import { X } from 'lucide-react';
import { AppTranslations } from '../i18n';

type LegalType = 'privacy' | 'terms';

type LegalModalProps = {
  type: LegalType;
  t: AppTranslations['legal'];
  onClose: () => void;
};

export function LegalModal({ type, t, onClose }: LegalModalProps) {
  const content = type === 'privacy' ? t.privacy : t.terms;

  return (
    <div className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm p-4 sm:p-6 flex items-center justify-center">
      <div className="w-full max-w-3xl max-h-[85vh] overflow-y-auto rounded-2xl border border-white/15 bg-[#0f1220] p-5 sm:p-8 shadow-2xl">
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <h3 className="text-2xl sm:text-3xl font-bold text-white">{content.title}</h3>
            <p className="text-sm text-gray-400 mt-2">
              {t.lastUpdated}: {content.date}
            </p>
          </div>
          <button
            onClick={onClose}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-sm text-white hover:bg-white/15 transition-colors"
          >
            <X className="w-4 h-4" />
            {t.close}
          </button>
        </div>

        <div className="space-y-5">
          {content.sections.map((section) => (
            <section key={section.heading} className="rounded-xl bg-white/5 border border-white/10 p-4 sm:p-5">
              <h4 className="text-base sm:text-lg font-semibold text-cyan-300 mb-2">{section.heading}</h4>
              <p className="text-sm sm:text-base text-gray-300 leading-relaxed">{section.body}</p>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
