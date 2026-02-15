import { useEffect, useRef, useState } from 'react';

const Clients = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  const clients = [
    { 
      name: 'Saudi Aramco', 
      abbr: 'AR',
      color: '#00A651',
      bgColor: 'bg-gradient-to-br from-[#00A651]/10 to-[#00A651]/5'
    },
    { 
      name: 'SABIC', 
      abbr: 'SB',
      color: '#0056A6',
      bgColor: 'bg-gradient-to-br from-[#0056A6]/10 to-[#0056A6]/5'
    },
    { 
      name: 'Saudi Electricity', 
      abbr: 'SEC',
      color: '#F47920',
      bgColor: 'bg-gradient-to-br from-[#F47920]/10 to-[#F47920]/5'
    },
    { 
      name: 'Petro Rabigh', 
      abbr: 'PR',
      color: '#E31837',
      bgColor: 'bg-gradient-to-br from-[#E31837]/10 to-[#E31837]/5'
    },
    { 
      name: "Ma'aden", 
      abbr: 'MA',
      color: '#006341',
      bgColor: 'bg-gradient-to-br from-[#006341]/10 to-[#006341]/5'
    },
    { 
      name: 'STC Bank', 
      abbr: 'ST',
      color: '#4B0082',
      bgColor: 'bg-gradient-to-br from-[#4B0082]/10 to-[#4B0082]/5'
    },
    { 
      name: 'Wipro', 
      abbr: 'WP',
      color: '#9C27B0',
      bgColor: 'bg-gradient-to-br from-[#9C27B0]/10 to-[#9C27B0]/5'
    },
    { 
      name: 'NTT Data', 
      abbr: 'NT',
      color: '#0088CE',
      bgColor: 'bg-gradient-to-br from-[#0088CE]/10 to-[#0088CE]/5'
    },
    { 
      name: 'Cognizant', 
      abbr: 'CG',
      color: '#0033A0',
      bgColor: 'bg-gradient-to-br from-[#0033A0]/10 to-[#0033A0]/5'
    },
    { 
      name: 'Ernst & Young', 
      abbr: 'EY',
      color: '#FFCC00',
      bgColor: 'bg-gradient-to-br from-[#FFCC00]/10 to-[#FFCC00]/5'
    },
    { 
      name: 'NEOM', 
      abbr: 'NM',
      color: '#000000',
      bgColor: 'bg-gradient-to-br from-gray-100 to-gray-50'
    },
    { 
      name: 'Al Khafji', 
      abbr: 'KJ',
      color: '#1E3A8A',
      bgColor: 'bg-gradient-to-br from-[#1E3A8A]/10 to-[#1E3A8A]/5'
    },
  ];

  // Duplicate for seamless loop
  const allClients = [...clients, ...clients];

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
      id="clients"
      ref={sectionRef}
      className="relative py-24 md:py-32 bg-white overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-30">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-black/10 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-black/10 to-transparent" />
      </div>

      <div className="section-container mb-16">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span
            className={`text-sm uppercase tracking-widest text-gray-500 font-['Montserrat'] block mb-4 transition-all duration-500 ${
              isVisible
                ? 'translate-y-0 opacity-100'
                : 'translate-y-5 opacity-0'
            }`}
            style={{ transitionDelay: '100ms' }}
          >
            Our Partners
          </span>
          <h2
            className={`text-4xl md:text-5xl lg:text-6xl font-bold font-['Montserrat'] mb-6 transition-all duration-600 ${
              isVisible
                ? 'translate-y-0 opacity-100'
                : 'translate-y-10 opacity-0'
            }`}
            style={{
              transitionTimingFunction: 'var(--ease-expo-out)',
              transitionDelay: '200ms',
            }}
          >
            Trusted By Industry Leaders
          </h2>
          <p
            className={`text-lg text-gray-600 transition-all duration-600 ${
              isVisible
                ? 'translate-y-0 opacity-100'
                : 'translate-y-10 opacity-0'
            }`}
            style={{
              transitionTimingFunction: 'var(--ease-expo-out)',
              transitionDelay: '300ms',
            }}
          >
            Partnering with leading organizations across the Middle East to deliver exceptional results
          </p>
        </div>
      </div>

      {/* Logo Scroll Container */}
      <div
        className={`relative transition-all duration-600 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          transitionTimingFunction: 'var(--ease-smooth)',
          transitionDelay: '400ms',
        }}
      >
        {/* Gradient Masks */}
        <div className="absolute left-0 top-0 bottom-0 w-32 md:w-48 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 md:w-48 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

        {/* Scrolling Logos */}
        <div className="flex overflow-hidden">
          <div
            className="flex gap-6 md:gap-10 py-8 logo-scroll"
            style={{ animationPlayState: isVisible ? 'running' : 'paused' }}
          >
            {allClients.map((client, index) => (
              <div
                key={`${client.name}-${index}`}
                className="flex-shrink-0 group cursor-pointer"
              >
                <div 
                  className={`w-36 h-36 md:w-44 md:h-44 ${client.bgColor} border border-black/5 flex flex-col items-center justify-center transition-all duration-500 hover:scale-110 hover:shadow-xl hover:border-black/20`}
                >
                  {/* Company Initials */}
                  <span 
                    className="text-4xl md:text-5xl font-bold font-['Montserrat'] transition-all duration-300 group-hover:scale-110"
                    style={{ color: client.color }}
                  >
                    {client.abbr}
                  </span>
                  {/* Company Name */}
                  <span className="mt-3 text-xs text-gray-500 group-hover:text-black text-center px-3 transition-colors duration-300 uppercase tracking-wider font-medium">
                    {client.name}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Stats Row */}
      <div className="section-container mt-20">
        <div
          className={`grid grid-cols-2 md:grid-cols-4 gap-8 transition-all duration-600 ${
            isVisible
              ? 'translate-y-0 opacity-100'
              : 'translate-y-10 opacity-0'
          }`}
          style={{
            transitionTimingFunction: 'var(--ease-expo-out)',
            transitionDelay: '600ms',
          }}
        >
          <div className="text-center p-6 border border-black/5 hover:border-black/20 transition-colors duration-300">
            <span className="block text-3xl md:text-4xl font-bold font-['Montserrat']">12+</span>
            <span className="block text-sm text-gray-500 mt-2 uppercase tracking-wider">Major Clients</span>
          </div>
          <div className="text-center p-6 border border-black/5 hover:border-black/20 transition-colors duration-300">
            <span className="block text-3xl md:text-4xl font-bold font-['Montserrat']">SAR 41M</span>
            <span className="block text-sm text-gray-500 mt-2 uppercase tracking-wider">2024 Revenue</span>
          </div>
          <div className="text-center p-6 border border-black/5 hover:border-black/20 transition-colors duration-300">
            <span className="block text-3xl md:text-4xl font-bold font-['Montserrat']">100%</span>
            <span className="block text-sm text-gray-500 mt-2 uppercase tracking-wider">Client Retention</span>
          </div>
          <div className="text-center p-6 border border-black/5 hover:border-black/20 transition-colors duration-300">
            <span className="block text-3xl md:text-4xl font-bold font-['Montserrat']">24/7</span>
            <span className="block text-sm text-gray-500 mt-2 uppercase tracking-wider">Support</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Clients;
