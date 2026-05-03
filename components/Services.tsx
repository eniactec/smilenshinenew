
import React, { useState, useEffect } from 'react';
import { SERVICES } from '../constants';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

export const Services: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsToShow, setCardsToShow] = useState(3);

  // Resize handler to determine how many cards to show
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setCardsToShow(1);
      } else if (window.innerWidth < 1024) {
        setCardsToShow(2);
      } else {
        setCardsToShow(3);
      }
    };

    // Initial call
    handleResize();

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const totalSlides = SERVICES.length;
  // The maximum index we can slide to is (Total Items - Items Visible)
  const maxIndex = Math.max(0, totalSlides - cardsToShow);

  // Ensure currentIndex doesn't go out of bounds when screen resizes
  useEffect(() => {
    if (currentIndex > maxIndex) {
      setCurrentIndex(maxIndex);
    }
  }, [cardsToShow, maxIndex, currentIndex]);

  const nextSlide = () => {
    if (currentIndex < maxIndex) {
      setCurrentIndex(prev => prev + 1);
    }
  };

  const prevSlide = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  };
  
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
        default: return null;
    }
  };

  return (
    <section id="services" className="py-20 bg-slate-50 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header with Navigation */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-3xl text-center md:text-left">
            <h2 className="text-brand-600 font-bold uppercase tracking-wide text-sm mb-2">Our Expertise</h2>
            <h3 className="text-3xl font-bold text-slate-900 mb-4">Comprehensive Treatment Spectrum</h3>
            <p className="text-slate-600">
              We offer a complete spectrum of dental treatments under one roof, performed by a team of specialist doctors including Endodontists, Prosthodontists, and Orthodontists.
            </p>
          </div>

          {/* Nav Buttons */}
          <div className="flex items-center gap-3 justify-center md:justify-start w-full md:w-auto">
            <button 
              onClick={prevSlide}
              disabled={currentIndex === 0}
              className={`p-3 rounded-full border border-slate-200 transition-all ${
                currentIndex === 0 
                  ? 'text-slate-300 cursor-not-allowed bg-slate-100' 
                  : 'text-slate-600 hover:text-brand-600 hover:border-brand-200 hover:bg-white shadow-sm bg-white'
              }`}
              aria-label="Previous service"
            >
              <ChevronLeft size={24} />
            </button>
            <button 
              onClick={nextSlide}
              disabled={currentIndex >= maxIndex}
              className={`p-3 rounded-full border border-slate-200 transition-all ${
                currentIndex >= maxIndex 
                  ? 'text-slate-300 cursor-not-allowed bg-slate-100' 
                  : 'text-slate-600 hover:text-brand-600 hover:border-brand-200 hover:bg-white shadow-sm bg-white'
              }`}
              aria-label="Next service"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

        {/* Carousel Container */}
        <div className="relative overflow-hidden -mx-4 px-4 py-4"> 
          <div 
            className="flex transition-transform duration-500 ease-out will-change-transform"
            style={{ transform: `translateX(-${currentIndex * (100 / cardsToShow)}%)` }}
          >
            {SERVICES.map((service, idx) => {
                const linkUrl = getServiceLink(service.title);
                
                return (
                    <div 
                        key={idx} 
                        className="flex-shrink-0 px-4"
                        style={{ width: `${100 / cardsToShow}%` }}
                    >
                        <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-slate-100 group relative flex flex-col h-full">
                          <div className="w-14 h-14 bg-brand-50 rounded-xl flex items-center justify-center text-brand-600 mb-6 group-hover:bg-brand-600 group-hover:text-white transition-colors">
                            <service.icon size={28} />
                          </div>
                          <h4 className="text-xl font-bold text-slate-900 mb-3 line-clamp-1">{service.title}</h4>
                          <p className="text-slate-600 leading-relaxed mb-6 flex-grow line-clamp-3">
                            {service.description}
                          </p>
                          
                          {linkUrl && (
                            <Link to={linkUrl} className="mt-auto flex items-center text-brand-600 font-bold text-sm hover:text-brand-700">
                                 Learn more <ArrowRight size={16} className="ml-1" />
                                 <span className="absolute inset-0"></span>
                            </Link>
                          )}
                        </div>
                    </div>
                );
            })}
          </div>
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
