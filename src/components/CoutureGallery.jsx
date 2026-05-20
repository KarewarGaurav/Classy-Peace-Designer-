import React, { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import lehengaImg from '../assets/lehenga-collection.png';
import weddingImg from '../assets/wedding-couture.png';
import menswearImg from '../assets/bespoke-menswear.png';
import boutiqueImg from '../assets/designer-boutique-work.png';
import katanJamawarImg from '../assets/pure-katan-silk-jamawar.png';
import sherwaniImg from '../assets/sherwani-collection.png';
import velvetBrocadeImg from '../assets/velvet-silk-brocade.png';
import stylingImg from '../assets/bespoke-styling.png';
import rentalImg from '../assets/rental-collection.png';

const galleryImages = [
  {
    src: lehengaImg,
    title: 'Indian Bridal Lehenga',
    category: 'Lehenga Collection'
  },
  {
    src: weddingImg,
    title: 'Royal Indian Wedding',
    category: 'Wedding Couture'
  },
  {
    src: menswearImg,
    title: 'Bespoke Menswear',
    category: 'Bespoke Menswear'
  },
  {
    src: boutiqueImg,
    title: 'Zardozi Embroidery Closeup',
    category: 'Designer Boutique Work'
  },
  {
    src: katanJamawarImg,
    title: 'Pure Katan Silk Jamawar',
    category: 'Weave: Pure Katan Silk Jamawar'
  },
  {
    src: sherwaniImg,
    title: 'Royal Groom Sherwani',
    category: 'Sherwani Collection'
  },
  {
    src: velvetBrocadeImg,
    title: 'Velvet Silk Brocade',
    category: 'Weave: Velvet Silk Brocade'
  },
  {
    src: stylingImg,
    title: 'Boutique Styling Session',
    category: 'Bespoke Styling'
  },
  {
    src: rentalImg,
    title: 'Rental Couture Showroom',
    category: 'Rental Collection'
  }
];

export default function CoutureGallery() {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (lightboxIndex === null) return;
      if (e.key === 'ArrowRight') setLightboxIndex((p) => (p + 1) % galleryImages.length);
      if (e.key === 'ArrowLeft') setLightboxIndex((p) => (p - 1 + galleryImages.length) % galleryImages.length);
      if (e.key === 'Escape') { setLightboxIndex(null); document.body.style.overflow = ''; }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex]);

  const open = (i) => { setLightboxIndex(i); document.body.style.overflow = 'hidden'; };
  const close = () => { setLightboxIndex(null); document.body.style.overflow = ''; };
  const next = () => setLightboxIndex((p) => (p + 1) % galleryImages.length);
  const prev = () => setLightboxIndex((p) => (p - 1 + galleryImages.length) % galleryImages.length);

  return (
    <section id="gallery" className="py-16 sm:py-24 bg-luxury-cream-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-16 space-y-3 sm:space-y-4">
          <span className="font-poppins text-xs font-bold uppercase tracking-[0.35em] text-luxury-gold-600">VISUAL STORYTELLING</span>
          <h2 className="font-cormorant text-3xl sm:text-4xl lg:text-5xl font-bold tracking-wide text-luxury-wine-700">
            Our Couture Lookbook Gallery
          </h2>
          <div className="w-16 h-[2px] bg-luxury-gold-300 mx-auto"></div>
          <p className="font-poppins text-xs text-luxury-wine-800/70 font-light leading-relaxed">
            Witness the intricate motifs, premium fits, and luxurious bridal and menswear collections crafted in our Delhi studio.
          </p>
        </div>

        {/* Masonry Gallery */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 sm:gap-6 space-y-5 sm:space-y-6">
          {galleryImages.map((img, index) => (
            <div
              key={index}
              className="break-inside-avoid relative overflow-hidden bg-luxury-beige-100 border border-luxury-gold-300/20 p-1.5 sm:p-2 group cursor-pointer hover:border-luxury-gold-300 transition-all duration-500"
              onClick={() => open(index)}
            >
              <img
                src={img.src}
                alt={img.title}
                loading="lazy"
                className="w-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-luxury-wine-800/65 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center items-center p-4 text-center">
                <Maximize2 className="w-7 h-7 text-luxury-gold-300 mb-2" />
                <span className="font-poppins text-[9px] text-luxury-gold-200 tracking-widest uppercase">{img.category}</span>
                <h3 className="font-cormorant text-lg font-bold text-white mt-1">{img.title}</h3>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox */}
        {lightboxIndex !== null && (
          <div className="fixed inset-0 w-full h-full bg-black/96 z-[100] flex flex-col justify-center items-center p-4">
            <button onClick={close} className="absolute top-4 right-4 text-white/70 hover:text-white p-2" aria-label="Close">
              <X className="w-7 h-7" />
            </button>

            <div className="relative w-full max-w-3xl flex items-center justify-center" style={{ maxHeight: '75vh' }}>
              <button onClick={prev} className="absolute -left-4 sm:-left-12 text-white/70 hover:text-white p-2" aria-label="Previous">
                <ChevronLeft className="w-9 h-9" />
              </button>

              <img
                src={galleryImages[lightboxIndex].src}
                alt={galleryImages[lightboxIndex].title}
                className="max-w-full max-h-[70vh] object-contain border border-luxury-gold-300/30"
              />

              <button onClick={next} className="absolute -right-4 sm:-right-12 text-white/70 hover:text-white p-2" aria-label="Next">
                <ChevronRight className="w-9 h-9" />
              </button>
            </div>

            <div className="text-center mt-4 space-y-1">
              <span className="font-poppins text-[9px] uppercase tracking-[0.25em] text-luxury-gold-300">{galleryImages[lightboxIndex].category}</span>
              <h3 className="font-cormorant text-xl text-white font-medium">{galleryImages[lightboxIndex].title}</h3>
              <p className="font-poppins text-[10px] text-white/40">{lightboxIndex + 1} / {galleryImages.length}</p>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
