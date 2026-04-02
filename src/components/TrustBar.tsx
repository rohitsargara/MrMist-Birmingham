import React from 'react';
import { Clock, ShieldCheck, ThumbsUp, Sparkles } from 'lucide-react';

export default function TrustBar() {
  const items = [
    {
      icon: Clock,
      title: 'Fast Response',
      desc: 'Same-day availability'
    },
    {
      icon: ShieldCheck,
      title: 'Fully Insured',
      desc: 'Equipped professionals'
    },
    {
      icon: ThumbsUp,
      title: 'Top Rated',
      desc: 'High customer satisfaction'
    },
    {
      icon: Sparkles,
      title: 'Spotless Results',
      desc: 'Satisfaction guaranteed'
    }
  ];

  return (
    <div className="bg-white border-b border-slate-100 relative z-20 -mt-8 mx-4 sm:mx-8 lg:mx-auto max-w-6xl rounded-2xl shadow-xl shadow-slate-200/50 p-6 lg:p-8">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8 divide-x divide-slate-100">
        {items.map((item, i) => {
          const Icon = item.icon;
          return (
            <div key={i} className={`flex flex-col items-center text-center ${i !== 0 ? 'pl-6 lg:pl-8' : ''}`}>
              <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center mb-3 text-accent-500">
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-bold text-brand-900 mb-1">{item.title}</h3>
              <p className="text-sm text-slate-500">{item.desc}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
