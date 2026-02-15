import { useEffect, useRef, useState } from 'react';
import { Linkedin, Twitter, ArrowUp } from 'lucide-react';

const Footer = () => {
  const footerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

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

    if (footerRef.current) {
      observer.observe(footerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const serviceLinks = [
    { name: 'Staff Augmentation', href: '#services' },
    { name: 'IT Solutions', href: '#services' },
    { name: 'Network Infrastructure', href: '#services' },
    { name: 'Industrial Materials', href: '#services' },
    { name: 'Corrosion Protection', href: '#services' },
    { name: 'Consulting Services', href: '#services' },
  ];

  const companyLinks = [
    { name: 'About Us', href: '#about' },
    { name: 'Vision & Mission', href: '#vision' },
    { name: 'Our Clients', href: '#clients' },
    { name: 'Contact', href: '#contact' },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer
      ref={footerRef}
      className="relative bg-black text-white overflow-hidden"
    >
      {/* Top Border with Gradient */}
      <div
        className={`h-1 bg-gradient-to-r from-white/20 via-white to-white/20 gradient-shift transition-all duration-800 ${
          isVisible ? 'w-full' : 'w-0'
        }`}
        style={{ transitionTimingFunction: 'var(--ease-expo-out)' }}
      />

      <div className="section-container py-16 md:py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div
              className={`transition-all duration-500 ${
                isVisible
                  ? 'translate-y-0 opacity-100'
                  : 'translate-y-5 opacity-0'
              }`}
              style={{ transitionDelay: '200ms' }}
            >
              {/* Logo */}
              <div className="mb-6">
                <img 
                  src="/dsco-logo.jpg" 
                  alt="DSCO Logo" 
                  className="h-14 w-auto brightness-0 invert"
                />
              </div>

              <p className="text-white/60 mb-6 leading-relaxed">
                Excellence in Technology Solutions. Transforming businesses through innovative IT services
                since 2011.
              </p>

              {/* Social Links */}
              <div className="flex gap-4">
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/10 flex items-center justify-center transition-all duration-300 hover:bg-white hover:text-black hover:-translate-y-1"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/10 flex items-center justify-center transition-all duration-300 hover:bg-white hover:text-black hover:-translate-y-1"
                  aria-label="Twitter"
                >
                  <Twitter className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Services Column */}
          <div>
            <h4
              className={`text-sm uppercase tracking-widest font-bold mb-6 font-['Montserrat'] transition-all duration-500 ${
                isVisible
                  ? 'translate-y-0 opacity-100'
                  : 'translate-y-5 opacity-0'
              }`}
              style={{ transitionDelay: '300ms' }}
            >
              Services
            </h4>
            <ul className="space-y-3">
              {serviceLinks.map((link, index) => (
                <li
                  key={link.name}
                  className={`transition-all duration-400 ${
                    isVisible
                      ? 'translate-y-0 opacity-100'
                      : 'translate-y-5 opacity-0'
                  }`}
                  style={{
                    transitionTimingFunction: 'var(--ease-expo-out)',
                    transitionDelay: `${400 + index * 80}ms`,
                  }}
                >
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="text-white/60 hover:text-white transition-colors duration-300 relative group"
                  >
                    {link.name}
                    <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-white transition-all duration-300 group-hover:w-full" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h4
              className={`text-sm uppercase tracking-widest font-bold mb-6 font-['Montserrat'] transition-all duration-500 ${
                isVisible
                  ? 'translate-y-0 opacity-100'
                  : 'translate-y-5 opacity-0'
              }`}
              style={{ transitionDelay: '400ms' }}
            >
              Company
            </h4>
            <ul className="space-y-3">
              {companyLinks.map((link, index) => (
                <li
                  key={link.name}
                  className={`transition-all duration-400 ${
                    isVisible
                      ? 'translate-y-0 opacity-100'
                      : 'translate-y-5 opacity-0'
                  }`}
                  style={{
                    transitionTimingFunction: 'var(--ease-expo-out)',
                    transitionDelay: `${500 + index * 80}ms`,
                  }}
                >
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="text-white/60 hover:text-white transition-colors duration-300 relative group"
                  >
                    {link.name}
                    <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-white transition-all duration-300 group-hover:w-full" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h4
              className={`text-sm uppercase tracking-widest font-bold mb-6 font-['Montserrat'] transition-all duration-500 ${
                isVisible
                  ? 'translate-y-0 opacity-100'
                  : 'translate-y-5 opacity-0'
              }`}
              style={{ transitionDelay: '500ms' }}
            >
              Contact
            </h4>
            <div
              className={`space-y-4 text-white/60 transition-all duration-500 ${
                isVisible
                  ? 'translate-y-0 opacity-100'
                  : 'translate-y-5 opacity-0'
              }`}
              style={{ transitionDelay: '600ms' }}
            >
              <p className="leading-relaxed">
                Novotel Business Park,
                <br />
                Tower 4, Floor 1,
                <br />
                King Fahad Highway,
                <br />
                Al Dammam – 32232
              </p>
              <p>
                <a href="tel:+966569903037" className="hover:text-white transition-colors">
                  +966 56 990 3037
                </a>
              </p>
              <p>
                <a href="mailto:info@dscoltd.com" className="hover:text-white transition-colors">
                  info@dscoltd.com
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          className={`mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 transition-all duration-500 ${
            isVisible
              ? 'translate-y-0 opacity-100'
              : 'translate-y-5 opacity-0'
          }`}
          style={{ transitionDelay: '800ms' }}
        >
          <p className="text-white/40 text-sm">
            © {new Date().getFullYear()} DSCO. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-white/40">
            <a href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>

      {/* Back to Top Button */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-8 right-8 w-12 h-12 bg-white text-black flex items-center justify-center shadow-lg transition-all duration-500 hover:bg-black hover:text-white hover:border hover:border-white z-50 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}
        style={{ transitionDelay: '1000ms' }}
        aria-label="Back to top"
      >
        <ArrowUp className="w-5 h-5" />
      </button>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full -translate-x-1/2 translate-y-1/2 pointer-events-none" />
      <div className="absolute top-0 right-0 w-48 h-48 bg-white/5 rounded-full translate-x-1/2 -translate-y-1/2 pointer-events-none" />
    </footer>
  );
};

export default Footer;
