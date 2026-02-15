import { useEffect, useRef, useState } from 'react';
import { Users, Monitor, Network, Factory, Shield, ClipboardList, ArrowUpRight } from 'lucide-react';

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  index: number;
  isVisible: boolean;
}

const ServiceCard = ({ icon, title, description, index, isVisible }: ServiceCardProps) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className={`group relative bg-white border border-black/10 p-8 md:p-10 transition-all duration-700 preserve-3d ${
        isVisible
          ? 'opacity-100'
          : 'opacity-0'
      } ${index % 2 === 0 ? 'flip-in-left' : 'flip-in-right'}`}
      style={{
        animationDelay: isVisible ? `${400 + index * 120}ms` : '0ms',
        animationFillMode: 'forwards',
        transform: isHovered
          ? 'perspective(1000px) rotateX(5deg) rotateY(-5deg) translateZ(30px)'
          : 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)',
        boxShadow: isHovered
          ? '-20px 20px 40px rgba(0,0,0,0.1), 0 0 0 1px rgba(0,0,0,0.05)'
          : '0 5px 15px rgba(0,0,0,0.05)',
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none overflow-hidden">
        <svg className="absolute -right-10 -bottom-10 w-40 h-40 text-black/5" viewBox="0 0 100 100">
          <line x1="0" y1="0" x2="100" y2="100" stroke="currentColor" strokeWidth="1" />
          <line x1="100" y1="0" x2="0" y2="100" stroke="currentColor" strokeWidth="1" />
          <line x1="50" y1="0" x2="50" y2="100" stroke="currentColor" strokeWidth="0.5" />
          <line x1="0" y1="50" x2="100" y2="50" stroke="currentColor" strokeWidth="0.5" />
        </svg>
      </div>

      {/* Icon */}
      <div className="relative mb-6">
        <div className="w-16 h-16 bg-black flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:rotate-3">
          <div className="text-white">{icon}</div>
        </div>
        {/* Icon Glow */}
        <div className="absolute inset-0 w-16 h-16 bg-black/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>

      {/* Content */}
      <h3 className="text-xl md:text-2xl font-bold font-['Montserrat'] mb-4 group-hover:translate-x-1 transition-transform duration-300">
        {title}
      </h3>

      <p className="text-gray-600 leading-relaxed mb-6 max-h-0 overflow-hidden group-hover:max-h-40 transition-all duration-500">
        {description}
      </p>

      {/* Learn More Link */}
      <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
        <span>Learn More</span>
        <ArrowUpRight className="w-4 h-4" />
      </div>

      {/* Corner Accent */}
      <div className="absolute top-0 right-0 w-0 h-0 border-t-[40px] border-t-black border-l-[40px] border-l-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </div>
  );
};

const Services = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  const services = [
    {
      icon: <Users className="w-7 h-7" />,
      title: 'Staff Augmentation',
      description:
        'Professional engineering and IT manpower services for long-term and short-term contract requirements. Swift mobilization with global talent sourcing.',
    },
    {
      icon: <Monitor className="w-7 h-7" />,
      title: 'IT Solutions',
      description:
        'ERP systems, custom software development, and professional website design capabilities on variety of platforms tailored to your business needs.',
    },
    {
      icon: <Network className="w-7 h-7" />,
      title: 'Network Infrastructure',
      description:
        'Complete network design, implementation, and data center infrastructure solutions. Structured cabling, fiber optics, and power systems.',
    },
    {
      icon: <Factory className="w-7 h-7" />,
      title: 'Industrial Materials',
      description:
        'Supply of mechanical products, special alloys, wellhead spares, pumps, valves, and oil & gas equipment for industrial operations.',
    },
    {
      icon: <Shield className="w-7 h-7" />,
      title: 'Corrosion Protection',
      description:
        'Cathodic protection systems, monitoring solutions, industrial chemicals, and corrosion prevention for critical infrastructure.',
    },
    {
      icon: <ClipboardList className="w-7 h-7" />,
      title: 'Consulting Services',
      description:
        'Digital transformation, operational excellence, and IT operations consulting for Oil & Gas, Power, Telecom, and Government sectors.',
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative py-24 md:py-32 bg-gray-50 overflow-hidden"
    >
      {/* Background Decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-black/10 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-black/10 to-transparent" />
      </div>

      <div className="section-container">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
          <div>
            <span
              className={`text-sm uppercase tracking-widest text-gray-500 font-['Montserrat'] block mb-4 transition-all duration-500 ${
                isVisible
                  ? 'translate-y-0 opacity-100'
                  : 'translate-y-5 opacity-0'
              }`}
              style={{ transitionDelay: '100ms' }}
            >
              What We Do
            </span>
            <h2
              className={`text-4xl md:text-5xl lg:text-6xl font-bold font-['Montserrat'] transition-all duration-600 ${
                isVisible
                  ? 'translate-y-0 opacity-100'
                  : 'translate-y-10 opacity-0'
              }`}
              style={{
                transitionTimingFunction: 'var(--ease-expo-out)',
                transitionDelay: '200ms',
              }}
            >
              Our Services
            </h2>
          </div>
          <p
            className={`text-lg text-gray-600 max-w-xl transition-all duration-600 ${
              isVisible
                ? 'translate-y-0 opacity-100'
                : 'translate-y-10 opacity-0'
            }`}
            style={{
              transitionTimingFunction: 'var(--ease-expo-out)',
              transitionDelay: '300ms',
            }}
          >
            Comprehensive solutions tailored to transform your business operations and drive sustainable growth
            across multiple industries.
          </p>
        </div>

        {/* Services Grid */}
        <div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 perspective-1500"
        >
          {services.map((service, index) => (
            <ServiceCard
              key={service.title}
              icon={service.icon}
              title={service.title}
              description={service.description}
              index={index}
              isVisible={isVisible}
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <div
          className={`mt-16 text-center transition-all duration-600 ${
            isVisible
              ? 'translate-y-0 opacity-100'
              : 'translate-y-10 opacity-0'
          }`}
          style={{
            transitionTimingFunction: 'var(--ease-expo-out)',
            transitionDelay: '1200ms',
          }}
        >
          <p className="text-gray-600 mb-6">
            Looking for a custom solution? We tailor our services to meet your specific needs.
          </p>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="btn-secondary inline-flex items-center gap-3"
          >
            Discuss Your Project
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;
