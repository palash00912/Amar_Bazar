import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { footerConfig } from '../config';
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter, Youtube, Send } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Portrait parallax
      gsap.fromTo(
        portraitRef.current,
        { y: 100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            end: 'top 20%',
            scrub: 1,
          },
        }
      );

      // Content fade in
      gsap.fromTo(
        contentRef.current,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 60%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={sectionRef}
      id="contact"
      className="relative w-full bg-void-black overflow-hidden"
    >
      {/* Portrait Section */}
      <div ref={portraitRef} className="relative w-full h-[60vh] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${footerConfig.portraitImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-void-black via-void-black/50 to-transparent" />

        {/* Overlay Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-display text-white mb-4 tracking-tight">
            {footerConfig.heroTitle}
          </h2>
          <p className="text-xl md:text-2xl text-white/70 font-mono-custom">
            {footerConfig.heroSubtitle}
          </p>
        </div>
      </div>

      {/* Main Footer Content */}
      <div ref={contentRef} className="relative w-full px-6 md:px-12 lg:px-20 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Info */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <img src="/logo.png" alt="Amar Bazar" className="w-12 h-12 object-contain" />
              <span className="font-display text-2xl text-white">{footerConfig.brandName}</span>
            </div>
            <p className="text-white/60 leading-relaxed">
              {footerConfig.brandDescription}
            </p>
            {/* Social Links */}
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 hover:bg-neon-cyan/20 flex items-center justify-center transition-colors">
                <Facebook className="w-5 h-5 text-white/70" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 hover:bg-neon-cyan/20 flex items-center justify-center transition-colors">
                <Instagram className="w-5 h-5 text-white/70" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 hover:bg-neon-cyan/20 flex items-center justify-center transition-colors">
                <Twitter className="w-5 h-5 text-white/70" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 hover:bg-neon-cyan/20 flex items-center justify-center transition-colors">
                <Youtube className="w-5 h-5 text-white/70" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h3 className="font-display text-lg text-white">{footerConfig.quickLinksTitle}</h3>
            <ul className="space-y-3">
              {footerConfig.quickLinks.map((link) => (
                <li key={link}>
                  <a href="#" className="text-white/60 hover:text-neon-cyan transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h3 className="font-display text-lg text-white">{footerConfig.contactTitle}</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-neon-cyan mt-0.5" />
                <div>
                  <p className="text-white/40 text-sm">{footerConfig.phoneLabel}</p>
                  <a href={`tel:${footerConfig.phone}`} className="text-white hover:text-neon-cyan transition-colors">
                    {footerConfig.phone}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-neon-cyan mt-0.5" />
                <div>
                  <p className="text-white/40 text-sm">{footerConfig.emailLabel}</p>
                  <a href={`mailto:${footerConfig.email}`} className="text-white hover:text-neon-cyan transition-colors">
                    {footerConfig.email}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-neon-cyan mt-0.5" />
                <div>
                  <p className="text-white/40 text-sm">{footerConfig.addressLabel}</p>
                  <p className="text-white">{footerConfig.address}</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-6">
            <h3 className="font-display text-lg text-white">{footerConfig.newsletterTitle}</h3>
            <p className="text-white/60">{footerConfig.newsletterDescription}</p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder:text-white/40 focus:outline-none focus:border-neon-cyan/50"
              />
              <button className="px-4 py-3 rounded-xl bg-gradient-to-r from-neon-cyan to-neon-blue text-void-black hover:shadow-lg hover:shadow-neon-cyan/30 transition-all">
                <Send className="w-5 h-5" />
              </button>
            </div>

            {/* Payment Methods */}
            <div className="pt-4">
              <p className="text-white/40 text-sm mb-3">We Accept</p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1.5 rounded-lg bg-[#E2136E]/20 text-[#E2136E] text-xs font-medium">
                  bKash
                </span>
                <span className="px-3 py-1.5 rounded-lg bg-[#F7931E]/20 text-[#F7931E] text-xs font-medium">
                  Nagad
                </span>
                <span className="px-3 py-1.5 rounded-lg bg-[#1A5F7A]/20 text-[#1A5F7A] text-xs font-medium">
                  Bank
                </span>
                <span className="px-3 py-1.5 rounded-lg bg-[#2E7D32]/20 text-[#2E7D32] text-xs font-medium">
                  COD
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/40 text-sm">{footerConfig.copyrightText}</p>
            <div className="flex gap-6">
              {footerConfig.bottomLinks.map((link) => (
                <a key={link} href="#" className="text-white/40 hover:text-white text-sm transition-colors">
                  {link}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
