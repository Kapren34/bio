import { UserPlus, Link, Palette, Share2 } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { AppTranslations } from '../i18n';

const stepIcons = [
  {
    icon: UserPlus,
  },
  {
    icon: Link,
  },
  {
    icon: Palette,
  },
  {
    icon: Share2,
  },
];

type HowItWorksProps = {
  t: AppTranslations['howItWorks'];
};

export function HowItWorks({ t }: HowItWorksProps) {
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

        <div className="relative">
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-cyan-500 to-teal-500 opacity-20 -translate-y-1/2" />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 relative">
            {stepIcons.map((step, index) => (
              <div
                key={index}
                className={`relative transition-all duration-1000 transform ${
                  isVisible
                    ? 'translate-y-0 opacity-100'
                    : 'translate-y-10 opacity-0'
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className="text-center">
                  <div className="relative inline-block mb-5 sm:mb-6">
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-3xl blur-xl opacity-50" />
                    <div className="relative w-16 h-16 sm:w-20 sm:h-20 mx-auto rounded-3xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                      <step.icon className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center text-gray-900 font-bold text-sm">
                      {index + 1}
                    </div>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold mb-2">{t.steps[index].title}</h3>
                  <p className="text-sm sm:text-base text-gray-400">{t.steps[index].description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
