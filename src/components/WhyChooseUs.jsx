import React from 'react';
import { Scissors, Gem, Award, Users, Layers, Sparkles } from 'lucide-react';

const reasons = [
  {
    icon: <Scissors className="w-6 h-6 text-luxury-gold-400" />,
    title: "Custom Tailoring",
    desc: "Every cut is drafted from scratch to align with your personal body posture and measurements."
  },
  {
    icon: <Gem className="w-6 h-6 text-luxury-gold-400" />,
    title: "Luxury Fabrics",
    desc: "We source authentic Banarasi silks, Italian woolen suitings, and royal drapes directly from verified heritage weavers."
  },
  {
    icon: <Award className="w-6 h-6 text-luxury-gold-400" />,
    title: "Perfect Fittings",
    desc: "Rigorous trial sessions and custom shaping algorithms guarantee a breathtaking silhouette that maximizes comfort."
  },
  {
    icon: <Users className="w-6 h-6 text-luxury-gold-400" />,
    title: "Wedding Expertise",
    desc: "With over a decade styling high-society Delhi weddings, we understand visual theme layouts and coordination."
  },
  {
    icon: <Layers className="w-6 h-6 text-luxury-gold-400" />,
    title: "Boutique Craftsmanship",
    desc: "We maintain micro-level quality control. Every button shank, inner canvas stitch, and lining hem is finished meticulously."
  },
  {
    icon: <Sparkles className="w-6 h-6 text-luxury-gold-400" />,
    title: "Premium Styling",
    desc: "A holistic outfit consultation matching drapes with jewelry, turbans, matching footwear, and pocket details."
  }
];

export default function WhyChooseUs() {
  return (
    <section className="py-16 sm:py-24 bg-luxury-beige-100 relative silk-overlay">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-20 space-y-3 sm:space-y-4">
          <span className="font-poppins text-xs font-bold uppercase tracking-[0.35em] text-luxury-gold-600">
            THE ATELIER TRADITION
          </span>
          <h2 className="font-cormorant text-3xl sm:text-5xl font-bold tracking-wide text-luxury-wine-700">
            Why Classy Peace Designer
          </h2>
          <div className="w-16 h-[2px] bg-luxury-gold-300 mx-auto mt-4"></div>
          <p className="font-poppins text-xs text-luxury-wine-800/70 font-light leading-relaxed">
            Our commitment is to bring true luxury to your special occasions with high-fashion credentials, absolute material integrity, and signature Delhi style.
          </p>
        </div>

        {/* Reason Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8">
          {reasons.map((item, index) => (
            <div 
              key={index}
              className="bg-luxury-cream-50 border border-luxury-gold-300/20 p-6 sm:p-8 flex flex-col items-center text-center space-y-4 relative group hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
            >
              {/* Outer Golden Accents Frame on Card Hover */}
              <div className="absolute inset-2 border border-transparent group-hover:border-luxury-gold-300/35 transition-all duration-500 pointer-events-none"></div>
              
              {/* Icon Container */}
              <div className="w-14 h-14 bg-luxury-wine-50 flex items-center justify-center border border-luxury-gold-300/20 group-hover:bg-luxury-wine-500/10 transition-colors">
                {item.icon}
              </div>

              {/* Title */}
              <h3 className="font-cormorant text-xl font-bold tracking-wider text-luxury-wine-800">
                {item.title}
              </h3>

              {/* Decorative line separator */}
              <div className="w-8 h-[1px] bg-luxury-gold-200"></div>

              {/* Description */}
              <p className="font-poppins text-xs text-luxury-wine-800/70 leading-relaxed font-light">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
