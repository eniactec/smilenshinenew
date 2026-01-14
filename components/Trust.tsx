import React from 'react';
import { CORPORATE_PARTNERS } from '../constants';
import { Building2 } from 'lucide-react';

export const Trust: React.FC = () => {
  return (
    <section className="py-16 bg-white border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h3 className="text-2xl font-bold text-slate-900">Proudly Associated With</h3>
          <p className="text-slate-500 mt-2">Serving employees and beneficiaries of premier organizations</p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {CORPORATE_PARTNERS.map((partner, idx) => (
                <div key={idx} className="flex items-center gap-3 p-4 bg-slate-50 rounded-lg border border-slate-100 hover:border-brand-200 transition-colors">
                    <Building2 className="text-brand-500 flex-shrink-0" size={20} />
                    <span className="text-sm font-semibold text-slate-700">{partner}</span>
                </div>
            ))}
        </div>

        <div className="mt-12 p-8 bg-brand-900 rounded-2xl text-white text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
                <h4 className="text-2xl font-bold mb-2">Corporate Dental Health Checks</h4>
                <p className="text-brand-200 text-sm max-w-xl">
                    We conduct regular camps at locations like American Montessori School, Nokia, Motorola, and more. Contact us to organize one for your organization.
                </p>
            </div>
            <button className="px-6 py-3 bg-white text-brand-900 font-bold rounded-lg hover:bg-brand-50 transition-colors">
                Partner With Us
            </button>
        </div>
      </div>
    </section>
  );
};