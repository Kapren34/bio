import { Zap, Palette, BarChart3, RefreshCw } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { AppTranslations } from '../i18n';

const featureIcons = [
  {
    icon: Zap,
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Palette,
    gradient: 'from-cyan-500 to-teal-500',
  },
  {
    icon: BarChart3,
    gradient: 'from-teal-500 to-emerald-500',
  },
  {
    icon: RefreshCw,
    gradient: 'from-emerald-500 to-blue-500',
  },
];

type FeaturesProps = {
  t: AppTranslations['features'];
};

export function Features({ t }: FeaturesProps) {
  const [ref, isVisible] = useScrollAnimation();

  return (
    <section ref={ref} className="relative py-20 md:py-32 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div
          className={`text-center mb-12 md:mb-16 transition-all duration-1000 transform ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            {t.titleStart} <span className="bg-gradient-to-r from-blue-400 to-cyan-400 text-transparent bg-clip-text">{t.titleHighlight}</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-400">{t.subtitle}</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {featureIcons.map((feature, index) => (
            <div
              key={index}
              className={`group relative transition-all duration-1000 transform ${
                isVisible
                  ? 'translate-y-0 opacity-100'
                  : 'translate-y-10 opacity-0'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="absolute inset-0 bg-gradient-to-r opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl"
                   style={{ background: `linear-gradient(to right, var(--tw-gradient-stops))` }} />

              <div className="relative h-full p-6 sm:p-8 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 transition-all duration-300 group-hover:scale-105 group-hover:bg-white/10 group-hover:border-white/20">
                <div className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-5 sm:mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
                </div>

                <h3 className="text-lg sm:text-xl font-bold mb-2">{t.items[index].title}</h3>
                <p className="text-sm sm:text-base text-gray-400">{t.items[index].description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
