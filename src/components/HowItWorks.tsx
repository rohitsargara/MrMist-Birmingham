import React from 'react';
import { ClipboardList, CalendarCheck, Sparkles, ThumbsUp } from 'lucide-react';

const steps = [
  {
    icon: ClipboardList,
    title: '1. Request a Quote',
    desc: 'Fill out our simple form or call us for an instant, no-obligation quote.'
  },
  {
    icon: CalendarCheck,
    title: '2. Book Your Slot',
    desc: 'Choose a date and time that works for you. Same-day service available.'
  },
  {
    icon: Sparkles,
    title: '3. We Clean',
    desc: 'Our professional team arrives fully equipped to transform your space.'
  },
  {
    icon: ThumbsUp,
    title: '4. Enjoy Results',
    desc: 'Relax in your spotless home. 100% satisfaction guaranteed.'
  }
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-brand-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-accent-400 font-semibold tracking-wide uppercase text-sm mb-3">Simple Process</h2>
          <h3 className="text-3xl md:text-4xl font-heading font-bold mb-4">
            How It Works
          </h3>
          <p className="text-slate-300 text-lg">
            Getting your property professionally cleaned has never been easier. Four simple steps to a spotless space.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Connecting line for desktop */}
          <div className="hidden lg:block absolute top-12 left-[10%] right-[10%] h-0.5 bg-brand-800 z-0"></div>

          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="relative z-10 flex flex-col items-center text-center">
                <div className="w-24 h-24 bg-brand-800 rounded-full flex items-center justify-center mb-6 border-4 border-brand-900 shadow-xl">
                  <Icon className="w-10 h-10 text-accent-400" />
                </div>
                <h4 className="text-xl font-heading font-bold mb-3">{step.title}</h4>
                <p className="text-slate-400">{step.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
