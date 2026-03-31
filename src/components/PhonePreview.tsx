import { useEffect, useState } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Instagram, Twitter, Youtube, Globe } from 'lucide-react';
import { AppTranslations } from '../i18n';

const themeStyles = [
  {
    bg: 'from-blue-600 to-cyan-600',
  },
  {
    bg: 'from-orange-500 to-pink-500',
  },
  {
    bg: 'from-emerald-600 to-teal-600',
  },
];

const socialIcons = [Instagram, Twitter, Youtube, Globe] as const;

type PhonePreviewProps = {
  t: AppTranslations['phonePreview'];
};

export function PhonePreview({ t }: PhonePreviewProps) {
  const [ref, isVisible] = useScrollAnimation();
  const [currentTheme, setCurrentTheme] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTheme((prev) => (prev + 1) % themeStyles.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const theme = themeStyles[currentTheme];
  const themeContent = t.themes[currentTheme];

  return (
    <section ref={ref} className="relative py-20 md:py-32 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-10 md:gap-12 items-center">
          <div
            className={`transition-all duration-1000 transform ${
              isVisible ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'
            }`}
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-5 md:mb-6">
              {t.titleStart}{' '}
              <span className="bg-gradient-to-r from-blue-400 to-cyan-400 text-transparent bg-clip-text">
                {t.titleHighlight}
              </span>
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-400 mb-7 md:mb-8">
              {t.subtitle}
            </p>

            <div className="flex gap-3 sm:gap-4 flex-wrap">
              {t.themes.map((themeOption, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTheme(index)}
                  className={`px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl text-sm sm:text-base font-semibold transition-all duration-300 ${
                    currentTheme === index
                      ? 'bg-gradient-to-r ' + themeStyles[index].bg + ' scale-105 shadow-lg'
                      : 'bg-white/5 backdrop-blur-xl border border-white/10 hover:bg-white/10'
                  }`}
                >
                  {themeOption.name}
                </button>
              ))}
            </div>
          </div>

          <div
            className={`relative transition-all duration-1000 transform ${
              isVisible ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'
            }`}
          >
            <div className="relative mx-auto w-full max-w-[270px] sm:max-w-[300px]">
              <div className={`absolute inset-0 bg-gradient-to-r ${theme.bg} rounded-[3rem] blur-3xl opacity-40 transition-all duration-1000`} />

              <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-[3rem] p-3 sm:p-4 shadow-2xl">
                <div className={`h-[520px] sm:h-[600px] bg-gradient-to-br ${theme.bg} rounded-[2.5rem] p-6 sm:p-8 flex flex-col items-center justify-center transition-all duration-1000`}>
                  <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-white/20 backdrop-blur-xl mb-4 flex items-center justify-center">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white" />
                  </div>

                  <h3 className="text-white font-bold text-lg sm:text-xl mb-1">{t.phoneUsername}</h3>
                  <p className="text-white/80 text-xs sm:text-sm mb-5 sm:mb-6">{t.phoneBio}</p>

                  <div className="w-full space-y-3">
                    {themeContent.links.map((link, index) => {
                      const Icon = socialIcons[index];
                      return (
                        <div
                          key={index}
                          className="w-full bg-white/20 backdrop-blur-xl rounded-xl p-3 sm:p-4 hover:bg-white/30 transition-all duration-300 cursor-pointer flex items-center gap-2.5 sm:gap-3"
                          style={{
                            animation: `slideIn 0.5s ease-out ${index * 0.1}s both`,
                          }}
                        >
                          <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                          <span className="text-white text-sm sm:text-base font-medium">{link}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
