import { Zap, Palette, BarChart3, RefreshCw } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const features = [
  {
    icon: Zap,
    title: 'Hızlı Kurulum',
    description: '2 dakikada hazır',
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Palette,
    title: 'Tema Seçimi',
    description: 'Farklı tasarımlar seç',
    gradient: 'from-cyan-500 to-teal-500',
  },
  {
    icon: BarChart3,
    title: 'İstatistikler',
    description: 'Tıklamalarını takip et',
    gradient: 'from-teal-500 to-emerald-500',
  },
  {
    icon: RefreshCw,
    title: 'Anlık Güncelleme',
    description: 'Değiştir ve hemen yayında',
    gradient: 'from-emerald-500 to-blue-500',
  },
];

export function Features() {
  const [ref, isVisible] = useScrollAnimation();

  return (
    <section ref={ref} className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div
          className={`text-center mb-16 transition-all duration-1000 transform ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Her şey <span className="bg-gradient-to-r from-blue-400 to-cyan-400 text-transparent bg-clip-text">dahil</span>
          </h2>
          <p className="text-xl text-gray-400">İhtiyacın olan her özellik, tek uygulamada</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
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

              <div className="relative h-full p-8 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 transition-all duration-300 group-hover:scale-105 group-hover:bg-white/10 group-hover:border-white/20">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="w-8 h-8 text-white" />
                </div>

                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
