import { useEffect, useState } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Instagram, Twitter, Youtube, Globe } from 'lucide-react';

const themes = [
  {
    name: 'Ocean',
    bg: 'from-blue-600 to-cyan-600',
    links: ['Instagram', 'Twitter', 'YouTube', 'Website'],
  },
  {
    name: 'Sunset',
    bg: 'from-orange-500 to-pink-500',
    links: ['Portfolio', 'Blog', 'Contact', 'Shop'],
  },
  {
    name: 'Forest',
    bg: 'from-emerald-600 to-teal-600',
    links: ['LinkedIn', 'GitHub', 'Medium', 'Email'],
  },
];

const socialIcons = [Instagram, Twitter, Youtube, Globe];

export function PhonePreview() {
  const [ref, isVisible] = useScrollAnimation();
  const [currentTheme, setCurrentTheme] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTheme((prev) => (prev + 1) % themes.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const theme = themes[currentTheme];

  return (
    <section ref={ref} className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div
            className={`transition-all duration-1000 transform ${
              isVisible ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'
            }`}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Temalar arasında{' '}
              <span className="bg-gradient-to-r from-blue-400 to-cyan-400 text-transparent bg-clip-text">
                anında geçiş
              </span>
            </h2>
            <p className="text-xl text-gray-400 mb-8">
              Onlarca hazır tema arasından seç, kendi tarzını yarat. Her değişiklik anında yayında.
            </p>

            <div className="flex gap-4 flex-wrap">
              {themes.map((t, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTheme(index)}
                  className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                    currentTheme === index
                      ? 'bg-gradient-to-r ' + t.bg + ' scale-105 shadow-lg'
                      : 'bg-white/5 backdrop-blur-xl border border-white/10 hover:bg-white/10'
                  }`}
                >
                  {t.name}
                </button>
              ))}
            </div>
          </div>

          <div
            className={`relative transition-all duration-1000 transform ${
              isVisible ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'
            }`}
          >
            <div className="relative mx-auto" style={{ width: '300px' }}>
              <div className={`absolute inset-0 bg-gradient-to-r ${theme.bg} rounded-[3rem] blur-3xl opacity-40 transition-all duration-1000`} />

              <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-[3rem] p-4 shadow-2xl">
                <div className={`h-[600px] bg-gradient-to-br ${theme.bg} rounded-[2.5rem] p-8 flex flex-col items-center justify-center transition-all duration-1000`}>
                  <div className="w-24 h-24 rounded-full bg-white/20 backdrop-blur-xl mb-4 flex items-center justify-center">
                    <div className="w-20 h-20 rounded-full bg-white" />
                  </div>

                  <h3 className="text-white font-bold text-xl mb-1">@kullaniciadi</h3>
                  <p className="text-white/80 text-sm mb-6">Bio metnin buraya</p>

                  <div className="w-full space-y-3">
                    {theme.links.map((link, index) => {
                      const Icon = socialIcons[index];
                      return (
                        <div
                          key={index}
                          className="w-full bg-white/20 backdrop-blur-xl rounded-xl p-4 hover:bg-white/30 transition-all duration-300 cursor-pointer flex items-center gap-3"
                          style={{
                            animation: `slideIn 0.5s ease-out ${index * 0.1}s both`,
                          }}
                        >
                          <Icon className="w-5 h-5 text-white" />
                          <span className="text-white font-medium">{link}</span>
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
