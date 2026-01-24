import React from 'react';
import { Star, Quote, ExternalLink } from 'lucide-react';
import { TESTIMONIALS } from '../constants';

export const Testimonials: React.FC = () => {
  return (
    <section className="py-20 bg-slate-50 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-brand-600 font-bold uppercase tracking-wide text-sm mb-2">Patient Success Stories</h2>
            <h3 className="text-3xl font-bold text-slate-900 mb-4">Trusted by 50,000+ Happy Smiles</h3>
            <p className="text-slate-600">
              We take pride in our patient satisfaction. Here is what our patients have to say about their experience at Smile 'n' Shine.
            </p>
          </div>

          <a 
            href="https://share.google/ldKHGSMzNuv1NfdnZ" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-3 bg-white px-5 py-3 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all hover:border-brand-200 group"
          >
            <div className="flex items-center gap-1">
                <span className="text-xl font-bold text-slate-900">4.7</span>
                <div className="flex text-yellow-400">
                    {[1, 2, 3, 4, 5].map((i) => (
                        <Star key={i} size={16} fill="currentColor" />
                    ))}
                </div>
            </div>
            <div className="flex flex-col">
                <span className="text-xs text-slate-500 font-semibold uppercase">Google Reviews</span>
                <span className="text-xs text-brand-600 font-bold group-hover:underline flex items-center gap-1">
                    See our Listing <ExternalLink size={10} />
                </span>
            </div>
          </a>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TESTIMONIALS.map((testimonial) => (
            <div key={testimonial.id} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col hover:border-brand-200 transition-colors">
              <div className="mb-4 text-brand-200">
                <Quote size={32} />
              </div>
              <p className="text-slate-600 text-sm leading-relaxed mb-6 flex-grow italic">
                "{testimonial.text}"
              </p>
              
              <div className="mt-auto border-t border-slate-50 pt-4 flex items-center justify-between">
                <div>
                    <h5 className="font-bold text-slate-900 text-sm">{testimonial.author}</h5>
                    <p className="text-xs text-slate-500">{testimonial.role}</p>
                </div>
                <div className="flex text-yellow-400">
                    {[1, 2, 3, 4, 5].map((i) => (
                        <Star key={i} size={12} fill="currentColor" />
                    ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
             <a 
                href="https://share.google/ldKHGSMzNuv1NfdnZ" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-brand-700 bg-brand-100 hover:bg-brand-200 transition-colors"
             >
                Read more reviews on Google Maps
             </a>
        </div>

      </div>
    </section>
  );
};