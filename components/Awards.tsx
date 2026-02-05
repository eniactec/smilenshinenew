
import React from 'react';
import { Trophy, ShieldCheck, Award, Medal, Star } from 'lucide-react';
import { Gallery } from './Gallery';

export const Awards: React.FC = () => {
  return (
    <section className="py-20 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-brand-600 font-bold uppercase tracking-wide text-sm mb-2">Recognition</h2>
          <h3 className="text-3xl font-bold text-slate-900 mb-4">Awards & Certifications</h3>
          <p className="text-slate-600">
            Our commitment to quality and patient care has been recognized by leading healthcare organizations.
          </p>
        </div>

        {/* Certifications (NABH & ISO) - Big Badges */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {/* NABH */}
            <div className="flex items-center gap-6 p-6 rounded-2xl border border-emerald-100 bg-emerald-50/50 hover:bg-emerald-50 transition-colors group">
                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-sm text-emerald-600 border border-emerald-100 flex-shrink-0 group-hover:scale-110 transition-transform">
                    <ShieldCheck size={40} />
                </div>
                <div>
                    <h4 className="text-xl font-bold text-emerald-900 mb-1">NABH Accredited</h4>
                    <p className="text-emerald-700/80 text-sm font-medium mb-2">National Accreditation Board for Hospitals</p>
                    <p className="text-slate-600 text-sm">
                        One of the few dental centers in Gurgaon to meet the rigorous standards of safety and quality set by NABH.
                    </p>
                </div>
            </div>

            {/* ISO */}
            <div className="flex items-center gap-6 p-6 rounded-2xl border border-blue-100 bg-blue-50/50 hover:bg-blue-50 transition-colors group">
                 <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-sm text-blue-600 border border-blue-100 flex-shrink-0 group-hover:scale-110 transition-transform">
                    <Award size={40} />
                </div>
                <div>
                    <h4 className="text-xl font-bold text-blue-900 mb-1">ISO 9001:2008 Certified</h4>
                    <p className="text-blue-700/80 text-sm font-medium mb-2">Quality Management System</p>
                    <p className="text-slate-600 text-sm">
                         Certified for maintaining international standards in dental healthcare delivery and sterilization protocols.
                    </p>
                </div>
            </div>
        </div>

        {/* Gallery Strip */}
        <Gallery />

        {/* Awards Grid */}
        <div className="bg-slate-50 rounded-3xl p-8 md:p-12">
            <h4 className="text-center text-xl font-bold text-slate-900 mb-10">Excellence Awards</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                    { title: "Best Dental Clinic", org: "Global Healthcare Awards", year: "2017", icon: Trophy, color: "text-amber-500" },
                    { title: "Best Clinic in Gurgaon", org: "Time Media Research", year: "2014", icon: Star, color: "text-brand-500" },
                    { title: "Service Excellence", org: "Health & Wellness", year: "2013", icon: Medal, color: "text-purple-500" },
                ].map((award, idx) => (
                    <div key={idx} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 text-center hover:-translate-y-1 transition-transform hover:shadow-md">
                        <div className={`w-12 h-12 mx-auto rounded-full bg-slate-50 flex items-center justify-center ${award.color} mb-4`}>
                            <award.icon size={24} />
                        </div>
                        <h5 className="font-bold text-slate-900 mb-1">{award.title}</h5>
                        <p className="text-sm text-slate-500 mb-2">{award.org}</p>
                        <span className="inline-block px-3 py-1 bg-slate-100 text-slate-600 text-xs font-bold rounded-full">
                            {award.year}
                        </span>
                    </div>
                ))}
            </div>
        </div>

      </div>
    </section>
  );
};
