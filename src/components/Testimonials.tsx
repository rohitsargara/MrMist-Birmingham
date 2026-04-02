import React from 'react';
import { Star } from 'lucide-react';

const reviews = [
  {
    name: 'Sarah Jenkins',
    role: 'Tenant',
    text: 'Absolutely spotless! The team was quick, professional, and very thorough. Got my full deposit back without any issues.',
    rating: 5
  },
  {
    name: 'David Chen',
    role: 'Landlord',
    text: 'I use MrMist for all my properties between tenancies. They are reliable, fast, and the results are always exceptional.',
    rating: 5
  },
  {
    name: 'Emma Thompson',
    role: 'Homeowner',
    text: 'Booked a deep clean before hosting a party. The house looked brand new. Fantastic attention to detail and friendly staff.',
    rating: 5
  }
];

export default function Testimonials() {
  return (
    <section id="reviews" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-brand-500 font-semibold tracking-wide uppercase text-sm mb-3">Customer Reviews</h2>
          <h3 className="text-3xl md:text-4xl font-heading font-bold text-brand-900 mb-4">
            Don't Just Take Our Word For It
          </h3>
          <p className="text-slate-600 text-lg">
            See what our satisfied customers across Birmingham have to say about our cleaning services.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <div key={index} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 relative">
              <div className="flex gap-1 mb-6">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <blockquote className="text-slate-700 mb-6 text-lg">
                "{review.text}"
              </blockquote>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-brand-100 rounded-full flex items-center justify-center text-brand-900 font-bold font-heading text-lg">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <div className="font-heading font-bold text-brand-900">{review.name}</div>
                  <div className="text-sm text-slate-500">{review.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
