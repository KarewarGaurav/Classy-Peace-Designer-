import React from 'react';
import { Sparkles, ShieldCheck, HeartHandshake } from 'lucide-react';
import boutiqueImg from '../assets/designer-boutique-work.png';

export default function AboutAtelier() {
  const brandPillars = [
    {
      icon: <Sparkles className="w-5 h-5 text-luxury-gold-400" />,
      title: "Master Craftsmanship",
      desc: "Every sherwani and lehenga is hand-embroidered by generational artisans using traditional zardozi, dabka, and pearl embroidery."
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-luxury-gold-400" />,
      title: "Premium Bespoke Fittings",
      desc: "Our rigorous boutique measurement protocols ensure a custom garment silhouette that flows like a second skin, molded to your form."
    },
    {
      icon: <HeartHandshake className="w-5 h-5 text-luxury-gold-400" />,
      title: "Boutique Consultations",
      desc: "Experience dedicated stylist guidance in Delhi. We curate custom textures, silhouettes, and jewellery coordination for wedding celebrations."
    }
  ];

  return (
    <section id="about" className="py-16 sm:py-24 bg-luxury-beige-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">

          {/* Visual Column */}
          <div className="lg:col-span-5 relative">
            {/* Decorative frame — hidden on mobile to avoid overflow */}
            <div className="hidden lg:block absolute -top-5 -left-5 w-full h-full border border-luxury-gold-300/40 z-0 pointer-events-none"></div>

            <div className="relative z-10 border border-luxury-gold-300/30 p-2 bg-luxury-cream-50">
              <img
                src={boutiqueImg}
                alt="Designer Boutique Work - Premium Indian Zardozi Embroidery Craftsmanship"
                className="w-full h-64 sm:h-80 lg:h-[480px] object-cover object-center"
              />

              {/* PD Badge — repositioned to avoid overflow */}
              <div className="absolute bottom-4 right-4 lg:-bottom-8 lg:-right-8 w-36 lg:w-44 bg-luxury-wine-600/95 text-white p-4 lg:p-6 flex flex-col justify-center border border-luxury-gold-300/40 z-20">
                <span className="font-cormorant text-4xl lg:text-5xl font-bold text-luxury-gold-300">PD</span>
                <span className="font-poppins text-[8px] uppercase tracking-[0.2em] mt-1 lg:mt-2 font-medium">Classy Peace Designer</span>
                <span className="font-poppins text-[7px] uppercase tracking-wider text-luxury-gold-200 mt-0.5">Est. New Delhi</span>
              </div>
            </div>
          </div>

          {/* Narrative Column */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8 mt-6 lg:mt-0">
            <div className="space-y-3 sm:space-y-4">
              <span className="font-poppins text-xs font-bold uppercase tracking-[0.3em] text-luxury-gold-600 block">
                DELHI'S LUXURY COUTURE HOUSE
              </span>
              <h2 className="font-cormorant text-2xl sm:text-4xl lg:text-5xl font-bold tracking-wide text-luxury-wine-700 leading-tight">
                Crafting Legacies of Style & Heritage
              </h2>
              <div className="w-16 h-[2px] bg-luxury-gold-300"></div>
            </div>

            <p className="font-poppins text-xs sm:text-sm text-luxury-wine-800/80 leading-relaxed font-light">
              Nestled in the heart of Delhi's high-fashion shopping center at Central Market, Lajpat Nagar-II,
              <strong> Classy Peace Designer</strong> is a sanctuary of bespoke ethnic elegance. We specialize in curating masterfully crafted designer Sherwanis, exquisite Bridal and Non-Bridal Lehengas, bespoke menswear suits, and comprehensive boutique stitching.
            </p>

            <p className="font-poppins text-xs sm:text-sm text-luxury-wine-800/80 leading-relaxed font-light">
              Whether you choose to buy custom couture designed from scratch or select from our ultra-premium wedding rental collections, each piece reflects our commitment to noble textiles, flawless drape, and perfect fittings.
            </p>

            <div className="grid grid-cols-1 gap-4 sm:gap-6 pt-2">
              {brandPillars.map((pillar, index) => (
                <div key={index} className="flex gap-3 sm:gap-4 p-4 sm:p-5 bg-luxury-cream-50/75 border border-luxury-gold-200/20 group hover:bg-luxury-cream-50 hover:border-luxury-gold-300/40 transition-all duration-300">
                  <div className="flex-shrink-0 mt-1 p-2 bg-luxury-wine-50 group-hover:bg-luxury-wine-500/10 transition-colors">
                    {pillar.icon}
                  </div>
                  <div>
                    <h3 className="font-cormorant text-base sm:text-lg font-bold tracking-wider text-luxury-wine-800">
                      {pillar.title}
                    </h3>
                    <p className="font-poppins text-xs text-luxury-wine-800/70 leading-relaxed mt-1 font-light">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
