import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Calendar } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1280) {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const menuItems = [
    { name: 'Home', href: '#home' },
    { name: 'Collections', href: '#collections' },
    { name: 'Menswear', href: '#menswear' },
    { name: 'Bridal Couture', href: '#bridal' },
    { name: 'About', href: '#about' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' }
  ];

  const handleScrollTo = (e, id) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const targetElement = document.getElementById(id.replace('#', ''));
    if (targetElement) {
      const offset = 80; // height of sticky navbar
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
      isScrolled 
        ? 'bg-luxury-cream-50/95 backdrop-blur-md shadow-md border-b border-luxury-gold-200/30 py-3' 
        : 'bg-gradient-to-b from-black/40 to-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 2xl:px-8">
        <div className="flex justify-between items-center">
          {/* Logo & Brand Name */}
          <a 
            href="#home" 
            onClick={(e) => handleScrollTo(e, '#home')}
            className="flex min-w-0 items-center space-x-2 sm:space-x-3 group cursor-pointer px-2 py-1.5 sm:px-2.5 sm:py-2 transition-all duration-300 max-w-[240px] sm:max-w-[300px] 2xl:max-w-none"
          >
            <div className="relative w-9 h-9 sm:w-10 sm:h-10 md:w-12 md:h-12 overflow-hidden rounded-full border border-luxury-gold-300/60 bg-white flex items-center justify-center p-0.5 shadow-sm group-hover:border-luxury-gold-300 transition-all duration-300">
              <img 
                src="/logo.png" 
                alt="PD Monogram" 
                className="w-full h-full object-contain rounded-full contrast-125 saturate-125 transform group-hover:scale-110 transition-transform duration-500" 
              />
            </div>
            <div className="flex min-w-0 flex-col">
              <span className={`truncate font-cormorant font-bold uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[11px] sm:text-sm md:text-base leading-none transition-colors duration-300 ${
                isScrolled ? 'text-luxury-wine-600' : 'text-white'
              } ${!isScrolled ? 'drop-shadow-[0_1px_2px_rgba(0,0,0,0.65)]' : ''}`}>
                CLASSY PEACE DESIGNER
              </span>
              <span className={`hidden 2xl:block font-poppins text-[8px] md:text-[9px] uppercase tracking-[0.26em] md:tracking-[0.35em] mt-1 font-medium transition-colors duration-300 ${
                isScrolled ? 'text-luxury-gold-600' : 'text-luxury-gold-200'
              } ${!isScrolled ? 'drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]' : ''}`}>
                COUTURE & BESPOKE
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden 2xl:flex items-center space-x-6">
            {menuItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={(e) => handleScrollTo(e, item.href)}
                className={`font-poppins text-[11px] font-semibold tracking-[0.12em] uppercase transition-all duration-300 hover:text-luxury-gold-500 relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-1/2 after:w-0 after:h-[1px] after:bg-luxury-gold-300 after:transition-all after:duration-300 hover:after:w-full hover:after:left-0 ${
                  isScrolled ? 'text-luxury-wine-700' : 'text-luxury-cream-50 hover:text-white'
                }`}
              >
                {item.name}
              </a>
            ))}
          </div>

          {/* Contact / Consultation CTA */}
          <div className="hidden 2xl:flex items-center space-x-3">
            <a 
              href="tel:9319484807"
              className={`flex items-center space-x-1.5 font-poppins text-[11px] tracking-wider font-semibold transition-colors duration-300 ${
                isScrolled ? 'text-luxury-wine-600 hover:text-luxury-gold-500' : 'text-luxury-cream-100 hover:text-white'
              }`}
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Call Us</span>
            </a>
            <a
              href="#booking"
              onClick={(e) => handleScrollTo(e, '#booking')}
              className={`px-4 py-2.5 rounded-none font-poppins text-xs font-bold uppercase tracking-[0.16em] border transition-all duration-500 flex items-center space-x-2 ${
                isScrolled 
                  ? 'bg-luxury-wine-600 border-luxury-wine-600 text-white hover:bg-luxury-wine-700 hover:border-luxury-wine-700 hover:shadow-lg' 
                  : 'bg-transparent border-luxury-gold-300 text-luxury-gold-100 hover:bg-luxury-gold-300 hover:text-luxury-wine-800'
              }`}
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book Atelier</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="2xl:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`p-1.5 focus:outline-none transition-colors duration-300 ${
                isScrolled ? 'text-luxury-wine-600 hover:text-luxury-gold-500' : 'text-white hover:text-luxury-gold-200'
              }`}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Fullscreen Overlay Menu */}
      <div className={`fixed inset-0 w-full h-screen bg-luxury-beige-50/98 backdrop-blur-lg z-40 flex flex-col justify-start items-center overflow-y-auto px-5 pt-20 pb-8 transition-all duration-500 2xl:hidden ${
        isMobileMenuOpen ? 'opacity-100 translate-y-0 visible' : 'opacity-0 -translate-y-10 invisible pointer-events-none'
      }`}>
        <button
          onClick={() => setIsMobileMenuOpen(false)}
          className="absolute top-5 right-5 text-luxury-wine-600 p-2 hover:text-luxury-gold-600 transition-colors"
          aria-label="Close menu"
        >
          <X className="w-8 h-8" />
        </button>

        {/* Monogram inside mobile menu */}
        <div className="mb-8 text-center flex flex-col items-center">
          <div className="w-16 h-16 rounded-full border border-luxury-gold-300/40 bg-luxury-cream-100 p-1 flex items-center justify-center mb-4 shadow-md">
            <img src="/logo.png" alt="PD Monogram" className="w-full h-full object-contain rounded-full" />
          </div>
          <h2 className="font-cormorant font-bold uppercase tracking-[0.18em] sm:tracking-[0.25em] text-base sm:text-lg text-luxury-wine-800">
            CLASSY PEACE DESIGNER
          </h2>
          <div className="w-12 h-[1px] bg-luxury-gold-300 mt-2"></div>
        </div>

        <div className="flex flex-col items-center space-y-5 mb-10">
          {menuItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={(e) => handleScrollTo(e, item.href)}
              className="font-poppins text-xs sm:text-sm font-bold tracking-[0.18em] sm:tracking-[0.2em] uppercase text-luxury-wine-800 hover:text-luxury-gold-600 transition-colors duration-300 py-1"
            >
              {item.name}
            </a>
          ))}
        </div>

        <div className="flex flex-col items-center space-y-4 px-6 w-full max-w-xs">
          <a
            href="tel:9319484807"
            className="w-full py-3 border border-luxury-wine-500 text-luxury-wine-800 text-center font-poppins text-xs font-bold uppercase tracking-widest flex items-center justify-center space-x-2 hover:bg-luxury-wine-50 transition-colors duration-300"
          >
            <Phone className="w-4 h-4" />
            <span>Call (+91 9319484807)</span>
          </a>
          <a
            href="#booking"
            onClick={(e) => handleScrollTo(e, '#booking')}
            className="w-full py-3 bg-luxury-wine-600 text-white text-center font-poppins text-xs font-bold uppercase tracking-widest flex items-center justify-center space-x-2 shadow-md hover:bg-luxury-wine-700 transition-colors duration-300"
          >
            <Calendar className="w-4 h-4" />
            <span>Request Consult</span>
          </a>
        </div>
      </div>
    </nav>
  );
}
