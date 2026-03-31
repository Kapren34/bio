import { Users, MousePointerClick, Star } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const stats = [
  {
    icon: Users,
    value: '10.000+',
    label: 'Aktif kullanıcı',
  },
  {
    icon: MousePointerClick,
    value: '1.000.000+',
    label: 'Toplam tıklama',
  },
  {
    icon: Star,
    value: '4.9',
    label: 'Ortalama puan',
  },
];

export function SocialProof() {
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
            Binlerce kullanıcı{' '}
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 text-transparent bg-clip-text">
              BİOZİ
            </span>
            'yi tercih ediyor
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`transition-all duration-1000 transform ${
                isVisible
                  ? 'translate-y-0 opacity-100'
                  : 'translate-y-10 opacity-0'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-3xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-300" />

                <div className="relative p-8 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 text-center transition-all duration-300 group-hover:scale-105 group-hover:bg-white/10">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                    <stat.icon className="w-8 h-8 text-white" />
                  </div>

                  <div className="text-4xl font-bold mb-2 bg-gradient-to-r from-blue-400 to-cyan-400 text-transparent bg-clip-text">
                    {stat.value}
                  </div>

                  <div className="text-gray-400">{stat.label}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
