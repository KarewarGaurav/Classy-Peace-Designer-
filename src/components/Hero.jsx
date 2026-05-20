import React, { useState, useEffect } from 'react';
import { Calendar, ChevronDown, Compass } from 'lucide-react';

const heroSlides = [
  {
    image: '/hero-ethnic-couture-2.png',
    imageClass: 'object-[78%_center] sm:object-[74%_center] md:object-[70%_center] lg:object-[66%_center]',
    tagline: 'Royal Groom Collections',
    title: 'Designer Sherwanis & Lehengas',
    description: 'Celebrate your grand day with majestic outfits curated in rich wine silks, warm metallic gold, and meticulous zardozi craftsmanship.'
  },
  {
    image: '/hero-ethnic-couture-1.png',
    imageClass: 'object-[76%_center] sm:object-[72%_center] md:object-[68%_center] lg:object-[64%_center]',
    tagline: "Delhi's Premier Ethnic Label",
    title: 'Crafted For Elegant Celebrations',
    description: 'Experience bespoke luxury fitting and custom design consultation tailored to perfection for the contemporary Indian royalty.'
  },
  {
    image: '/hero-ethnic-couture-3.png',
    imageClass: 'object-[74%_center] sm:object-[70%_center] md:object-[66%_center] lg:object-[62%_center]',
    tagline: 'Bridal Couture House',
    title: 'Luxury Bespoke Fashion',
    description: 'Bespoke tailoring, royal silhouettes, and handcrafted lehengas designed for the modern Indian bride in Lajpat Nagar, Delhi.'
  }
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({ top: el.getBoundingClientRect().top + window.pageYOffset - 80, behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-[92svh] md:min-h-screen w-full overflow-hidden bg-black">
      {heroSlides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 w-full h-full transition-all duration-[1500ms] ease-in-out ${
            index === currentSlide ? 'opacity-62 scale-[1.03]' : 'opacity-0 scale-100'
          } transform`}
        >
          <img src={slide.image} alt={slide.title} className={`w-full h-full object-cover ${slide.imageClass}`} />
          <div className="absolute inset-0 bg-gradient-to-r from-black/72 via-black/44 to-black/22"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/64 via-black/26 to-black/18"></div>
        </div>
      ))}

      <div className="absolute inset-0 flex items-center z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-xl lg:max-w-3xl text-left pt-12 sm:pt-14 md:pt-10">
            <span className="font-poppins text-[10px] sm:text-xs font-bold tracking-[0.28em] sm:tracking-[0.4em] uppercase text-luxury-gold-300 mb-3 inline-block">
              {heroSlides[currentSlide].tagline}
            </span>
            <h1 className="font-cormorant text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-wide text-luxury-cream-50 leading-tight mb-4 sm:mb-6">
              {heroSlides[currentSlide].title}
            </h1>
            <p className="font-poppins text-xs sm:text-sm md:text-base text-luxury-cream-100/90 font-light leading-relaxed mb-7 sm:mb-10 max-w-lg">
              {heroSlides[currentSlide].description}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <button
                onClick={() => scrollToSection('booking')}
                className="px-6 sm:px-8 py-3 sm:py-4 bg-luxury-wine-600 border border-luxury-wine-600 text-white font-poppins text-xs font-bold uppercase tracking-widest hover:bg-luxury-wine-700 shadow-xl transition-all duration-500 flex items-center justify-center space-x-2"
              >
                <Calendar className="w-4 h-4 text-luxury-gold-300 flex-shrink-0" />
                <span>Book Consultation</span>
              </button>
              <button
                onClick={() => scrollToSection('collections')}
                className="px-6 sm:px-8 py-3 sm:py-4 bg-transparent border border-luxury-gold-300 text-luxury-gold-100 font-poppins text-xs font-bold uppercase tracking-widest hover:bg-luxury-gold-300 hover:text-luxury-wine-900 transition-all duration-500 flex items-center justify-center space-x-2"
              >
                <Compass className="w-4 h-4 flex-shrink-0" />
                <span>Explore Collection</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-16 sm:bottom-10 right-4 sm:right-8 z-20 flex space-x-2 sm:space-x-3">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-1.5 transition-all duration-500 ${index === currentSlide ? 'w-8 bg-luxury-gold-300' : 'w-2 bg-luxury-cream-50/50'}`}
            aria-label={`Slide ${index + 1}`}
          />
        ))}
      </div>

      <div className="absolute bottom-5 sm:bottom-8 left-1/2 -translate-x-1/2 z-20 animate-float">
        <button onClick={() => scrollToSection('collections')} className="flex flex-col items-center text-luxury-gold-200/80 hover:text-luxury-gold-300 transition-colors">
          <span className="font-poppins text-[9px] uppercase tracking-[0.3em] mb-1">Discover</span>
          <ChevronDown className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
}
