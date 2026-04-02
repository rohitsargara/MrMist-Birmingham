import React from 'react';
import { Zap, Users, Search, Clock } from 'lucide-react';

const features = [
  {
    icon: Zap,
    title: 'Fast & Responsive',
    desc: 'Quick quotes and same-day service availability when you need it most.'
  },
  {
    icon: Users,
    title: 'Professional Team',
    desc: 'Fully vetted, insured, and friendly cleaning experts you can trust.'
  },
  {
    icon: Search,
    title: 'Attention to Detail',
    desc: 'We clean the hidden spots others miss. Spotless results guaranteed.'
  },
  {
    icon: Clock,
    title: 'Reliable & On Time',
    desc: 'We respect your schedule. Punctual arrivals and efficient service.'
  }
];

export default function Features() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-brand-500 font-semibold tracking-wide uppercase text-sm mb-3">Why Choose Us</h2>
            <h3 className="text-3xl md:text-4xl font-heading font-bold text-brand-900 mb-6">
              The Most Trusted Cleaning Service in Birmingham
            </h3>
            <p className="text-slate-600 text-lg mb-8">
              We don't just clean houses; we deliver peace of mind. Our commitment to excellence, speed, and reliability makes us the top choice for homeowners, tenants, and landlords across Birmingham.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div key={index} className="flex gap-4">
                    <div className="shrink-0 mt-1">
                      <div className="w-10 h-10 bg-slate-50 rounded-lg flex items-center justify-center text-accent-500">
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>
                    <div>
                      <h4 className="font-heading font-bold text-brand-900 mb-1">{feature.title}</h4>
                      <p className="text-sm text-slate-500">{feature.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          
          <div className="relative">
            <div className="absolute inset-0 bg-accent-500 rounded-3xl transform rotate-3 scale-105 opacity-10"></div>
            <img
              src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=1000&auto=format&fit=crop"
              alt="Professional cleaner at work"
              className="relative rounded-3xl shadow-2xl object-cover h-[600px] w-full"
              referrerPolicy="no-referrer"
            />
            
            {/* Floating badge */}
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-4">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600 font-bold text-xl">
                100%
              </div>
              <div>
                <p className="font-heading font-bold text-brand-900">Satisfaction</p>
                <p className="text-sm text-slate-500">Guaranteed</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
