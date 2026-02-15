import { useEffect, useRef, useState } from 'react';
import { MapPin, Phone, Mail, Globe, Send, ArrowUpRight } from 'lucide-react';

const Contact = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: '',
  });
  const [focusedField, setFocusedField] = useState<string | null>(null);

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission logic would go here
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', phone: '', company: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const contactInfo = [
    {
      icon: <MapPin className="w-6 h-6" />,
      title: 'Address',
      content: 'Novotel Business Park, Tower 4, Floor 1, King Fahad Highway, Al Dammam – 32232',
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: 'Phone',
      content: '+966 56 990 3037',
      href: 'tel:+966569903037',
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: 'Email',
      content: 'info@dscoltd.com',
      href: 'mailto:info@dscoltd.com',
    },
    {
      icon: <Globe className="w-6 h-6" />,
      title: 'Website',
      content: 'www.dscoltd.com',
      href: 'https://www.dscoltd.com',
    },
  ];

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-24 md:py-32 bg-gray-50 overflow-hidden"
    >
      {/* Background Decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-black/10 to-transparent" />
        
        {/* Connecting Lines SVG */}
        <svg className="absolute inset-0 w-full h-full opacity-5" viewBox="0 0 100 100" preserveAspectRatio="none">
          <line x1="30" y1="0" x2="30" y2="100" stroke="black" strokeWidth="0.1" strokeDasharray="2 2">
            <animate attributeName="stroke-dashoffset" from="0" to="4" dur="2s" repeatCount="indefinite" />
          </line>
          <line x1="70" y1="0" x2="70" y2="100" stroke="black" strokeWidth="0.1" strokeDasharray="2 2">
            <animate attributeName="stroke-dashoffset" from="0" to="4" dur="2s" repeatCount="indefinite" />
          </line>
        </svg>
      </div>

      <div className="section-container">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span
            className={`text-sm uppercase tracking-widest text-gray-500 font-['Montserrat'] block mb-4 transition-all duration-500 ${
              isVisible
                ? 'translate-y-0 opacity-100'
                : 'translate-y-5 opacity-0'
            }`}
            style={{ transitionDelay: '100ms' }}
          >
            Contact Us
          </span>
          <h2
            className={`text-4xl md:text-5xl lg:text-6xl font-bold font-['Montserrat'] mb-6 transition-all duration-700 ${
              isVisible
                ? 'translate-y-0 opacity-100'
                : 'translate-y-10 opacity-0'
            }`}
            style={{
              transitionTimingFunction: 'var(--ease-expo-out)',
              transitionDelay: '200ms',
            }}
          >
            Get In Touch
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
            Ready to transform your business? Let's discuss how we can help you achieve your goals
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Contact Info */}
          <div className="space-y-6">
            {contactInfo.map((item, index) => (
              <div
                key={item.title}
                className={`group bg-white p-6 border-l-4 border-black shadow-sm transition-all duration-600 hover:translate-x-2 hover:shadow-lg ${
                  isVisible
                    ? 'translate-x-0 opacity-100'
                    : '-translate-x-16 opacity-0'
                }`}
                style={{
                  transitionTimingFunction: 'var(--ease-expo-out)',
                  transitionDelay: `${300 + index * 120}ms`,
                }}
              >
                <div className="flex items-start gap-5">
                  <div className="w-12 h-12 bg-black flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110">
                    <div className="text-white">{item.icon}</div>
                  </div>
                  <div className="flex-1">
                    <span className="block text-sm uppercase tracking-wider text-gray-500 mb-1 font-['Montserrat']">
                      {item.title}
                    </span>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-lg font-medium hover:underline animated-underline"
                        target={item.href.startsWith('http') ? '_blank' : undefined}
                        rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      >
                        {item.content}
                      </a>
                    ) : (
                      <span className="text-lg font-medium">{item.content}</span>
                    )}
                  </div>
                  {item.href && (
                    <ArrowUpRight className="w-5 h-5 text-gray-400 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0" />
                  )}
                </div>
              </div>
            ))}

            {/* Business Hours */}
            <div
              className={`bg-black text-white p-6 transition-all duration-600 ${
                isVisible
                  ? 'translate-y-0 opacity-100'
                  : 'translate-y-10 opacity-0'
              }`}
              style={{
                transitionTimingFunction: 'var(--ease-expo-out)',
                transitionDelay: '800ms',
              }}
            >
              <span className="block text-sm uppercase tracking-wider text-white/60 mb-3 font-['Montserrat']">
                Business Hours
              </span>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-white/80">Sunday - Thursday</span>
                  <span className="font-medium">8:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/80">Friday - Saturday</span>
                  <span className="font-medium">Closed</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div
            className={`bg-white p-8 md:p-10 shadow-lg transition-all duration-700 ${
              isVisible
                ? 'translate-x-0 opacity-100'
                : 'translate-x-16 opacity-0'
            }`}
            style={{
              transitionTimingFunction: 'var(--ease-expo-out)',
              transitionDelay: '400ms',
            }}
          >
            <h3 className="text-2xl font-bold font-['Montserrat'] mb-6">Send us a Message</h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                {/* Name Field */}
                <div className="relative">
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('name')}
                    onBlur={() => setFocusedField(null)}
                    required
                    className="form-input-focus peer"
                    placeholder=" "
                  />
                  <label
                    className={`absolute left-0 transition-all duration-300 pointer-events-none ${
                      focusedField === 'name' || formData.name
                        ? '-top-2 text-xs text-gray-500'
                        : 'top-4 text-base text-gray-400'
                    }`}
                  >
                    Full Name *
                  </label>
                  <div
                    className={`absolute bottom-0 left-0 h-0.5 bg-black transition-all duration-400 ${
                      focusedField === 'name' ? 'w-full' : 'w-0'
                    }`}
                    style={{ transitionTimingFunction: 'var(--ease-expo-out)' }}
                  />
                </div>

                {/* Email Field */}
                <div className="relative">
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('email')}
                    onBlur={() => setFocusedField(null)}
                    required
                    className="form-input-focus peer"
                    placeholder=" "
                  />
                  <label
                    className={`absolute left-0 transition-all duration-300 pointer-events-none ${
                      focusedField === 'email' || formData.email
                        ? '-top-2 text-xs text-gray-500'
                        : 'top-4 text-base text-gray-400'
                    }`}
                  >
                    Email Address *
                  </label>
                  <div
                    className={`absolute bottom-0 left-0 h-0.5 bg-black transition-all duration-400 ${
                      focusedField === 'email' ? 'w-full' : 'w-0'
                    }`}
                    style={{ transitionTimingFunction: 'var(--ease-expo-out)' }}
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                {/* Phone Field */}
                <div className="relative">
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('phone')}
                    onBlur={() => setFocusedField(null)}
                    className="form-input-focus peer"
                    placeholder=" "
                  />
                  <label
                    className={`absolute left-0 transition-all duration-300 pointer-events-none ${
                      focusedField === 'phone' || formData.phone
                        ? '-top-2 text-xs text-gray-500'
                        : 'top-4 text-base text-gray-400'
                    }`}
                  >
                    Phone Number
                  </label>
                  <div
                    className={`absolute bottom-0 left-0 h-0.5 bg-black transition-all duration-400 ${
                      focusedField === 'phone' ? 'w-full' : 'w-0'
                    }`}
                    style={{ transitionTimingFunction: 'var(--ease-expo-out)' }}
                  />
                </div>

                {/* Company Field */}
                <div className="relative">
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('company')}
                    onBlur={() => setFocusedField(null)}
                    className="form-input-focus peer"
                    placeholder=" "
                  />
                  <label
                    className={`absolute left-0 transition-all duration-300 pointer-events-none ${
                      focusedField === 'company' || formData.company
                        ? '-top-2 text-xs text-gray-500'
                        : 'top-4 text-base text-gray-400'
                    }`}
                  >
                    Company Name
                  </label>
                  <div
                    className={`absolute bottom-0 left-0 h-0.5 bg-black transition-all duration-400 ${
                      focusedField === 'company' ? 'w-full' : 'w-0'
                    }`}
                    style={{ transitionTimingFunction: 'var(--ease-expo-out)' }}
                  />
                </div>
              </div>

              {/* Message Field */}
              <div className="relative">
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('message')}
                  onBlur={() => setFocusedField(null)}
                  rows={4}
                  required
                  className="form-input-focus peer resize-none"
                  placeholder=" "
                />
                <label
                  className={`absolute left-0 transition-all duration-300 pointer-events-none ${
                    focusedField === 'message' || formData.message
                      ? '-top-2 text-xs text-gray-500'
                      : 'top-4 text-base text-gray-400'
                  }`}
                >
                  Your Message *
                </label>
                <div
                  className={`absolute bottom-0 left-0 h-0.5 bg-black transition-all duration-400 ${
                    focusedField === 'message' ? 'w-full' : 'w-0'
                  }`}
                  style={{ transitionTimingFunction: 'var(--ease-expo-out)' }}
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className={`btn-primary w-full flex items-center justify-center gap-3 group pulse-glow transition-all duration-500 ${
                  isVisible
                    ? 'translate-y-0 opacity-100 scale-100'
                    : 'translate-y-5 opacity-0 scale-90'
                }`}
                style={{
                  transitionTimingFunction: 'var(--ease-spring)',
                  transitionDelay: '1000ms',
                }}
              >
                Send Message
                <Send className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
