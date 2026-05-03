import React, { useEffect } from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { SERVICES } from '../constants';
import { Phone, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export const AllServices: React.FC = () => {
  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const getServiceLink = (title: string) => {
    switch(title) {
        case 'Laser Dental & Teeth Whitening': return '/laser-dentistry';
        case 'Dental Laser & Teeth Whitening': return '/laser-dentistry';
        case 'Laser Dentistry': return '/laser-dentistry';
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
        default: return '/contact-us';
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-slate-900 pt-32 pb-20 px-4 sm:px-6 lg:px-8 text-center relative overflow-hidden">
             {/* Background Gradients */}
            <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-brand-600 rounded-full opacity-20 blur-3xl"></div>
            <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 bg-blue-600 rounded-full opacity-20 blur-3xl"></div>
            
            <div className="relative z-10 max-w-4xl mx-auto">
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
                    World-Class <span className="text-brand-400">Dental Services</span>
                </h1>
                <p className="text-slate-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
                    We offer comprehensive dental care solutions using state-of-the-art technology and specialized doctors for every need.
                </p>
            </div>
        </section>

        {/* Services Grid */}
        <section className="py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {SERVICES.map((service, idx) => {
                        const linkUrl = getServiceLink(service.title);
                        const isInternalPage = linkUrl.startsWith('/') && !linkUrl.startsWith('/#');

                        return (
                            <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-slate-100 group flex flex-col">
                                <div className="w-16 h-16 bg-brand-50 rounded-2xl flex items-center justify-center text-brand-600 mb-6 group-hover:bg-brand-600 group-hover:text-white transition-colors shadow-sm">
                                    <service.icon size={32} />
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
                                <p className="text-slate-600 leading-relaxed mb-6 flex-grow">
                                    {service.description}
                                </p>
                                
                                <div className="mt-auto pt-6 border-t border-slate-50">
                                    <ul className="mb-6 space-y-2">
                                        <li className="flex items-center gap-2 text-sm text-slate-500">
                                            <CheckCircle2 size={14} className="text-emerald-500" /> Specialized Doctors
                                        </li>
                                        <li className="flex items-center gap-2 text-sm text-slate-500">
                                            <CheckCircle2 size={14} className="text-emerald-500" /> Advanced Technology
                                        </li>
                                    </ul>
                                    {isInternalPage ? (
                                        <Link 
                                            to={linkUrl}
                                            className="inline-flex items-center text-brand-600 font-bold text-sm hover:text-brand-700 hover:underline decoration-2 underline-offset-4 transition-all"
                                        >
                                            Learn More <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                                        </Link>
                                    ) : (
                                        <Link 
                                            to={linkUrl}
                                            className="inline-flex items-center text-brand-600 font-bold text-sm hover:text-brand-700 hover:underline decoration-2 underline-offset-4 transition-all"
                                        >
                                            Book Consultation <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                                        </Link>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>

        {/* CTA Section */}
        <section className="bg-white py-20 border-t border-slate-100">
             <div className="max-w-5xl mx-auto px-4 text-center bg-brand-50 rounded-3xl p-10 md:p-16 border border-brand-100">
                <h2 className="text-3xl font-bold text-slate-900 mb-4">Ready to transform your smile?</h2>
                <p className="text-slate-600 mb-8 text-lg max-w-2xl mx-auto">
                    Book an appointment with our specialists today and experience world-class dental care in a comfortable environment.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link to="/contact-us" className="inline-flex items-center justify-center px-8 py-4 bg-brand-600 text-white rounded-xl font-bold hover:bg-brand-700 transition-colors shadow-lg shadow-brand-500/20">
                        <Phone size={20} className="mr-2" /> Book Appointment
                    </Link>
                    <Link to="/" className="inline-flex items-center justify-center px-8 py-4 bg-white text-slate-700 rounded-xl font-bold hover:bg-slate-50 transition-colors border border-slate-200">
                        Back to Home
                    </Link>
                </div>
             </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};