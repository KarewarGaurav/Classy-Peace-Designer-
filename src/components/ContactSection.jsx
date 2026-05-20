import React from 'react';
import { MapPin, Phone, Mail, Clock, ArrowRight } from 'lucide-react';

const InstaIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
);

const instagramMockFeed = [
  { src: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=400&auto=format&fit=crop', handle: '@classy_peace_designer_official' },
  { src: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=400&auto=format&fit=crop', handle: '@classy_menswear_bespoke' },
  { src: 'https://images.unsplash.com/photo-1607190074257-dd4b7af0309f?q=80&w=400&auto=format&fit=crop', handle: '@classy_peace_designer_official' },
  { src: 'https://images.unsplash.com/photo-1582201942988-13e60e4556ee?q=80&w=400&auto=format&fit=crop', handle: '@classy_menswear_bespoke' }
];

export default function ContactSection() {
  return (
    <section id="contact" className="py-16 sm:py-24 bg-luxury-beige-100 border-t border-luxury-gold-300/10 relative silk-overlay">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-16 space-y-4">
          <span className="font-poppins text-xs font-bold uppercase tracking-[0.35em] text-luxury-gold-600">
            VISIT THE ATELIER
          </span>
          <h2 className="font-cormorant text-3xl sm:text-5xl font-bold tracking-wide text-luxury-wine-700">
            Contact & Directions
          </h2>
          <div className="w-16 h-[2px] bg-luxury-gold-300 mx-auto mt-4"></div>
          <p className="font-poppins text-xs text-luxury-wine-800/70 font-light leading-relaxed">
            Walk into our Delhi flagship showroom in Central Market or reach out via our direct telephone lines for instant coordination.
          </p>
        </div>

        {/* Contact Grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-stretch mb-12 sm:mb-16">
          
          {/* Contact Details (Lg: 5-Span) */}
          <div className="lg:col-span-5 space-y-8 flex flex-col justify-between">
            
            {/* Address box */}
            <div className="bg-luxury-cream-50 border border-luxury-gold-300/20 p-5 sm:p-8 space-y-5">
              <div className="flex items-start space-x-4">
                <div className="p-2.5 bg-luxury-wine-50 text-luxury-wine-600 border border-luxury-gold-300/20">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-cormorant text-lg font-bold text-luxury-wine-800 tracking-wider">Atelier Address</h4>
                  <p className="font-poppins text-xs text-luxury-wine-800/80 font-light leading-relaxed mt-2">
                    E-17, Ground Floor,<br />
                    Central Market, Lajpat Nagar-II,<br />
                    New Delhi - 110024
                  </p>
                  <a 
                    href="https://maps.google.com/?q=E-17+Central+Market+Lajpat+Nagar+II+New+Delhi" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-luxury-gold-600 hover:text-luxury-wine-600 font-poppins text-[10px] uppercase font-bold tracking-widest mt-3 transition-colors"
                  >
                    <span>Get GPS Directions</span>
                    <ArrowRight className="w-3 h-3 ml-1" />
                  </a>
                </div>
              </div>
            </div>

            {/* Calling Lines box */}
            <div className="bg-luxury-cream-50 border border-luxury-gold-300/20 p-5 sm:p-8 space-y-4">
              <div className="flex items-start space-x-4">
                <div className="p-2.5 bg-luxury-wine-50 text-luxury-wine-600 border border-luxury-gold-300/20">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="space-y-3 w-full">
                  <h4 className="font-cormorant text-lg font-bold text-luxury-wine-800 tracking-wider">Showroom Hotline</h4>
                  <div className="space-y-1.5 font-poppins text-xs font-semibold text-luxury-wine-800">
                    <a href="tel:9319484807" className="block hover:text-luxury-gold-500 transition-colors">📱 +91 9319484807 (Consultations)</a>
                    <a href="tel:9899122332" className="block hover:text-luxury-gold-500 transition-colors">📱 +91 9899122332 (Menswear)</a>
                    <a href="tel:9266975747" className="block hover:text-luxury-gold-500 transition-colors">📱 +91 9266975747 (Bespoke Work)</a>
                  </div>
                </div>
              </div>
            </div>

            {/* Email Box */}
            <div className="bg-luxury-cream-50 border border-luxury-gold-300/20 p-5 sm:p-8 space-y-4">
              <div className="flex items-start space-x-4">
                <div className="p-2.5 bg-luxury-wine-50 text-luxury-wine-600 border border-luxury-gold-300/20">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-cormorant text-lg font-bold text-luxury-wine-800 tracking-wider">Email Inquiries</h4>
                  <a 
                    href="mailto:peacedesigner786@gmail.com" 
                    className="font-poppins text-xs text-luxury-wine-800 hover:text-luxury-gold-500 font-medium block mt-2 transition-colors"
                  >
                    peacedesigner786@gmail.com
                  </a>
                </div>
              </div>
            </div>

          </div>

          {/* Google Map Frame (Lg: 7-Span) */}
          <div className="lg:col-span-7 border border-luxury-gold-300/30 p-2.5 bg-luxury-cream-50 min-h-[320px] sm:min-h-[440px]">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3503.7144883492823!2d77.2407639150813!3d28.578335882439167!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d1933c0000001%3A0x67dbb1f486d38eef!2sCentral%20Market%2C%20Lajpat%20Nagar%20II%2C%20Lajpat%20Nagar%2C%20New%20Delhi%2C%20Delhi%20110024!5e0!3m2!1sen!2sin!4v1655000000000!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0, minHeight: '320px' }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Classy Peace Designer Delhi Location Map"
            ></iframe>
          </div>

        </div>

        {/* Instagram Visual Showcase Block */}
        <div className="border-t border-luxury-gold-300/25 pt-10 sm:pt-16">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
            <div>
              <span className="font-poppins text-[10px] font-bold tracking-[0.25em] text-luxury-gold-600 uppercase block">Follow Our Journeys</span>
              <h3 className="font-cormorant text-2xl sm:text-3xl font-bold text-luxury-wine-800 mt-1">Our Digital Atelier Feed</h3>
            </div>
            
            <div className="flex flex-col sm:flex-row flex-wrap gap-2 sm:gap-4 w-full md:w-auto">
              <a 
                href="https://instagram.com/classy_peace_designer_official" 
                target="_blank" 
                rel="noopener noreferrer"
                className="font-poppins text-xs font-bold text-luxury-wine-800 hover:text-luxury-gold-600 transition-colors flex items-center space-x-1.5 break-all"
              >
                                <InstaIcon className="w-4 h-4 text-pink-600" />
                <span>@classy_peace_designer_official</span>
              </a>
              <a 
                href="https://instagram.com/classy_menswear_bespoke" 
                target="_blank" 
                rel="noopener noreferrer"
                className="font-poppins text-xs font-bold text-luxury-wine-800 hover:text-luxury-gold-600 transition-colors flex items-center space-x-1.5 break-all"
              >
                                <InstaIcon className="w-4 h-4 text-pink-600" />
                <span>@classy_menswear_bespoke</span>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {instagramMockFeed.map((post, idx) => (
              <a 
                key={idx}
                href={`https://instagram.com/${post.handle.replace('@', '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative overflow-hidden border border-luxury-gold-300/20 p-1.5 bg-luxury-cream-50 shadow-sm"
              >
                <div className="h-48 sm:h-60 overflow-hidden relative">
                  <img 
                    src={post.src} 
                    alt={`Instagram Post ${idx + 1}`} 
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500 filter brightness-95" 
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="font-poppins text-[9px] text-white tracking-widest uppercase border border-white/50 px-3 py-1.5">
                      Open Instagram
                    </span>
                  </div>
                </div>
                <div className="py-2 text-center">
                  <p className="font-poppins text-[9px] text-luxury-wine-800/80 font-medium truncate">
                    {post.handle}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
