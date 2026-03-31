import { useEffect, useState } from 'react';
import { Smartphone, Download, Instagram, Twitter, Youtube, Globe } from 'lucide-react';

export function Hero() {
  const [isVisible, setIsVisible] = useState(false);
  const heroLinks = ['Instagram', 'Twitter', 'YouTube', 'Website'];
  const heroIcons = [Instagram, Twitter, Youtube, Globe];

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative py-28 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-transparent to-cyan-600/20 animate-gradient" />

      <div className="relative z-10 max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <div
          className={`transition-all duration-1000 transform ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <div className="group inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-gradient-to-r from-white/10 to-white/5 backdrop-blur-xl border border-cyan-400/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] mb-6 transition-all duration-300 hover:border-cyan-300/50 hover:bg-white/10">
            <span className="flex items-center justify-center w-5 h-5 rounded-md bg-cyan-400/10 border border-cyan-400/30">
              <Smartphone className="w-3.5 h-3.5 text-cyan-300" />
            </span>
            <span className="text-sm font-semibold tracking-tight bg-gradient-to-r from-cyan-200 via-white to-blue-200 text-transparent bg-clip-text">
              BİOZİ Bio Link'in yeni hali
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
            Bio link sayfanı{' '}
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 text-transparent bg-clip-text">
              2 dakikada
            </span>{' '}
            oluştur
          </h1>

          <p className="text-xl text-gray-400 mb-8 leading-relaxed">
            Linklerini ekle, temanı seç, analizlerini gör, anında güncelle.
          </p>

          <div className="flex flex-col sm:flex-row gap-3">
            <button className="group relative px-6 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 text-sm font-semibold overflow-hidden transition-all duration-300 hover:scale-105">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative flex items-center gap-2">
                <Download className="w-4 h-4" />
                Google Play'den indir
              </div>
            </button>

            <button className="group relative px-6 py-3 rounded-xl bg-white/5 backdrop-blur-xl border border-white/10 text-sm font-semibold overflow-hidden transition-all duration-300 hover:scale-105 hover:bg-white/10">
              <div className="relative flex items-center gap-2">
                <Download className="w-4 h-4" />
                App Store'dan indir
              </div>
            </button>
          </div>
        </div>

        <div
          className={`relative transition-all duration-1000 delay-300 transform ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          } w-full`}
        >
          <div className="relative mx-auto" style={{ width: '320px' }}>
            <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-[3rem] p-4">
              <div className="h-[640px] animate-phone-bg bg-gradient-to-br from-blue-600 to-cyan-600 bg-[length:200%_200%] rounded-[2.5rem] p-8 flex flex-col items-center justify-center transition-all duration-1000">
                <div className="w-24 h-24 rounded-full bg-white/20 backdrop-blur-xl mb-4 flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full bg-white" />
                </div>

                <h3 className="text-white font-bold text-xl mb-1">@kullaniciadi</h3>
                <p className="text-white/80 text-sm mb-6">Bio metnin buraya</p>

                <div className="w-full space-y-3">
                  {heroLinks.map((link, index) => {
                    const Icon = heroIcons[index];
                    return (
                      <div
                        key={link}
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
    </section>
  );
}
