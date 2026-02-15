import { useEffect, useRef, useState } from 'react';
import { Award, Shield, CheckCircle } from 'lucide-react';

const Introduction = () => {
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
      id="about"
      ref={sectionRef}
      className="relative py-24 md:py-32 bg-white overflow-hidden"
    >
      {/* Decorative Vertical Line */}
      <div
        className={`absolute left-8 md:left-16 top-0 w-px bg-black/10 transition-all duration-800 ${
          isVisible ? 'h-full' : 'h-0'
        }`}
        style={{ transitionTimingFunction: 'var(--ease-expo-out)' }}
      />

      <div className="section-container">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Left Column - Title */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <span
                className={`text-sm uppercase tracking-widest text-gray-500 font-['Montserrat'] block mb-4 transition-all duration-500 ${
                  isVisible
                    ? 'translate-y-0 opacity-100'
                    : 'translate-y-5 opacity-0'
                }`}
                style={{ transitionDelay: '100ms' }}
              >
                About Us
              </span>
              <h2
                className={`text-4xl md:text-5xl font-bold font-['Montserrat'] leading-tight transition-all duration-600 ${
                  isVisible
                    ? 'translate-y-0 opacity-100'
                    : 'translate-y-10 opacity-0'
                }`}
                style={{
                  transitionTimingFunction: 'var(--ease-expo-out)',
                  transitionDelay: '200ms',
                }}
              >
                Who
                <br />
                We Are
              </h2>

              {/* Certification Badges */}
              <div className="mt-10 flex flex-wrap gap-4">
                <div
                  className={`flex items-center gap-3 px-5 py-3 border border-black/10 transition-all duration-500 ${
                    isVisible
                      ? 'translate-y-0 opacity-100 rotate-0'
                      : 'translate-y-5 opacity-0 -rotate-6'
                  }`}
                  style={{
                    transitionTimingFunction: 'var(--ease-spring)',
                    transitionDelay: '700ms',
                  }}
                >
                  <Award className="w-6 h-6" />
                  <div>
                    <span className="block text-xs font-bold font-['Montserrat']">ISO 9001:2015</span>
                    <span className="block text-xs text-gray-500">Certified</span>
                  </div>
                </div>
                <div
                  className={`flex items-center gap-3 px-5 py-3 border border-black/10 transition-all duration-500 ${
                    isVisible
                      ? 'translate-y-0 opacity-100 rotate-0'
                      : 'translate-y-5 opacity-0 rotate-6'
                  }`}
                  style={{
                    transitionTimingFunction: 'var(--ease-spring)',
                    transitionDelay: '850ms',
                  }}
                >
                  <Shield className="w-6 h-6" />
                  <div>
                    <span className="block text-xs font-bold font-['Montserrat']">ISO 27001:2013</span>
                    <span className="block text-xs text-gray-500">Certified</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="lg:col-span-8">
            <div className="space-y-8">
              <p
                className={`text-lg md:text-xl leading-relaxed text-gray-700 transition-all duration-600 ${
                  isVisible
                    ? 'translate-x-0 opacity-100'
                    : '-translate-x-20 opacity-0'
                }`}
                style={{
                  transitionTimingFunction: 'var(--ease-expo-out)',
                  transitionDelay: '300ms',
                }}
              >
                <strong className="text-black">Development Services Company LTD</strong> is an{' '}
                <span className="border-b-2 border-black/20">ISO 9001:2015 and ISO 27001:2013 Certified</span>{' '}
                Company that was incorporated in 2011 with Headquarters in Al-Khobar, Kingdom of Saudi Arabia.
              </p>

              <p
                className={`text-lg md:text-xl leading-relaxed text-gray-700 transition-all duration-600 ${
                  isVisible
                    ? 'translate-x-0 opacity-100'
                    : 'translate-x-20 opacity-0'
                }`}
                style={{
                  transitionTimingFunction: 'var(--ease-expo-out)',
                  transitionDelay: '450ms',
                }}
              >
                As experts in{' '}
                <span className="font-semibold text-black">
                  Professional Manpower Services, IT Support Management Systems and Implementation
                </span>
                , DSCO is involved in every stage from implementation to completion offering continual functional
                and technical support.
              </p>

              <p
                className={`text-lg md:text-xl leading-relaxed text-gray-700 transition-all duration-600 ${
                  isVisible
                    ? 'translate-x-0 opacity-100'
                    : '-translate-x-20 opacity-0'
                }`}
                style={{
                  transitionTimingFunction: 'var(--ease-expo-out)',
                  transitionDelay: '600ms',
                }}
              >
                Our extensive skills encompass all aspects of implementation and operation, including business
                requirements definition, development of functional specifications for client approval, system
                design, and overseeing development teams customizing software to fit specific client needs.
              </p>

              {/* Key Points */}
              <div
                className={`grid sm:grid-cols-2 gap-6 pt-8 transition-all duration-600 ${
                  isVisible
                    ? 'translate-y-0 opacity-100'
                    : 'translate-y-10 opacity-0'
                }`}
                style={{
                  transitionTimingFunction: 'var(--ease-expo-out)',
                  transitionDelay: '750ms',
                }}
              >
                {[
                  'Commercial Registration 2050078766',
                  'Headquartered in Al-Khobar, KSA',
                  'Global quality resources',
                  'End-to-end turnkey delivery',
                ].map((point, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 group"
                  >
                    <CheckCircle className="w-5 h-5 mt-0.5 flex-shrink-0 transition-transform duration-300 group-hover:scale-110" />
                    <span className="text-gray-700">{point}</span>
                  </div>
                ))}
              </div>

              {/* Stats */}
              <div
                className={`grid grid-cols-3 gap-8 pt-12 border-t border-black/10 transition-all duration-600 ${
                  isVisible
                    ? 'translate-y-0 opacity-100'
                    : 'translate-y-10 opacity-0'
                }`}
                style={{
                  transitionTimingFunction: 'var(--ease-expo-out)',
                  transitionDelay: '900ms',
                }}
              >
                <div className="text-center">
                  <span className="block text-4xl md:text-5xl font-bold font-['Montserrat']">13+</span>
                  <span className="block text-sm text-gray-500 mt-2 uppercase tracking-wider">Years</span>
                </div>
                <div className="text-center">
                  <span className="block text-4xl md:text-5xl font-bold font-['Montserrat']">500+</span>
                  <span className="block text-sm text-gray-500 mt-2 uppercase tracking-wider">Projects</span>
                </div>
                <div className="text-center">
                  <span className="block text-4xl md:text-5xl font-bold font-['Montserrat']">50+</span>
                  <span className="block text-sm text-gray-500 mt-2 uppercase tracking-wider">Clients</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Introduction;
