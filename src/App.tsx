import { AcademySection } from './components/AcademySection';
import { CourtsSection } from './components/CourtsSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LocationSection } from './components/LocationSection';
import { ServicesBento } from './components/ServicesBento';

export function App() {
  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#1B3B2B] relative">
      <Header />

      <main>
        <HeroSection />
        <CourtsSection />
        <AcademySection />
        <ServicesBento />
        <LocationSection />
      </main>

      <Footer />
    </div>
  );
}

export default App;
