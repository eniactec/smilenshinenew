import React from 'react';
import { TEAM } from '../constants';

export const Team: React.FC = () => {
  return (
    <section id="team" className="py-20 bg-white scroll-mt-24 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-brand-600 font-bold uppercase tracking-wide text-sm mb-2">Our Specialists</h2>
          <h3 className="text-3xl font-bold text-slate-900 mb-4">Meet Our Expert Team</h3>
          <p className="text-slate-600">
            A multi-specialty team of dental experts dedicated to providing the best quality of dental care under one roof.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TEAM.map((member, idx) => (
            <div key={idx} className="bg-slate-50 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 group hover:-translate-y-1">
              <div className="aspect-[4/3] overflow-hidden relative">
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div className="p-6">
                <h4 className="text-xl font-bold text-slate-900 mb-1">{member.name}</h4>
                <p className="text-brand-600 font-medium text-sm mb-3 uppercase tracking-wide min-h-[1.25rem]">{member.role}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {member.credentials.map((cred, cIdx) => (
                    <span key={cIdx} className="px-2 py-0.5 bg-white text-slate-600 text-xs rounded font-medium border border-slate-200 shadow-sm">
                      {cred}
                    </span>
                  ))}
                </div>
                <p className="text-slate-600 text-sm leading-relaxed border-t border-slate-200 pt-4">
                  {member.bio}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};