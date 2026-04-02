import React, { useState } from 'react';
import { MapPin } from 'lucide-react';

export default function QuoteSection() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      alert('Thank you! We will contact you shortly with your quote.');
    }, 1500);
  };

  return (
    <section id="quote" className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-1/2 bg-brand-900 z-0"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col lg:flex-row">
          
          {/* Left side: Info */}
          <div className="bg-brand-900 text-white p-10 lg:p-16 lg:w-5/12 flex flex-col justify-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent-500 rounded-full blur-3xl opacity-20 -translate-y-1/2 translate-x-1/2"></div>
            
            <h3 className="text-3xl md:text-4xl font-heading font-bold mb-6 relative z-10">
              Get Your Instant Quote
            </h3>
            <p className="text-slate-300 text-lg mb-8 relative z-10">
              Fill out the form to get a precise estimate for your cleaning needs. Fast, transparent, and no hidden fees.
            </p>
            
            <div className="space-y-6 relative z-10">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6 text-accent-400" />
                </div>
                <div>
                  <h4 className="font-bold font-heading text-lg">Service Area</h4>
                  <p className="text-slate-400">Serving homes and properties across Birmingham & surrounding areas.</p>
                </div>
              </div>
            </div>
            
            <div className="mt-12 p-6 bg-white/5 rounded-2xl border border-white/10 relative z-10">
              <p className="font-semibold text-accent-400 mb-2">Limited slots available this week!</p>
              <p className="text-sm text-slate-300">Book now to secure your preferred date and time.</p>
            </div>
          </div>

          {/* Right side: Form */}
          <div className="p-10 lg:p-16 lg:w-7/12 bg-white">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="firstName" className="block text-sm font-medium text-slate-700 mb-2">First Name</label>
                  <input type="text" id="firstName" required className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-accent-500 focus:border-accent-500 outline-none transition-all bg-slate-50 focus:bg-white" placeholder="John" />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-sm font-medium text-slate-700 mb-2">Last Name</label>
                  <input type="text" id="lastName" required className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-accent-500 focus:border-accent-500 outline-none transition-all bg-slate-50 focus:bg-white" placeholder="Doe" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-2">Phone Number</label>
                  <input type="tel" id="phone" required className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-accent-500 focus:border-accent-500 outline-none transition-all bg-slate-50 focus:bg-white" placeholder="07123 456789" />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">Email Address</label>
                  <input type="email" id="email" required className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-accent-500 focus:border-accent-500 outline-none transition-all bg-slate-50 focus:bg-white" placeholder="john@example.com" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="service" className="block text-sm font-medium text-slate-700 mb-2">Service Needed</label>
                  <select id="service" required className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-accent-500 focus:border-accent-500 outline-none transition-all bg-slate-50 focus:bg-white appearance-none">
                    <option value="">Select a service...</option>
                    <option value="end-of-tenancy">End of Tenancy Cleaning</option>
                    <option value="deep-cleaning">Deep Cleaning</option>
                    <option value="regular">Regular Cleaning</option>
                    <option value="carpet">Carpet & Upholstery</option>
                    <option value="move-in">Move-in Cleaning</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="bedrooms" className="block text-sm font-medium text-slate-700 mb-2">Property Size</label>
                  <select id="bedrooms" required className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-accent-500 focus:border-accent-500 outline-none transition-all bg-slate-50 focus:bg-white appearance-none">
                    <option value="">Select bedrooms...</option>
                    <option value="studio">Studio / 1 Bed</option>
                    <option value="2bed">2 Bedrooms</option>
                    <option value="3bed">3 Bedrooms</option>
                    <option value="4bed">4+ Bedrooms</option>
                    <option value="commercial">Commercial Space</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="postcode" className="block text-sm font-medium text-slate-700 mb-2">Postcode (Birmingham area)</label>
                <input type="text" id="postcode" required className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-accent-500 focus:border-accent-500 outline-none transition-all bg-slate-50 focus:bg-white" placeholder="B1 1AA" />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-accent-500 hover:bg-accent-600 text-white font-bold text-lg py-4 rounded-xl transition-all shadow-lg shadow-accent-500/30 hover:shadow-accent-500/50 hover:-translate-y-1 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none"
              >
                {isSubmitting ? 'Sending Request...' : 'Get Instant Quote'}
              </button>
              
              <p className="text-center text-sm text-slate-500 mt-4">
                By submitting this form, you agree to our privacy policy. No spam, ever.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
