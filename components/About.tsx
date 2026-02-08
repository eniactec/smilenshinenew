
import React from 'react';
import { CheckCircle2, Award } from 'lucide-react';
import { DOCTOR } from '../constants';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Image / Stats */}
          <div className="relative">
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-brand-100 rounded-full z-0"></div>
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-blue-50 rounded-full z-0"></div>
            <img
              src="https://ojxtsjmowvocewzwglbl.supabase.co/storage/v1/object/public/images/site-assets/img1.jpeg"
              alt={DOCTOR.name}
              className="relative z-10 w-full rounded-2xl shadow-xl object-cover h-[500px]"
            />
            
            {/* Content *
            <div className="absolute bottom-8 left-8 z-20 bg-white p-6 rounded-xl shadow-lg max-w-xs border border-slate-100">
                <div className="flex items-center gap-3 mb-2">
                    <Award className="text-yellow-500" size={24} />
                    <span className="font-bold text-slate-800">Best Dental Clinic</span>
                </div>
                <p className="text-sm text-slate-600">
                    Awarded by Quality Council of India & Global Healthcare Awards (2013, 2014, 2017).
                </p>
            </div>
            {/* Content */}
          </div>

          {/* Content */}
          <div>
            <div className="mb-6">
                <h2 className="text-brand-600 font-bold uppercase tracking-wide text-sm mb-2">About Our Clinic</h2>
                <h3 className="text-3xl font-bold text-slate-900 mb-4">World-Class Dental Care Since 2003</h3>
                <p className="text-slate-600 mb-6 leading-relaxed">
                    Smile 'n' Shine Dental Care Centre is an NABH accredited multi-specialty clinic providing comprehensive world-class dental treatments. Located centrally in Gurgaon, we are equipped with state-of-the-art technology to ensure precision and patient comfort.
                </p>
            </div>

            <div className="mb-8 p-6 bg-slate-50 rounded-xl border border-slate-100">
                <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm text-brand-600 font-bold text-lg flex-shrink-0">
                        Dr.
                    </div>
                    <div>
                        <h4 className="text-xl font-bold text-slate-900">{DOCTOR.name}</h4>
                        <p className="text-brand-700 font-medium mb-2">{DOCTOR.role}</p>
                        <div className="flex flex-wrap gap-2 mb-3">
                            {DOCTOR.credentials.map((cred, i) => (
                                <span key={i} className="px-2 py-1 bg-white border border-slate-200 rounded text-xs font-semibold text-slate-600">
                                    {cred}
                                </span>
                            ))}
                        </div>
                        <p className="text-sm text-slate-600 italic">"{DOCTOR.bio}"</p>
                    </div>
                </div>
            </div>

            <ul className="space-y-3">
                {[
                    "Equipped with 3D Dental Scanner for digital precision",
                    "Advanced sterilization (Class B Autoclave)",
                    "Digital OPG & Zero Radiation Digital X-Rays",
                    "Painless single-sitting Root Canal Treatment"
                ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                        <CheckCircle2 className="text-brand-500 flex-shrink-0 mt-0.5" size={20} />
                        <span className="text-slate-700">{item}</span>
                    </li>
                ))}
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
};
