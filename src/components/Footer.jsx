import React from 'react';
import { Calendar, Heart, ArrowUp, Mail, Phone, MapPin } from 'lucide-react';

const InstaIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
);

export default function Footer() {
  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Collections', href: '#collections' },
    { name: 'Menswear Bespoke', href: '#menswear' },
    { name: 'Bridal Couture', href: '#bridal' },
    { name: 'About Atelier', href: '#about' },
    { name: 'Lookbook Gallery', href: '#gallery' },
    { name: 'Directions & Contact', href: '#contact' }
  ];

  const handleScrollTo = (e, id) => {
    e.preventDefault();
    const targetElement = document.getElementById(id.replace('#', ''));
    if (targetElement) {
      const offset = 80;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="bg-luxury-cream-50 border-t border-luxury-gold-300/35 relative silk-overlay pt-20 pb-8 text-luxury-wine-800 overflow-visible">
      
      {/* Brand Monogram Floating Centered Logo */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full bg-white border-2 border-luxury-gold-300 p-1.5 shadow-lg flex items-center justify-center z-20">
        <img
          src="/logo.png"
          alt="PD Monogram Logo"
          className="w-full h-full object-contain rounded-full contrast-125 saturate-125"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Directory Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12 mb-12 sm:mb-16">
          
          {/* Column 1: Brand Introduction */}
          <div className="space-y-4">
            <h3 className="font-cormorant text-xl font-bold tracking-[0.2em] uppercase text-luxury-wine-700 leading-tight">
              CLASSY PEACE DESIGNER
            </h3>
            <p className="font-poppins text-xs text-luxury-wine-800/75 leading-relaxed font-light">
              Delhi’s premier luxury fashion boutique specializing in designer Sherwanis, Bridal Lehengas, and bespoke menswear styling services. We craft memories in pure silk and gold zardozi.
            </p>
            <div className="flex space-x-3 pt-2">
              <a 
                href="https://instagram.com/classy_peace_designer_official" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-none border border-luxury-gold-300/40 hover:border-luxury-gold-300 hover:text-luxury-gold-600 flex items-center justify-center transition-all bg-luxury-beige-100"
                aria-label="Instagram Official"
              >
                <InstaIcon className="w-4 h-4" />
              </a>
              <a 
                href="mailto:peacedesigner786@gmail.com"
                className="w-8 h-8 rounded-none border border-luxury-gold-300/40 hover:border-luxury-gold-300 hover:text-luxury-gold-600 flex items-center justify-center transition-all bg-luxury-beige-100"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Navigation */}
          <div className="space-y-4">
            <h4 className="font-cormorant text-base font-bold uppercase tracking-wider text-luxury-wine-700">
              Navigation Link
            </h4>
            <div className="w-8 h-[1px] bg-luxury-gold-300"></div>
            <ul className="space-y-2.5 font-poppins text-xs font-semibold text-luxury-wine-800/80">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    onClick={(e) => handleScrollTo(e, link.href)}
                    className="hover:text-luxury-gold-500 transition-colors inline-block"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Directory */}
          <div className="space-y-4">
            <h4 className="font-cormorant text-base font-bold uppercase tracking-wider text-luxury-wine-700">
              Atelier Showroom
            </h4>
            <div className="w-8 h-[1px] bg-luxury-gold-300"></div>
            <ul className="space-y-3.5 font-poppins text-xs text-luxury-wine-800/75 font-light">
              <li className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-luxury-gold-500 flex-shrink-0 mt-0.5" />
                <span className="break-words">E-17, Ground Floor, Central Market, Lajpat Nagar-II, New Delhi - 110024</span>
              </li>
              <li className="flex items-start space-x-2.5">
                <Phone className="w-4 h-4 text-luxury-gold-500 flex-shrink-0 mt-0.5" />
                <div className="space-y-1 font-semibold">
                  <a href="tel:9319484807" className="block hover:text-luxury-gold-500">+91 9319484807</a>
                  <a href="tel:9899122332" className="block hover:text-luxury-gold-500">+91 9899122332</a>
                  <a href="tel:9266975747" className="block hover:text-luxury-gold-500">+91 9266975747</a>
                </div>
              </li>
              <li className="flex items-start space-x-2.5">
                <Mail className="w-4 h-4 text-luxury-gold-500 flex-shrink-0 mt-0.5" />
                <a href="mailto:peacedesigner786@gmail.com" className="hover:text-luxury-gold-500 font-medium break-all">peacedesigner786@gmail.com</a>
              </li>
            </ul>
          </div>

          {/* Column 4: Instagram Coordinates & Styling */}
          <div className="space-y-4">
            <h4 className="font-cormorant text-base font-bold uppercase tracking-wider text-luxury-wine-700">
              Social Links
            </h4>
            <div className="w-8 h-[1px] bg-luxury-gold-300"></div>
            <ul className="space-y-3.5 font-poppins text-xs text-luxury-wine-800/75">
              <li className="flex items-center space-x-2">
                <InstaIcon className="w-4 h-4 text-pink-600" />
                <a 
                  href="https://instagram.com/classy_peace_designer_official" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-luxury-gold-500 font-semibold break-all"
                >
                  @classy_peace_designer_official
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <InstaIcon className="w-4 h-4 text-pink-600" />
                <a 
                  href="https://instagram.com/classy_menswear_bespoke" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-luxury-gold-500 font-semibold break-all"
                >
                  @classy_menswear_bespoke
                </a>
              </li>
              <li className="pt-2">
                <a
                  href="#booking"
                  onClick={(e) => handleScrollTo(e, '#booking')}
                  className="w-full py-2.5 bg-luxury-wine-600 text-white text-center font-poppins text-[10px] font-bold uppercase tracking-widest hover:bg-luxury-wine-700 transition-colors flex items-center justify-center space-x-2 border border-luxury-wine-600 rounded-none shadow"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Request Fitting Room</span>
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Horizontal Divider Line */}
        <div className="border-t border-luxury-gold-300/30 my-8"></div>

        {/* Closing Copyright block */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-center">
          <p className="font-poppins text-[10px] text-luxury-wine-800/60 font-light">
            © {new Date().getFullYear()} CLASSY PEACE DESIGNER. All Rights Reserved. Designed in New Delhi.
          </p>

          <p className="font-poppins text-[10px] text-luxury-wine-800/60 font-light flex items-center justify-center">
            Crafted with <Heart className="w-3 h-3 text-luxury-wine-600 mx-1 fill-luxury-wine-600" /> for Elegant Celebrations
          </p>

          <button 
            onClick={scrollToTop}
            className="flex items-center space-x-1 font-poppins text-[10px] uppercase font-bold tracking-widest text-luxury-gold-600 hover:text-luxury-wine-600 transition-colors focus:outline-none"
            aria-label="Back to top"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3 h-3" />
          </button>
        </div>

      </div>
    </footer>
  );
}
