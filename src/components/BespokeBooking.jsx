import React, { useState } from 'react';
import { Send, PhoneCall, CalendarCheck, CheckCircle2, MessageSquare } from 'lucide-react';

const serviceOptions = [
  { value: 'Sherwani Custom Design', label: 'Bespoke Groom Sherwani' },
  { value: 'Lehenga Couture Design', label: 'Bridal/Non-Bridal Lehenga' },
  { value: 'Menswear Suit & Tuxedo', label: 'Bespoke Suits & Tuxedos' },
  { value: 'Traditional Boutique Work', label: 'Custom Stitching & Embroidery' },
  { value: 'Wedding Rental Inquiry', label: 'Designer Rentals Fitting' }
];

const WhatsAppIcon = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
    className={`${className} fill-current`}
    aria-hidden="true"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

export default function BespokeBooking() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: 'Sherwani Custom Design',
    date: '',
    time: '12:00 PM',
    notes: ''
  });

  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert('Please provide your name and phone number to request a consultation.');
      return;
    }

    // Format the professional pre-filled WhatsApp message
    const businessPhone = '919319484807'; // primary contact
    const message = `Hello Classy Peace Designer, I would like to request an Atelier Consultation.

👑 *Client Name:* ${formData.name}
📞 *Contact Phone:* ${formData.phone}
✂️ *Service Selected:* ${formData.service}
📅 *Preferred Date:* ${formData.date || 'TBD'}
⏰ *Preferred Time:* ${formData.time}
📝 *Design Notes/Inquiries:* ${formData.notes || 'Looking forward to customized fittings.'}

Please confirm my appointment slot. Thank you!`;

    const encodedText = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${businessPhone}?text=${encodedText}`;

    // Open WhatsApp link in a new tab
    window.open(whatsappUrl, '_blank');
    
    // Open internal success modal
    setIsSuccessModalOpen(true);
  };

  const closeSuccessModal = () => {
    setIsSuccessModalOpen(false);
    setFormData({
      name: '',
      phone: '',
      service: 'Sherwani Custom Design',
      date: '',
      time: '12:00 PM',
      notes: ''
    });
  };

  return (
    <section id="booking" className="py-16 sm:py-24 bg-luxury-cream-50 relative silk-overlay border-t border-luxury-gold-300/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-16 items-start">
          
          {/* Informational Column (Lg: 5-Span) */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <span className="font-poppins text-xs font-bold uppercase tracking-[0.35em] text-luxury-gold-600 block">
                ATELIER RESERVATIONS
              </span>
              <h2 className="font-cormorant text-3xl sm:text-5xl font-bold tracking-wide text-luxury-wine-700 leading-tight">
                Request an Exclusive Consultation
              </h2>
              <div className="w-16 h-[2px] bg-luxury-gold-300"></div>
            </div>

            <p className="font-poppins text-xs sm:text-sm text-luxury-wine-800/80 leading-relaxed font-light">
              Experience the masterclass of customized ethnic fashion. Schedule an individual styling, trial, or rental fitting session under the personal attention of our design guides in our Lajpat Nagar studio.
            </p>

            {/* Quick Contact Options */}
            <div className="space-y-4 pt-4">
              <h4 className="font-cormorant text-lg font-bold text-luxury-wine-800 tracking-wider">
                Direct Atelier Lines
              </h4>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="tel:9319484807"
                  className="flex items-center space-x-3 p-4 bg-luxury-beige-100 border border-luxury-gold-300/20 hover:border-luxury-gold-300 transition-all rounded-none flex-1 group"
                >
                  <PhoneCall className="w-5 h-5 text-luxury-wine-600 group-hover:scale-110 transition-transform" />
                  <div className="min-w-0">
                    <p className="font-poppins text-[9px] uppercase tracking-widest text-luxury-gold-600 font-semibold">Immediate Call</p>
                    <p className="font-poppins text-xs text-luxury-wine-800 font-bold break-all">+91 9319484807</p>
                  </div>
                </a>

                <a
                  href="https://wa.me/919319484807?text=Hello%20Classy%20Peace%20Designer%2C%20I%20would%20like%20to%20inquire%20about%20your%20Sherwani%20and%20Lehenga%20collections."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-3 p-4 bg-luxury-beige-100 border border-luxury-gold-300/20 hover:border-luxury-gold-300 transition-all rounded-none flex-1 group"
                >
                  <WhatsAppIcon className="w-5 h-5 text-emerald-600 group-hover:scale-110 transition-transform" />
                  <div className="min-w-0">
                    <p className="font-poppins text-[9px] uppercase tracking-widest text-luxury-gold-600 font-semibold">WhatsApp Chat</p>
                    <p className="font-poppins text-xs text-luxury-wine-800 font-bold">Live Concierge</p>
                  </div>
                </a>
              </div>
            </div>

            {/* Working Hours */}
            <div className="p-6 border border-luxury-gold-300/20 bg-luxury-beige-100/50">
              <h5 className="font-cormorant text-base font-bold text-luxury-wine-800 tracking-wider">Atelier Showroom Timings</h5>
              <div className="w-8 h-[1px] bg-luxury-gold-200 my-2"></div>
              <ul className="space-y-1.5 font-poppins text-xs text-luxury-wine-800/70 font-light">
                <li className="flex flex-col sm:flex-row sm:justify-between gap-1"><span>Monday - Sunday:</span> <span>11:00 AM - 9:00 PM</span></li>
                <li className="flex justify-between text-luxury-wine-600 font-medium"><span>Open 7 Days a Week</span></li>
                <li className="text-[10px] text-luxury-gold-600 mt-2 font-medium">📍 Located at Central Market, Lajpat Nagar-II</li>
              </ul>
            </div>

          </div>

          {/* Consultation Form Column (Lg: 7-Span) */}
          <div className="lg:col-span-7 bg-luxury-beige-100 border border-luxury-gold-300/25 p-5 sm:p-10 relative">
            <h3 className="font-cormorant text-2xl sm:text-3xl font-bold text-luxury-wine-800 mb-6">
              Atelier Appointment Form
            </h3>

            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Client Name */}
                <div className="space-y-1.5">
                  <label htmlFor="name" className="font-poppins text-[10px] font-bold uppercase tracking-widest text-luxury-wine-700">
                    Full Name *
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter your name"
                    className="w-full px-4 py-3 border border-luxury-gold-300/30 bg-luxury-cream-50 focus:outline-none focus:border-luxury-wine-600 font-poppins text-xs rounded-none transition-colors"
                  />
                </div>

                {/* Phone Number */}
                <div className="space-y-1.5">
                  <label htmlFor="phone" className="font-poppins text-[10px] font-bold uppercase tracking-widest text-luxury-wine-700">
                    Phone Number *
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="e.g. 9319484807"
                    className="w-full px-4 py-3 border border-luxury-gold-300/30 bg-luxury-cream-50 focus:outline-none focus:border-luxury-wine-600 font-poppins text-xs rounded-none transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {/* Service Selection */}
                <div className="sm:col-span-2 space-y-1.5">
                  <label htmlFor="service" className="font-poppins text-[10px] font-bold uppercase tracking-widest text-luxury-wine-700">
                    Select Couture Service *
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-luxury-gold-300/30 bg-luxury-cream-50 focus:outline-none focus:border-luxury-wine-600 font-poppins text-xs rounded-none transition-colors appearance-none cursor-pointer"
                  >
                    {serviceOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Time Selection */}
                <div className="space-y-1.5">
                  <label htmlFor="time" className="font-poppins text-[10px] font-bold uppercase tracking-widest text-luxury-wine-700">
                    Preferred Time
                  </label>
                  <select
                    id="time"
                    name="time"
                    value={formData.time}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-luxury-gold-300/30 bg-luxury-cream-50 focus:outline-none focus:border-luxury-wine-600 font-poppins text-xs rounded-none transition-colors appearance-none cursor-pointer"
                  >
                    <option value="11:30 AM">11:30 AM</option>
                    <option value="1:00 PM">1:00 PM</option>
                    <option value="3:00 PM">3:00 PM</option>
                    <option value="5:00 PM">5:00 PM</option>
                    <option value="7:00 PM">7:00 PM</option>
                  </select>
                </div>
              </div>

              {/* Date Selection */}
              <div className="space-y-1.5">
                <label htmlFor="date" className="font-poppins text-[10px] font-bold uppercase tracking-widest text-luxury-wine-700">
                  Preferred Date
                </label>
                <input
                  id="date"
                  name="date"
                  type="date"
                  value={formData.date}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-luxury-gold-300/30 bg-luxury-cream-50 focus:outline-none focus:border-luxury-wine-600 font-poppins text-xs rounded-none transition-colors cursor-pointer"
                />
              </div>

              {/* Style Preferences/Notes */}
              <div className="space-y-1.5">
                <label htmlFor="notes" className="font-poppins text-[10px] font-bold uppercase tracking-widest text-luxury-wine-700">
                  Styling Preferences & Theme Notes
                </label>
                <textarea
                  id="notes"
                  name="notes"
                  rows="3"
                  value={formData.notes}
                  onChange={handleInputChange}
                  placeholder="Tell us about your wedding theme, colors, fabric preferences, or inquiry details..."
                  className="w-full px-4 py-3 border border-luxury-gold-300/30 bg-luxury-cream-50 focus:outline-none focus:border-luxury-wine-600 font-poppins text-xs rounded-none transition-colors resize-none"
                ></textarea>
              </div>

              {/* Submit CTA button */}
              <button
                type="submit"
                className="w-full py-4 bg-luxury-wine-600 hover:bg-luxury-wine-700 text-white font-poppins text-xs font-bold uppercase tracking-widest transition-all duration-300 flex items-center justify-center space-x-2.5 rounded-none border border-luxury-wine-600 shadow-md cursor-pointer"
              >
                <Send className="w-4 h-4 text-luxury-gold-300" />
                <span>Submit & Coordinate via WhatsApp</span>
              </button>

            </form>
          </div>

        </div>

      </div>

      {/* Internal Success Modal Overlay */}
      {isSuccessModalOpen && (
        <div className="fixed inset-0 w-full h-full bg-black/80 z-[100] flex justify-center items-center px-4 animate-fade-in">
          <div className="bg-luxury-cream-50 border border-luxury-gold-300/50 p-8 sm:p-10 max-w-md w-full text-center space-y-6 shadow-2xl relative animate-fade-in-up">
            
            <div className="w-16 h-16 bg-luxury-wine-50 text-luxury-wine-600 border border-luxury-gold-300/30 flex items-center justify-center rounded-full mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <h3 className="font-cormorant text-2xl sm:text-3xl font-bold text-luxury-wine-800">
                Inquiry Coordinated
              </h3>
              <p className="font-poppins text-xs text-luxury-wine-800/80 leading-relaxed font-light">
                Your consultation request has been formatted and opened in your WhatsApp application.
              </p>
            </div>

            <div className="p-4 border border-luxury-gold-200 bg-luxury-beige-100/60 rounded-none text-left">
              <p className="font-poppins text-[10px] text-luxury-wine-800/70 font-light leading-relaxed">
                Our Delhi design team receives bookings directly on <strong>+91 9319484807</strong>. If WhatsApp did not open automatically, you can tap below to proceed or call us directly.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <a
                href={`https://wa.me/919319484807?text=${encodeURIComponent(
                  `Hello Classy Peace Designer, I just submitted an inquiry on the website under client: ${formData.name}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-poppins text-xs font-bold uppercase tracking-widest transition-colors flex items-center justify-center space-x-2 rounded-none"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Retry WhatsApp</span>
              </a>

              <button
                onClick={closeSuccessModal}
                className="py-3 bg-luxury-wine-600 hover:bg-luxury-wine-700 text-white font-poppins text-xs font-bold uppercase tracking-widest transition-colors rounded-none"
              >
                <span>Close Window</span>
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}
