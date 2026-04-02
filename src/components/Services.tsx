import React from 'react';
import { Home, Sparkles, Calendar, Sofa, Key } from 'lucide-react';
import { motion } from 'motion/react';

const services = [
  {
    icon: Key,
    title: 'End of Tenancy Cleaning',
    desc: 'Deep cleaning for moving out. Landlord-approved results guaranteed to help you get your deposit back.',
    image: 'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?q=80&w=1000&auto=format&fit=crop'
  },
  {
    icon: Sparkles,
    title: 'Deep Cleaning',
    desc: 'Full property intensive cleaning. Perfect for spring cleaning or properties that need extra attention.',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=1000&auto=format&fit=crop'
  },
  {
    icon: Calendar,
    title: 'Regular Cleaning',
    desc: 'Weekly or bi-weekly services to keep your home consistently spotless and fresh.',
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=1000&auto=format&fit=crop'
  },
  {
    icon: Sofa,
    title: 'Carpet & Upholstery',
    desc: 'Professional stain removal and deep extraction cleaning for carpets, rugs, and furniture.',
    image: 'https://images.unsplash.com/photo-1558904541-efa843a96f0f?q=80&w=1000&auto=format&fit=crop'
  },
  {
    icon: Home,
    title: 'Move-in Cleaning',
    desc: 'Start fresh in your new home with our comprehensive pre-move-in sanitization and cleaning.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1000&auto=format&fit=crop'
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-brand-500 font-semibold tracking-wide uppercase text-sm mb-3">Our Services</h2>
          <h3 className="text-3xl md:text-4xl font-heading font-bold text-brand-900 mb-4">
            Professional Cleaning for Every Need
          </h3>
          <p className="text-slate-600 text-lg">
            From end of tenancy to regular upkeep, our expert team delivers spotless results tailored to your property.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 flex flex-col"
              >
                <div className="relative h-48 overflow-hidden">
                  <div className="absolute inset-0 bg-brand-900/20 group-hover:bg-transparent transition-colors z-10" />
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 z-20 bg-white p-3 rounded-xl shadow-sm">
                    <Icon className="w-6 h-6 text-accent-500" />
                  </div>
                </div>
                
                <div className="p-6 flex flex-col flex-grow">
                  <h4 className="text-xl font-heading font-bold text-brand-900 mb-2">{service.title}</h4>
                  <p className="text-slate-600 mb-6 flex-grow">{service.desc}</p>
                  <a
                    href="#quote"
                    className="inline-flex items-center text-accent-600 font-semibold hover:text-accent-500 transition-colors group/link"
                  >
                    Get Quote
                    <span className="ml-2 transform group-hover/link:translate-x-1 transition-transform">→</span>
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
