import { Download, ArrowRight } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

export function FinalCTA() {
  const [ref, isVisible] = useScrollAnimation();

  return (
    <section ref={ref} className="relative py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <div
          className={`relative transition-all duration-1000 transform ${
            isVisible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
          }`}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-cyan-600 to-teal-600 rounded-[3rem] blur-3xl opacity-30" />

          <div className="relative p-12 md:p-16 rounded-[3rem] bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/10 text-center overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-blue-500 to-transparent rounded-full blur-3xl opacity-20" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-cyan-500 to-transparent rounded-full blur-3xl opacity-20" />

            <div className="relative">
              <h2 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                Şimdi başla,{' '}
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 text-transparent bg-clip-text">
                  tüm linklerini
                </span>
                <br />
                tek sayfada topla
              </h2>

              <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
                Profesyonel bio link sayfanı dakikalar içinde oluştur.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="group relative px-10 py-5 rounded-2xl bg-gradient-to-r from-blue-500 to-cyan-500 font-bold text-lg overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(59,130,246,0.6)]">
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="relative flex items-center gap-3">
                    <Download className="w-6 h-6" />
                    Google Play'den indir
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                  </div>
                </button>

                <button className="group relative px-10 py-5 rounded-2xl bg-white/5 backdrop-blur-xl border-2 border-white/20 font-bold text-lg overflow-hidden transition-all duration-300 hover:scale-105 hover:bg-white/10">
                  <div className="relative flex items-center gap-3">
                    <Download className="w-6 h-6" />
                    App Store'dan indir
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                  </div>
                </button>
              </div>

              <div className="mt-8 text-sm text-gray-400">
                Ücretsiz başla
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
