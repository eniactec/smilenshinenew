import React, { useState } from 'react';
import { PlusCircle, MinusCircle } from 'lucide-react';
import { FAQS } from '../constants';
import { Link } from 'react-router-dom';

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 bg-white border-t border-slate-100 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
          
          {/* Left Column: Header */}
          <div className="lg:col-span-5">
            <h2 className="text-4xl font-bold text-slate-900 mb-6 tracking-tight">
              General FAQs
            </h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Everything you need to know about our dental treatments, insurance, and clinic policies.
            </p>
            <p className="text-slate-600 font-medium">
              Can't find an answer? Please{' '}
              <Link to="/contact-us" className="text-brand-600 font-semibold underline hover:text-brand-700 decoration-2 underline-offset-2">
                chat to our friendly team
              </Link>
              .
            </p>
          </div>

          {/* Right Column: FAQ List */}
          <div className="lg:col-span-7">
            {/* Top border for the list to match the design */}
            <div className="border-t border-slate-200">
              {FAQS.map((faq, index) => {
                const isOpen = openIndex === index;
                return (
                  <div key={index} className="border-b border-slate-200">
                    <button
                      onClick={() => toggleFAQ(index)}
                      className="flex items-start justify-between w-full text-left py-6 focus:outline-none group bg-transparent"
                    >
                      <span className="text-lg font-semibold text-slate-900 pr-8 group-hover:text-brand-600 transition-colors">
                        {faq.question}
                      </span>
                      <span className={`flex-shrink-0 ml-4 transition-colors duration-200 ${isOpen ? 'text-brand-600' : 'text-slate-400 group-hover:text-brand-600'}`}>
                        {isOpen ? (
                          <MinusCircle size={24} strokeWidth={1.5} />
                        ) : (
                          <PlusCircle size={24} strokeWidth={1.5} />
                        )}
                      </span>
                    </button>
                    
                    <div 
                      className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100 pb-6' : 'grid-rows-[0fr] opacity-0 pb-0'}`}
                    >
                      <div className="overflow-hidden">
                        <p className="text-slate-600 leading-relaxed pr-8">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};