import { useEffect, useRef, useState } from 'react';
import Navigation from './sections/Navigation';
import Hero from './sections/Hero';
import Introduction from './sections/Introduction';
import Services from './sections/Services';
import VisionMission from './sections/VisionMission';
import Clients from './sections/Clients';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

function App() {
  const [scrolled, setScrolled] = useState(false);
  const mainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div ref={mainRef} className="min-h-screen bg-white text-black overflow-x-hidden">
      <Navigation scrolled={scrolled} />
      <main>
        <Hero />
        <Introduction />
        <Services />
        <VisionMission />
        <Clients />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
