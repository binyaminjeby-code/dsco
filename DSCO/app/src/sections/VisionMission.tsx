import { useEffect, useRef, useState } from 'react';
import { Target, Eye } from 'lucide-react';

const VisionMission = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="vision"
      ref={sectionRef}
      className="relative min-h-screen overflow-hidden"
    >
      {/* Diagonal Divider SVG */}
      <div className="absolute inset-0 pointer-events-none z-10">
        <svg
          className="w-full h-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <line
            x1="55"
            y1="0"
            x2="45"
            y2="100"
            stroke="rgba(0,0,0,0.1)"
            strokeWidth="0.2"
            className={`transition-all duration-800 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
            style={{
              transitionTimingFunction: 'var(--ease-expo-out)',
              transitionDelay: '200ms',
            }}
          />
        </svg>
      </div>

      <div className="grid lg:grid-cols-2 min-h-screen">
        {/* Vision Side */}
        <div className="relative bg-black text-white overflow-hidden">
          {/* Background Image */}
          <div
            className={`absolute inset-0 transition-all duration-1000 ${
              isVisible ? 'scale-100 opacity-100' : 'scale-110 opacity-0'
            }`}
            style={{
              transitionTimingFunction: 'var(--ease-smooth)',
              transitionDelay: '200ms',
            }}
          >
            <img
              src="/vision-bg.jpg"
              alt="Vision background"
              className="w-full h-full object-cover opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/60 to-transparent" />
          </div>

          {/* Content */}
          <div className="relative z-10 h-full flex items-center">
            <div className="section-container py-24 lg:py-0 lg:pr-20">
              <div
                className={`max-w-lg transition-all duration-700 ${
                  isVisible
                    ? 'translate-x-0 opacity-100'
                    : '-translate-x-24 opacity-0'
                }`}
                style={{
                  transitionTimingFunction: 'var(--ease-expo-out)',
                  transitionDelay: '600ms',
                }}
              >
                {/* Icon */}
                <div className="mb-8">
                  <div className="w-16 h-16 bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/20">
                    <Eye className="w-8 h-8" />
                  </div>
                </div>

                {/* Title */}
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold font-['Montserrat'] mb-8">
                  Our Vision
                </h2>

                {/* Description */}
                <p className="text-lg md:text-xl leading-relaxed text-white/80 mb-8">
                  To exceed the expectations of every client by offering outstanding customer service,
                  increased flexibility, and greater value, thus optimizing system functionality and
                  improving operational efficiency.
                </p>

                {/* Highlight */}
                <div className="relative inline-block">
                  <span className="text-2xl md:text-3xl font-bold font-['Montserrat'] text-white">
                    Leading disruptor in consultancy services
                  </span>
                  <span
                    className={`absolute -bottom-2 left-0 h-1 bg-white transition-all duration-600 ${
                      isVisible ? 'w-full' : 'w-0'
                    }`}
                    style={{
                      transitionTimingFunction: 'var(--ease-expo-out)',
                      transitionDelay: '1200ms',
                    }}
                  />
                </div>

                {/* Additional Text */}
                <p className="mt-8 text-white/60 leading-relaxed">
                  We aim to emerge as the leading New Generation Consultancy services provider in our
                  chosen markets, delivering innovative and simple solutions that exceed expectations.
                </p>
              </div>
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="absolute bottom-10 left-10 w-20 h-20 border border-white/10 rotate-45" />
          <div className="absolute top-20 right-20 w-10 h-10 bg-white/5" />
        </div>

        {/* Mission Side */}
        <div className="relative bg-white overflow-hidden">
          {/* Background Image */}
          <div
            className={`absolute inset-0 transition-all duration-1000 ${
              isVisible ? 'scale-100 opacity-100' : 'scale-110 opacity-0'
            }`}
            style={{
              transitionTimingFunction: 'var(--ease-smooth)',
              transitionDelay: '400ms',
            }}
          >
            <img
              src="/mission-bg.jpg"
              alt="Mission background"
              className="w-full h-full object-cover opacity-20"
            />
            <div className="absolute inset-0 bg-gradient-to-tl from-white via-white/90 to-white/70" />
          </div>

          {/* Content */}
          <div className="relative z-10 h-full flex items-center">
            <div className="section-container py-24 lg:py-0 lg:pl-20">
              <div
                className={`max-w-lg transition-all duration-700 ${
                  isVisible
                    ? 'translate-x-0 opacity-100'
                    : 'translate-x-24 opacity-0'
                }`}
                style={{
                  transitionTimingFunction: 'var(--ease-expo-out)',
                  transitionDelay: '800ms',
                }}
              >
                {/* Icon */}
                <div className="mb-8">
                  <div className="w-16 h-16 bg-black flex items-center justify-center">
                    <Target className="w-8 h-8 text-white" />
                  </div>
                </div>

                {/* Title */}
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold font-['Montserrat'] mb-8 text-black">
                  Our Mission
                </h2>

                {/* Description */}
                <p className="text-lg md:text-xl leading-relaxed text-gray-700 mb-8">
                  The never-ending quest for excellence, integrity, and commitment. We provide digital
                  consulting and transformation to businesses with operational excellence in execution.
                </p>

                {/* Highlight */}
                <div className="relative inline-block">
                  <span className="text-2xl md:text-3xl font-bold font-['Montserrat'] text-black">
                    Excellence, integrity, and commitment
                  </span>
                  <span
                    className={`absolute -bottom-2 left-0 h-1 bg-black transition-all duration-600 ${
                      isVisible ? 'w-full' : 'w-0'
                    }`}
                    style={{
                      transitionTimingFunction: 'var(--ease-expo-out)',
                      transitionDelay: '1400ms',
                    }}
                  />
                </div>

                {/* Focus Areas */}
                <div className="mt-10 space-y-4">
                  <p className="text-sm uppercase tracking-widest text-gray-500 font-['Montserrat']">
                    Our Focus Areas
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {[
                      'Oil & Gas',
                      'Power & Utilities',
                      'Telecom & Media',
                      'Government',
                      'Retail & CPG',
                    ].map((area, index) => (
                      <span
                        key={area}
                        className={`px-4 py-2 bg-black/5 text-sm font-medium transition-all duration-500 ${
                          isVisible
                            ? 'translate-y-0 opacity-100'
                            : 'translate-y-4 opacity-0'
                        }`}
                        style={{
                          transitionTimingFunction: 'var(--ease-expo-out)',
                          transitionDelay: `${1000 + index * 100}ms`,
                        }}
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="absolute top-10 right-10 w-20 h-20 border border-black/10 rotate-45" />
          <div className="absolute bottom-20 left-20 w-10 h-10 bg-black/5" />
        </div>
      </div>
    </section>
  );
};

export default VisionMission;
