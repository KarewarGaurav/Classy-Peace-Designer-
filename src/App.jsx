import React, { useState, useEffect } from 'react';
import './index.css';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Collections from './components/Collections';
import AboutAtelier from './components/AboutAtelier';
import CoutureShowcase from './components/CoutureShowcase';
import CoutureGallery from './components/CoutureGallery';
import WhyChooseUs from './components/WhyChooseUs';
import BespokeBooking from './components/BespokeBooking';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

export default function App() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 600);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative overflow-x-hidden">
      {/* Sticky Transparent-to-Cream Navbar */}
      <Navbar />

      {/* Page Sections */}
      <main>
        <Hero />
        <Collections />
        <AboutAtelier />
        <CoutureShowcase />
        <WhyChooseUs />
        <CoutureGallery />
        <BespokeBooking />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating WhatsApp Concierge */}
      <FloatingWhatsApp />

      {/* Scroll to Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className={`fixed bottom-20 sm:bottom-24 right-4 sm:right-6 z-[150] w-9 h-9 sm:w-10 sm:h-10 bg-luxury-wine-600 border border-luxury-gold-300/30 text-white flex items-center justify-center shadow-lg hover:bg-luxury-wine-700 transition-all duration-300 rounded-none ${
          showScrollTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
        aria-label="Scroll to top"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
        </svg>
      </button>
    </div>
  );
}
