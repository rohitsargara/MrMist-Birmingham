import React from 'react';
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brand-900 text-slate-300 pt-20 pb-10 border-t border-brand-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div className="col-span-1 md:col-span-2 lg:col-span-1">
            <a href="#" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-accent-500 rounded-xl flex items-center justify-center text-white font-heading font-bold text-xl">
                M
              </div>
              <span className="font-heading font-bold text-2xl tracking-tight text-white">
                MrMist
              </span>
            </a>
            <p className="mb-6 text-slate-400">
              Birmingham's premier cleaning service. Delivering spotless results, fast response times, and exceptional customer service.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-brand-800 flex items-center justify-center hover:bg-accent-500 hover:text-white transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-brand-800 flex items-center justify-center hover:bg-accent-500 hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-brand-800 flex items-center justify-center hover:bg-accent-500 hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-heading font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><a href="#services" className="hover:text-accent-400 transition-colors">Our Services</a></li>
              <li><a href="#results" className="hover:text-accent-400 transition-colors">Before & After</a></li>
              <li><a href="#reviews" className="hover:text-accent-400 transition-colors">Customer Reviews</a></li>
              <li><a href="#how-it-works" className="hover:text-accent-400 transition-colors">How it Works</a></li>
              <li><a href="#quote" className="hover:text-accent-400 transition-colors">Get a Quote</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-heading font-bold text-lg mb-6">Services</h4>
            <ul className="space-y-4">
              <li><a href="#" className="hover:text-accent-400 transition-colors">End of Tenancy Cleaning</a></li>
              <li><a href="#" className="hover:text-accent-400 transition-colors">Deep Cleaning</a></li>
              <li><a href="#" className="hover:text-accent-400 transition-colors">Regular Cleaning</a></li>
              <li><a href="#" className="hover:text-accent-400 transition-colors">Carpet Cleaning</a></li>
              <li><a href="#" className="hover:text-accent-400 transition-colors">Move-in Cleaning</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-heading font-bold text-lg mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-accent-400 shrink-0 mt-0.5" />
                <div>
                  <a href="tel:01211234567" className="hover:text-white transition-colors block">0121 123 4567</a>
                  <span className="text-sm text-slate-500">Mon-Sun, 8am-8pm</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-accent-400 shrink-0 mt-0.5" />
                <a href="mailto:hello@mrmist.co.uk" className="hover:text-white transition-colors">hello@mrmist.co.uk</a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-accent-400 shrink-0 mt-0.5" />
                <span>Serving all of Birmingham and surrounding areas</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-brand-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <p>&copy; {new Date().getFullYear()} MrMist Birmingham. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
