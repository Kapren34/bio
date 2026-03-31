import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { PhonePreview } from './components/PhonePreview';
import { HowItWorks } from './components/HowItWorks';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { AnimatedBackground } from './components/AnimatedBackground';

function App() {
  return (
    <div className="relative min-h-screen bg-[#0a0a0f] text-white overflow-hidden">
      <AnimatedBackground />
      <Hero />
      <Features />
      <PhonePreview />
      <HowItWorks />
      <FinalCTA />
      <Footer />
    </div>
  );
}

export default App;
