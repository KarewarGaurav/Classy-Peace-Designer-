import React, { useState } from 'react';
import { Eye, Check, ChevronRight } from 'lucide-react';
import lehengaImg from '../assets/lehenga-collection.png';
import menswearImg from '../assets/bespoke-menswear.png';
import velvetBrocadeImg from '../assets/velvet-silk-brocade.png';
import katanJamawarImg from '../assets/pure-katan-silk-jamawar.png';

const showcaseData = {
  bridal: {
    category: "Bridal Couture",
    title: "The Rajkumari Lehenga",
    subtitle: "A Masterpiece of Velvet & Gold",
    mainImage: lehengaImg,
    fabricImage: velvetBrocadeImg,
    fabricName: "Velvet Silk Brocade",
    fabricStory: "Sourced from the finest weaving centers of Banaras, our bridal velvet features double-woven pure silk backing. Hand-embroidered over 420 hours using pure gold metallic threads, seed pearls, and glass zardozi beads.",
    hotspots: [
      { top: "20%", left: "50%", title: "Gold Zardozi Embroidery", text: "Stitched using gold-plated metallic wires (Dabka) for royal sheen." },
      { top: "50%", left: "35%", title: "Hand-pleated Tulle Flare", text: "Underlaid with premium crinoline for a dramatic, elegant ballroom volume." },
      { top: "75%", left: "55%", title: "Bespoke Belt Customization", text: "Detailed with personalized monogram letters crafted in custom gold wire." }
    ],
    details: [
      "Custom dyed in deep royal crimson wine",
      "Features over 10,000 hand-sewn micro pearls",
      "Finished with hand-braided velvet latkan tassels",
      "Lightweight canvas construction for ease of movement"
    ]
  },
  menswear: {
    category: "Menswear Bespoke",
    title: "The Maharaja Sherwani",
    subtitle: "Majestic Groom Silhouette",
    mainImage: menswearImg,
    fabricImage: katanJamawarImg,
    fabricName: "Pure Katan Silk Jamawar",
    fabricStory: "Woven using historic motifs, our Jamawar silk is structured around an internal horsehair canvas lining. Hand-tailored in our Delhi studio for absolute rotation freedom and a military-like crisp form.",
    hotspots: [
      { top: "20%", left: "50%", title: "Generational Pad Stitching", text: "Crafted internally to ensure the front chest remains crisp, flat, and masculine." },
      { top: "45%", left: "38%", title: "Genuine Gold-Polished Buttons", text: "Hand-embossed brass buttons bearing the 'PD' signature crest." },
      { top: "72%", left: "52%", title: "Bespoke Curved Collar", text: "Engineered collar height to prevent rubbing against the jawline while giving high posture." }
    ],
    details: [
      "Woven using 24k gold threads in the jacquard patterns",
      "Breathable pure cotton-viscose interior linings",
      "Engineered sleeves for high arm movement comfort",
      "Accompanied by custom matching silk stoles & safa turbans"
    ]
  }
};

export default function CoutureShowcase() {
  const [activeTab, setActiveTab] = useState('menswear');
  const [activeHotspot, setActiveHotspot] = useState(null);
  const data = showcaseData[activeTab];

  return (
    <section id="menswear" className="py-16 sm:py-24 bg-luxury-beige-50 border-t border-luxury-gold-300/10 overflow-hidden">
      <div id="bridal" className="absolute" style={{ marginTop: '-80px' }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header + Tabs */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 sm:mb-16 gap-6 sm:gap-8">
          <div className="space-y-3 sm:space-y-4">
            <span className="font-poppins text-xs font-bold uppercase tracking-[0.35em] text-luxury-gold-600 block">EDITORIAL EXCELLENCE</span>
            <h2 className="font-cormorant text-3xl sm:text-4xl lg:text-5xl font-bold tracking-wide text-luxury-wine-700">
              Featured Couture Showcases
            </h2>
            <div className="w-16 h-[2px] bg-luxury-gold-300"></div>
          </div>

          <div className="flex bg-luxury-cream-50 p-1 border border-luxury-gold-300/20 w-full md:w-auto">
            {['menswear', 'bridal'].map((tab) => (
              <button
                key={tab}
                onClick={() => { setActiveTab(tab); setActiveHotspot(null); }}
                className={`flex-1 md:flex-none px-5 sm:px-8 py-3 font-poppins text-xs font-bold uppercase tracking-widest transition-all duration-300 ${
                  activeTab === tab ? 'bg-luxury-wine-600 text-white shadow-md' : 'text-luxury-wine-800 hover:text-luxury-gold-600 hover:bg-luxury-beige-100'
                }`}
              >
                {tab === 'menswear' ? 'Menswear Bespoke' : 'Bridal Couture'}
              </button>
            ))}
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-start">

          {/* Main Image with Hotspots */}
          <div className="relative border border-luxury-gold-300/30 p-2 bg-luxury-cream-50 overflow-hidden group">
            <img
              src={data.mainImage}
              alt={data.title}
              className="w-full h-64 sm:h-96 lg:h-[550px] object-cover object-center transform transition-transform duration-700 group-hover:scale-105"
            />
            {data.hotspots.map((spot, idx) => (
              <div key={idx} className="absolute" style={{ top: spot.top, left: spot.left }}>
                <button
                  onClick={() => setActiveHotspot(activeHotspot === idx ? null : idx)}
                  className="w-7 h-7 flex items-center justify-center bg-luxury-wine-600 border border-luxury-gold-300 rounded-full text-white hover:bg-luxury-gold-300 hover:text-luxury-wine-800 hover:scale-110 shadow-lg animate-pulse transition-all"
                >
                  <Eye className="w-3 h-3" />
                </button>
                {activeHotspot === idx && (
                  <div className="absolute left-8 -top-6 w-52 bg-luxury-cream-50 border border-luxury-gold-300 p-3 shadow-xl z-30">
                    <h4 className="font-cormorant text-sm font-bold text-luxury-wine-800">{spot.title}</h4>
                    <p className="font-poppins text-[10px] text-luxury-wine-800/80 mt-1 leading-relaxed">{spot.text}</p>
                  </div>
                )}
              </div>
            ))}
            <div className="absolute bottom-4 left-4 bg-luxury-wine-800/90 text-luxury-cream-50 px-3 py-1.5 text-[9px] font-poppins tracking-[0.2em] uppercase">
              Interactive Detail View
            </div>
          </div>

          {/* Details Panel */}
          <div className="flex flex-col space-y-6 sm:space-y-8">
            <div className="space-y-3">
              <span className="font-poppins text-[10px] font-bold tracking-[0.3em] text-luxury-gold-500 uppercase">{data.category} Spotlight</span>
              <h3 className="font-cormorant text-2xl sm:text-4xl font-bold tracking-wide text-luxury-wine-800">{data.title}</h3>
              <p className="font-playfair text-base sm:text-lg text-luxury-gold-600 italic">{data.subtitle}</p>
              <div className="w-12 h-[1px] bg-luxury-gold-300"></div>
            </div>

            {/* Fabric Closeup */}
            <div className="flex gap-4 p-4 sm:p-6 bg-luxury-cream-50 border border-luxury-gold-300/25">
              <div className="w-28 h-24 flex-shrink-0 overflow-hidden border border-luxury-gold-300/20">
                <img src={data.fabricImage} alt={data.fabricName} className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
              </div>
              <div>
                <h4 className="font-cormorant text-sm font-bold text-luxury-wine-800">Weave: {data.fabricName}</h4>
                <p className="font-poppins text-[11px] text-luxury-wine-800/75 leading-relaxed font-light mt-1">{data.fabricStory}</p>
              </div>
            </div>

            {/* Spec List */}
            <div className="space-y-2">
              <h4 className="font-cormorant text-lg font-bold tracking-wider text-luxury-wine-800">Garment Highlights</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {data.details.map((detail, idx) => (
                  <div key={idx} className="flex items-start space-x-2">
                    <Check className="w-4 h-4 text-luxury-gold-500 flex-shrink-0 mt-0.5" />
                    <span className="font-poppins text-xs text-luxury-wine-800/80 font-light">{detail}</span>
                  </div>
                ))}
              </div>
            </div>

            <a href="#booking" className="py-3 sm:py-4 bg-luxury-wine-600 text-white text-center font-poppins text-xs font-bold uppercase tracking-widest hover:bg-luxury-wine-700 transition-colors flex items-center justify-center space-x-2">
              <span>Request Custom Dress Fitting</span>
              <ChevronRight className="w-4 h-4 text-luxury-gold-300" />
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
