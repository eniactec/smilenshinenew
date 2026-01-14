import React from 'react';
import { Award, ShieldCheck } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section id="home" className="relative bg-slate-900 pt-20 pb-24 lg:pt-32 lg:pb-40 overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="flex flex-wrap gap-4 mb-6">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-teal-500/20 text-teal-300 border border-teal-500/30">
              <ShieldCheck size={14} className="mr-1.5" />
              NABH Accredited
            </span>
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/20 text-blue-300 border border-blue-500/30">
              <Award size={14} className="mr-1.5" />
              ISO 9001:2008 Certified
            </span>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            Dental Solutions to help you <br/>
            <span className="text-teal-400">WIN back your SMILE</span>
          </h1>
          
          <p className="text-lg text-slate-300 mb-8 leading-relaxed max-w-xl">
            Established in 2003. We provide world-class multi-specialty dental care combining advanced technology with compassionate service in Gurgaon.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#contact"
              className="inline-flex justify-center items-center px-8 py-3.5 border border-transparent text-base font-bold rounded-lg text-white bg-teal-600 hover:bg-teal-700 transition-all shadow-lg hover:shadow-teal-500/30"
            >
              Schedule Consultation
            </a>
            <a
              href="#services"
              className="inline-flex justify-center items-center px-8 py-3.5 border border-slate-600 text-base font-semibold rounded-lg text-slate-200 hover:bg-white/10 transition-all"
            >
              Explore Treatments
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};