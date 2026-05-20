import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import sherwaniImg from '../assets/sherwani-collection.png';
import lehengaImg from '../assets/lehenga-collection.png';
import menswearImg from '../assets/bespoke-menswear.png';
import stylingImg from '../assets/bespoke-styling.png';
import weddingImg from '../assets/wedding-couture.png';
import rentalImg from '../assets/rental-collection.png';
import boutiqueImg from '../assets/designer-boutique-work.png';

const categories = [
  {
    id: 'sherwani',
    title: 'Sherwani Collection',
    image: sherwaniImg,
    desc: 'Royal groom sherwanis crafted in pure Banarasi silk, heavy zardozi, and hand-woven brocades.',
    buttonText: 'View Sherwanis'
  },
  {
    id: 'lehenga',
    title: 'Lehenga Collection',
    image: lehengaImg,
    desc: 'Grand bridal and non-bridal lehengas with intricate zari, mirror embroidery, and delicate tulle layers.',
    buttonText: 'View Lehengas'
  },
  {
    id: 'menswear',
    title: 'Bespoke Menswear',
    image: menswearImg,
    desc: 'Sharp bespoke suits, bandhgalas, tuxedos, and premium waistcoats with fine artisan finishing.',
    buttonText: 'View Menswear'
  },
  {
    id: 'bespoke',
    title: 'Bespoke Styling',
    image: stylingImg,
    desc: 'Individual styling consultations for complete wedding coordination, fabric selection, and Indian ethnic theme matching.',
    buttonText: 'Consult Stylist'
  },
  {
    id: 'wedding',
    title: 'Wedding Couture',
    image: weddingImg,
    desc: 'Grand royal Indian wedding trousseaus for brides and grooms, coordinated to absolute visual perfection.',
    buttonText: 'Explore Couture'
  },
  {
    id: 'rental',
    title: 'Rental Collection',
    image: rentalImg,
    desc: 'Wear high-end couture Indian fashion on your special day. Premium designer rentals with customized fittings.',
    buttonText: 'View Rentals'
  },
  {
    id: 'boutique',
    title: 'Designer Boutique Work',
    image: boutiqueImg,
    desc: 'Custom stitching, premium blouses, anarkalis, and traditional Indian suit customizations with hand embroidery.',
    buttonText: 'View Boutique Services'
  }
];

export default function Collections() {
  const handleScrollToBooking = () => {
    const el = document.getElementById('booking');
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.pageYOffset - 80, behavior: 'smooth' });
  };

  return (
    <section id="collections" className="py-16 sm:py-24 bg-luxury-cream-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-16 space-y-3 sm:space-y-4">
          <span className="font-poppins text-xs font-bold uppercase tracking-[0.35em] text-luxury-gold-600">
            OUR PRESTIGIOUS RANGES
          </span>
          <h2 className="font-cormorant text-3xl sm:text-4xl lg:text-5xl font-bold tracking-wide text-luxury-wine-700">
            Curated Collections & Atelier Services
          </h2>
          <div className="w-16 h-[2px] bg-luxury-gold-300 mx-auto"></div>
          <p className="font-poppins text-xs text-luxury-wine-800/70 font-light leading-relaxed">
            We cater to bespoke creation as well as high-fashion boutique rentals, customized under the personal supervision of our lead designer.
          </p>
        </div>

        {/* Top Row: 3 Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {categories.slice(0, 3).map((category) => (
            <div key={category.id} className="bg-luxury-beige-100 border border-luxury-gold-300/20 group overflow-hidden flex flex-col transition-all duration-500 hover:-translate-y-1 hover:shadow-xl">
              <div className="h-56 sm:h-64 overflow-hidden relative">
                <img
                  src={category.image}
                  alt={category.title}
                  className="w-full h-full object-cover object-center transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-luxury-wine-800/40 via-transparent to-transparent"></div>
              </div>
              <div className="p-5 sm:p-6 flex flex-col flex-grow justify-between space-y-3 sm:space-y-4">
                <div className="space-y-2">
                  <h3 className="font-cormorant text-xl sm:text-2xl font-bold tracking-wide text-luxury-wine-800 group-hover:text-luxury-gold-500 transition-colors">
                    {category.title}
                  </h3>
                  <p className="font-poppins text-xs text-luxury-wine-800/75 leading-relaxed font-light">
                    {category.desc}
                  </p>
                </div>
                <button
                  onClick={handleScrollToBooking}
                  className="w-full py-2.5 sm:py-3 bg-transparent border border-luxury-wine-600 text-luxury-wine-700 hover:bg-luxury-wine-600 hover:text-white font-poppins text-[10px] font-bold uppercase tracking-widest flex items-center justify-center space-x-1.5 transition-all duration-300"
                >
                  <span>{category.buttonText}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Middle Row: 2 Wide Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mt-6 sm:mt-8">
          {categories.slice(3, 5).map((category) => (
            <div key={category.id} className="bg-luxury-beige-100 border border-luxury-gold-300/20 group overflow-hidden flex flex-col sm:flex-row transition-all duration-500 hover:-translate-y-1 hover:shadow-xl">
              <div className="w-full sm:w-2/5 h-48 sm:h-auto overflow-hidden relative flex-shrink-0">
                <img
                  src={category.image}
                  alt={category.title}
                  className="w-full h-full object-cover object-center transform group-hover:scale-[1.08] transition-transform duration-700"
                />
              </div>
              <div className="p-6 sm:p-8 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <span className="font-poppins text-[9px] font-bold uppercase tracking-[0.3em] text-luxury-gold-600 block">Atelier Feature</span>
                  <h3 className="font-cormorant text-xl sm:text-2xl font-bold tracking-wide text-luxury-wine-800">{category.title}</h3>
                  <p className="font-poppins text-xs text-luxury-wine-800/75 leading-relaxed font-light">{category.desc}</p>
                </div>
                <button onClick={handleScrollToBooking} className="self-start py-2.5 px-5 bg-transparent border border-luxury-wine-600 text-luxury-wine-700 hover:bg-luxury-wine-600 hover:text-white font-poppins text-[10px] font-bold uppercase tracking-widest flex items-center space-x-1.5 transition-all duration-300">
                  <span>{category.buttonText}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Row: 2 Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mt-6 sm:mt-8">
          {categories.slice(5, 7).map((category) => (
            <div key={category.id} className="bg-luxury-beige-100 border border-luxury-gold-300/20 group overflow-hidden flex flex-col sm:flex-row transition-all duration-500 hover:-translate-y-1 hover:shadow-xl">
              <div className="w-full sm:w-2/5 h-48 sm:h-auto overflow-hidden relative flex-shrink-0">
                <img
                  src={category.image}
                  alt={category.title}
                  className="w-full h-full object-cover object-center transform group-hover:scale-[1.08] transition-transform duration-700"
                />
              </div>
              <div className="p-6 sm:p-8 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <span className="font-poppins text-[9px] font-bold uppercase tracking-[0.3em] text-luxury-gold-600 block">Delhi Specialty</span>
                  <h3 className="font-cormorant text-xl sm:text-2xl font-bold tracking-wide text-luxury-wine-800">{category.title}</h3>
                  <p className="font-poppins text-xs text-luxury-wine-800/75 leading-relaxed font-light">{category.desc}</p>
                </div>
                <button onClick={handleScrollToBooking} className="self-start py-2.5 px-5 bg-transparent border border-luxury-wine-600 text-luxury-wine-700 hover:bg-luxury-wine-600 hover:text-white font-poppins text-[10px] font-bold uppercase tracking-widest flex items-center space-x-1.5 transition-all duration-300">
                  <span>{category.buttonText}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
