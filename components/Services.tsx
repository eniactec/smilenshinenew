import React from 'react';
import { SERVICES } from '../constants';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export const Services: React.FC = () => {
  
  const getServiceLink = (title: string) => {
    switch(title) {
        case 'Dental Implants': return '/dental-implants';
        case 'Child Dentistry': return '/child-dentistry';
        case 'Teeth Scaling': return '/teeth-scaling';
        case 'Orthodontics': return '/orthodontics';
        case 'Surgical & Non Surgical Extraction': return '/oral-surgery';
        case 'Tooth Colored Fillings & RCT': return '/root-canal';
        case 'Fixed-Partial Dentures': return '/crowns-bridges';
        case 'Teeth Whitening': return '/teeth-whitening';
        case 'Dental X-Ray': return '/digital-xrays';
        case 'Complete & Partial Dentures': return '/dentures';
        case 'Gum Surgeries': return '/gum-surgeries';
        case 'Laminates & Veneers': return '/laminates-veneers';
        case 'Preventive Dental Care': return '/preventive-care';
        default: return null;
    }
  };

  return (
    <section id="services" className="py-20 bg-slate-50 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-brand-600 font-bold uppercase tracking-wide text-sm mb-2">Our Expertise</h2>
          <h3 className="text-3xl font-bold text-slate-900 mb-4">Comprehensive Treatment Spectrum</h3>
          <p className="text-slate-600">
            We offer a complete spectrum of dental treatments under one roof, performed by a team of specialist doctors including Endodontists, Prosthodontists, and Orthodontists.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, idx) => {
            const linkUrl = getServiceLink(service.title);
            
            return (
                <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-slate-100 group relative flex flex-col">
                  <div className="w-14 h-14 bg-brand-50 rounded-xl flex items-center justify-center text-brand-600 mb-6 group-hover:bg-brand-600 group-hover:text-white transition-colors">
                    <service.icon size={28} />
                  </div>
                  <h4 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h4>
                  <p className="text-slate-600 leading-relaxed mb-6 flex-grow">
                    {service.description}
                  </p>
                  
                  {linkUrl && (
                    <Link to={linkUrl} className="mt-auto flex items-center text-brand-600 font-bold text-sm hover:text-brand-700">
                         Learn more <ArrowRight size={16} className="ml-1" />
                         <span className="absolute inset-0"></span>
                    </Link>
                  )}
                </div>
            );
          })}
        </div>
        
        <div className="mt-12 text-center">
             <Link 
                to="/services" 
                className="inline-flex items-center justify-center px-6 py-3 border border-brand-200 text-base font-semibold rounded-lg text-brand-700 bg-white hover:bg-brand-50 transition-colors"
             >
                View All Treatments <ArrowRight size={16} className="ml-2" />
             </Link>
        </div>
      </div>
    </section>
  );
};