import React from 'react';
import { CORPORATE_PARTNERS } from '../constants';
import { Building2, School, HeartHandshake, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Trust: React.FC = () => {
  const getIcon = (name: string) => {
    const lower = name.toLowerCase();
    if (lower.includes('school') || lower.includes('university') || lower.includes('college')) return School;
    if (lower.includes('foundation') || lower.includes('reach') || lower.includes('health') || lower.includes('trust')) return HeartHandshake;
    if (lower.includes('govt') || lower.includes('cghs') || lower.includes('echs') || lower.includes('dgehs') || lower.includes('scheme')) return ShieldCheck;
    return Building2;
  };

  return (
    <section className="py-20 bg-white border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-brand-600 font-bold uppercase tracking-wide text-sm mb-2">Associations</h2>
          <h3 className="text-3xl font-bold text-slate-900 mb-4">Empanelments & Outreach</h3>
          <p className="text-slate-600 text-lg leading-relaxed">
            We are proud to be empaneled with prestigious government organizations for cashless treatment, 
            and actively conduct dental health camps at leading corporates and schools.
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {CORPORATE_PARTNERS.map((partner, idx) => {
                const Icon = getIcon(partner);
                return (
                    <div key={idx} className="group flex flex-col md:flex-row items-center gap-3 p-4 bg-slate-50 rounded-xl border border-slate-100 hover:border-brand-200 hover:shadow-md hover:bg-white transition-all duration-300">
                        <div className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-400 group-hover:text-brand-600 group-hover:border-brand-100 transition-colors shrink-0">
                            <Icon size={18} />
                        </div>
                        <span className="text-xs sm:text-sm font-semibold text-slate-700 group-hover:text-slate-900 text-center md:text-left leading-tight">{partner}</span>
                    </div>
                );
            })}
        </div>

        <div className="mt-16 bg-brand-900 rounded-3xl p-8 md:p-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-brand-800 rounded-full opacity-50 blur-3xl"></div>
            <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-64 h-64 bg-blue-900 rounded-full opacity-50 blur-3xl"></div>
            
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="text-center md:text-left">
                    <h4 className="text-2xl md:text-3xl font-bold text-white mb-3">Partner With Us</h4>
                    <p className="text-brand-100 text-base md:text-lg max-w-xl leading-relaxed">
                        Interested in empanelment or organizing a dental check-up camp at your organization? 
                        Contact us to discuss how we can work together.
                    </p>
                </div>
                <Link 
                    to="/contact-us"
                    className="flex-shrink-0 px-8 py-4 bg-white text-brand-900 font-bold rounded-xl hover:bg-brand-50 transition-colors shadow-lg shadow-black/10 transform hover:-translate-y-0.5"
                >
                    Get in Touch
                </Link>
            </div>
        </div>
      </div>
    </section>
  );
};