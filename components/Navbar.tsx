
import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, ChevronDown, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { NAV_ITEMS, SERVICES } from '../constants';
import { supabase } from '../lib/supabase';
import { SiteSettings } from '../types';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isTreatmentsMobileOpen, setIsTreatmentsMobileOpen] = useState(false);
  const [settings, setSettings] = useState<SiteSettings | null>(null);

  useEffect(() => {
    const fetchSettings = async () => {
      const { data } = await supabase.from('site_settings').select('*').eq('id', 1).single();
      if (data) setSettings(data);
    };
    fetchSettings();
  }, []);

  // Helper function to get link path based on service title
  const getServiceLink = (title: string) => {
    switch(title) {
        case 'Dental Laser & Teeth Whitening': return '/laser-dentistry';
        case 'Dental Laser': return '/laser-dentistry';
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
        default: return '/#services';
    }
  };

  const showBranding = settings?.show_branding_assets !== false; // default true
  const showIdentity = settings?.show_site_identity !== false; // default true

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm border-b border-slate-100 transition-all duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex justify-between items-center py-2 min-h-[5rem] transition-all duration-200">
          {/* Logo area */}
          <Link to="/" className="flex-shrink-0 flex items-center gap-2 group">
            {showBranding && (
                settings?.logo_url ? (
                    <img 
                        src={settings.logo_url} 
                        alt="Logo" 
                        style={{ 
                            width: settings.logo_width ? `${settings.logo_width}px` : 'auto',
                            height: settings.logo_height ? `${settings.logo_height}px` : '40px',
                            objectFit: 'contain'
                        }}
                        className="transition-transform group-hover:scale-105"
                    />
                ) : (
                    <div className="w-10 h-10 bg-brand-600 rounded-lg flex items-center justify-center text-white font-bold text-xl group-hover:bg-brand-700 transition-colors">
                    {settings?.site_title ? settings.site_title.charAt(0) : 'S'}
                    </div>
                )
            )}
            
            {showIdentity && (
                <div className="flex flex-col">
                  <span className="font-bold text-slate-900 text-lg leading-tight group-hover:text-brand-700 transition-colors">
                      {settings?.site_title || "Smile 'n' Shine"}
                  </span>
                  <span className="text-xs text-brand-600 font-medium tracking-wide">
                      {settings?.site_tagline || "DENTAL CARE CENTRE"}
                  </span>
                </div>
            )}
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
            {NAV_ITEMS.map((item) => {
              if (item.label === 'Treatments') {
                return (
                  <div key={item.label} className="group">
                    <button 
                      className="flex items-center gap-1 text-slate-600 hover:text-brand-600 font-medium transition-colors text-sm py-6 focus:outline-none"
                    >
                      {item.label}
                      <ChevronDown size={14} className="mt-0.5 group-hover:rotate-180 transition-transform duration-200" />
                    </button>
                    
                    {/* Mega Menu */}
                    <div className="absolute top-full left-0 w-full px-4 sm:px-6 lg:px-8 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-4 group-hover:translate-y-0 z-50">
                        <div className="bg-white rounded-b-2xl rounded-t-lg shadow-xl border border-slate-100 p-8 grid grid-cols-12 gap-8">
                            
                            {/* Left Side: Featured / Intro */}
                            <div className="col-span-3 bg-brand-50/50 rounded-xl p-6 flex flex-col justify-between border border-brand-100">
                                <div>
                                    <h4 className="font-bold text-brand-900 text-lg mb-2">Our Specialities</h4>
                                    <p className="text-sm text-brand-700/80 mb-6 leading-relaxed">
                                        We offer comprehensive dental care solutions using state-of-the-art technology and specialized doctors.
                                    </p>
                                </div>
                                <Link to="/services" className="text-sm font-bold text-brand-600 hover:text-brand-700 flex items-center gap-2 group/link">
                                    View All Services <ArrowRight size={16} className="group-hover/link:translate-x-1 transition-transform" />
                                </Link>
                            </div>

                            {/* Right Side: Grid of Services */}
                            <div className="col-span-9 grid grid-cols-3 gap-x-6 gap-y-4">
                                {SERVICES.map((service, idx) => {
                                    const linkPath = getServiceLink(service.title);
                                    
                                    // Check if it's one of our special internal routes
                                    const isSpecialRoute = linkPath.startsWith('/') && !linkPath.startsWith('/#');

                                    if (isSpecialRoute) {
                                        return (
                                            <Link to={linkPath} key={idx} className="flex items-start gap-3 p-2 -ml-2 rounded-lg hover:bg-slate-50 transition-colors group/item">
                                                <div className="mt-1 w-8 h-8 rounded-full bg-slate-100 text-brand-500 flex items-center justify-center flex-shrink-0 group-hover/item:bg-brand-600 group-hover/item:text-white transition-all">
                                                    <service.icon size={16} />
                                                </div>
                                                <div>
                                                    <h5 className="font-semibold text-slate-900 text-sm mb-0.5 group-hover/item:text-brand-600 transition-colors line-clamp-1">{service.title}</h5>
                                                    <p className="text-xs text-slate-500 line-clamp-1">{service.description}</p>
                                                </div>
                                            </Link>
                                        );
                                    } else {
                                        return (
                                            <a href={linkPath} key={idx} className="flex items-start gap-3 p-2 -ml-2 rounded-lg hover:bg-slate-50 transition-colors group/item">
                                                <div className="mt-1 w-8 h-8 rounded-full bg-slate-100 text-brand-500 flex items-center justify-center flex-shrink-0 group-hover/item:bg-brand-600 group-hover/item:text-white transition-all">
                                                    <service.icon size={16} />
                                                </div>
                                                <div>
                                                    <h5 className="font-semibold text-slate-900 text-sm mb-0.5 group-hover/item:text-brand-600 transition-colors line-clamp-1">{service.title}</h5>
                                                    <p className="text-xs text-slate-500 line-clamp-1">{service.description}</p>
                                                </div>
                                            </a>
                                        );
                                    }
                                })}
                            </div>
                        </div>
                    </div>
                  </div>
                );
              }

              // Use Link for internal pages
              if (['About Us', 'Dental Tourism', 'Contact Us', 'Infection Control', 'Dental Laser'].includes(item.label)) {
                  return (
                    <Link
                        key={item.label}
                        to={item.href}
                        className="text-slate-600 hover:text-brand-600 font-medium transition-colors text-sm py-2"
                    >
                        {item.label}
                    </Link>
                  );
              }

              return (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-slate-600 hover:text-brand-600 font-medium transition-colors text-sm py-2"
                >
                  {item.label}
                </a>
              );
            })}
            <Link
              to="/contact-us"
              className="bg-brand-600 text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-brand-700 transition-colors flex items-center gap-2 shadow-lg shadow-brand-500/20 hover:shadow-brand-500/30"
            >
              <Phone size={16} />
              Book Appointment
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-600 hover:text-brand-600 focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 absolute w-full shadow-lg max-h-[85vh] overflow-y-auto">
          <div className="px-4 pt-2 pb-6 space-y-2">
            {NAV_ITEMS.map((item) => {
               if (item.label === 'Treatments') {
                   return (
                       <div key={item.label} className="border-b border-slate-50 pb-2">
                           <button 
                                onClick={() => setIsTreatmentsMobileOpen(!isTreatmentsMobileOpen)}
                                className="w-full flex items-center justify-between px-3 py-3 text-base font-medium text-slate-700 hover:text-brand-600 rounded-md"
                           >
                                {item.label}
                                <ChevronDown size={16} className={`transition-transform duration-200 ${isTreatmentsMobileOpen ? 'rotate-180' : ''}`} />
                           </button>
                           {isTreatmentsMobileOpen && (
                               <div className="pl-4 pr-2 grid grid-cols-1 gap-1 bg-slate-50/50 rounded-lg py-2 my-1">
                                   <Link 
                                       to="/services"
                                       onClick={() => setIsOpen(false)}
                                       className="flex items-center gap-3 px-3 py-2.5 text-sm font-bold text-brand-600 hover:bg-slate-100 rounded-md"
                                   >
                                       View All Services <ArrowRight size={14} />
                                   </Link>
                                   {SERVICES.map((service, idx) => {
                                       const linkPath = getServiceLink(service.title);
                                       const isSpecialRoute = linkPath.startsWith('/') && !linkPath.startsWith('/#');
                                       
                                       if (isSpecialRoute) {
                                           return (
                                               <Link 
                                                   key={idx}
                                                   to={linkPath}
                                                   onClick={() => setIsOpen(false)}
                                                   className="flex items-center gap-3 px-3 py-2.5 text-sm text-slate-600 hover:text-brand-600 hover:bg-slate-100 rounded-md"
                                               >
                                                   <div className="w-6 h-6 rounded-full bg-white border border-slate-200 flex items-center justify-center text-brand-500 shrink-0">
                                                      <service.icon size={12} />
                                                   </div>
                                                   {service.title}
                                               </Link>
                                           );
                                       } else {
                                           return (
                                               <a 
                                                   key={idx}
                                                   href={linkPath}
                                                   onClick={() => setIsOpen(false)}
                                                   className="flex items-center gap-3 px-3 py-2.5 text-sm text-slate-600 hover:text-brand-600 hover:bg-slate-100 rounded-md"
                                               >
                                                   <div className="w-6 h-6 rounded-full bg-white border border-slate-200 flex items-center justify-center text-brand-500 shrink-0">
                                                      <service.icon size={12} />
                                                   </div>
                                                   {service.title}
                                               </a>
                                           );
                                       }
                                   })}
                               </div>
                           )}
                       </div>
                   );
               }
               
               if (['About Us', 'Dental Tourism', 'Contact Us', 'Infection Control', 'Dental Laser'].includes(item.label)) {
                   return (
                       <Link
                            key={item.label}
                            to={item.href}
                            onClick={() => setIsOpen(false)}
                            className="block px-3 py-3 text-base font-medium text-slate-700 hover:text-brand-600 hover:bg-slate-50 rounded-md"
                        >
                            {item.label}
                        </Link>
                   );
               }

               return (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="block px-3 py-3 text-base font-medium text-slate-700 hover:text-brand-600 hover:bg-slate-50 rounded-md"
                  >
                    {item.label}
                  </a>
               );
            })}
            <div className="pt-4">
              <Link
                to="/contact-us"
                onClick={() => setIsOpen(false)}
                className="w-full bg-brand-600 text-white px-4 py-3 rounded-lg text-center font-semibold hover:bg-brand-700 block shadow-md"
              >
                Book Appointment
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};