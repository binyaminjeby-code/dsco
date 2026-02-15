import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';

const Hero = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);

    const handleScroll = () => {
      if (!bgRef.current) return;
      const scrollY = window.scrollY;
      const heroHeight = heroRef.current?.offsetHeight || 0;
      const progress = Math.min(scrollY / heroHeight, 1);

      // Parallax effect on background
      bgRef.current.style.transform = `scale(${1.1 - progress * 0.1}) translateY(${-progress * 80}px)`;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToAbout = () => {
    const aboutSection = document.querySelector('#about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden"
    >
      {/* Background Image with Parallax */}
      <div
        ref={bgRef}
        className="absolute inset-0 w-full h-full gpu-accelerate"
        style={{ transform: 'scale(1.1)' }}
      >
        <img
          src="/hero-bg.jpg"
          alt="Modern architecture"
          className="w-full h-full object-cover"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-white/50 via-transparent to-white/30" />
      </div>

      {/* Noise Texture Overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Floating Geometric Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-1/4 right-1/4 w-32 h-32 border border-black/10 floating"
          style={{ animationDelay: '0s' }}
        />
        <div
          className="absolute bottom-1/3 right-1/3 w-20 h-20 border border-black/10 rotate-45 floating"
          style={{ animationDelay: '1s' }}
        />
        <div
          className="absolute top-1/3 right-1/5 w-16 h-16 bg-black/5 floating"
          style={{ animationDelay: '2s' }}
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 section-container w-full">
        <div className="max-w-4xl">
          {/* Headline with staggered animation */}
          <div className="overflow-hidden mb-2">
            <h1
              className={`text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold font-['Montserrat'] tracking-tight leading-none transition-all duration-800 ${
                loaded
                  ? 'translate-y-0 opacity-100'
                  : 'translate-y-full opacity-0'
              }`}
              style={{
                transitionTimingFunction: 'var(--ease-expo-out)',
                transitionDelay: '400ms',
              }}
            >
              DEVELOPMENT
            </h1>
          </div>
          <div className="overflow-hidden mb-2">
            <h1
              className={`text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold font-['Montserrat'] tracking-tight leading-none transition-all duration-800 ${
                loaded
                  ? 'translate-y-0 opacity-100'
                  : 'translate-y-full opacity-0'
              }`}
              style={{
                transitionTimingFunction: 'var(--ease-expo-out)',
                transitionDelay: '520ms',
              }}
            >
              SERVICES
            </h1>
          </div>
          <div className="overflow-hidden mb-8">
            <h1
              className={`text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold font-['Montserrat'] tracking-tight leading-none transition-all duration-800 ${
                loaded
                  ? 'translate-y-0 opacity-100'
                  : 'translate-y-full opacity-0'
              }`}
              style={{
                transitionTimingFunction: 'var(--ease-expo-out)',
                transitionDelay: '640ms',
              }}
            >
              COMPANY
            </h1>
          </div>

          {/* Subheadline */}
          <p
            className={`text-lg sm:text-xl md:text-2xl text-gray-700 max-w-2xl mb-10 font-light leading-relaxed transition-all duration-600 ${
              loaded
                ? 'translate-y-0 opacity-100'
                : 'translate-y-10 opacity-0'
            }`}
            style={{
              transitionTimingFunction: 'var(--ease-expo-out)',
              transitionDelay: '800ms',
            }}
          >
            Transforming Businesses Through Innovative Technology Solutions
          </p>

          {/* CTA Buttons */}
          <div
            className={`flex flex-wrap gap-4 transition-all duration-500 ${
              loaded
                ? 'translate-y-0 opacity-100 scale-100'
                : 'translate-y-10 opacity-0 scale-90'
            }`}
            style={{
              transitionTimingFunction: 'var(--ease-spring)',
              transitionDelay: '1000ms',
            }}
          >
            <a
              href="#services"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="btn-primary group flex items-center gap-3"
            >
              Explore Our Services
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="btn-secondary"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <button
        onClick={scrollToAbout}
        className={`absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-black/60 hover:text-black transition-all duration-300 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ transitionDelay: '1200ms' }}
        aria-label="Scroll to about section"
      >
        <span className="text-xs uppercase tracking-widest font-['Montserrat']">Scroll</span>
        <ChevronDown className="w-5 h-5 animate-bounce" />
      </button>

      {/* Side Text */}
      <div
        className={`absolute right-8 top-1/2 -translate-y-1/2 hidden xl:block transition-all duration-600 ${
          loaded ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
        }`}
        style={{
          transitionTimingFunction: 'var(--ease-expo-out)',
          transitionDelay: '1000ms',
        }}
      >
        <div className="flex flex-col items-center gap-4">
          <div className="w-px h-20 bg-black/20" />
          <span
            className="text-xs uppercase tracking-widest font-['Montserrat'] writing-mode-vertical"
            style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}
          >
            Since 2011
          </span>
          <div className="w-px h-20 bg-black/20" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
