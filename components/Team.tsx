
import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Loader2 } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { DB_Dentist } from '../types';

export const Team: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsToShow, setCardsToShow] = useState(3);
  const [team, setTeam] = useState<DB_Dentist[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch Team from DB
  useEffect(() => {
    const fetchTeam = async () => {
        try {
            const { data, error } = await supabase
                .from('dentists')
                .select('*')
                .eq('is_visible', true)
                .order('created_at', { ascending: true });
            
            if (error) throw error;
            if (data) setTeam(data);
        } catch (e) {
            console.error('Error fetching team:', e);
        } finally {
            setLoading(false);
        }
    };
    fetchTeam();
  }, []);

  // Resize handler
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
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const totalSlides = team.length;
  const maxIndex = Math.max(0, totalSlides - cardsToShow);

  useEffect(() => {
    if (currentIndex > maxIndex) {
      setCurrentIndex(maxIndex);
    }
  }, [cardsToShow, maxIndex, currentIndex]);

  const nextSlide = () => {
    if (currentIndex < maxIndex) setCurrentIndex(prev => prev + 1);
  };

  const prevSlide = () => {
    if (currentIndex > 0) setCurrentIndex(prev => prev - 1);
  };

  return (
    <section id="team" className="py-20 bg-white scroll-mt-24 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-3xl text-center md:text-left">
            <h2 className="text-brand-600 font-bold uppercase tracking-wide text-sm mb-2">Our Specialists</h2>
            <h3 className="text-3xl font-bold text-slate-900 mb-4">Meet Our Expert Team</h3>
            <p className="text-slate-600 max-w-2xl">
              A multi-specialty team of dental experts dedicated to providing the best quality of dental care under one roof.
            </p>
          </div>

          {/* Nav Buttons */}
          <div className="flex items-center gap-3 justify-center md:justify-start w-full md:w-auto">
            <button 
              onClick={prevSlide}
              disabled={currentIndex === 0}
              className={`p-3 rounded-full border border-slate-200 transition-all ${
                currentIndex === 0 
                  ? 'text-slate-300 cursor-not-allowed bg-slate-50' 
                  : 'text-slate-600 hover:text-brand-600 hover:border-brand-200 hover:bg-brand-50 shadow-sm'
              }`}
            >
              <ChevronLeft size={24} />
            </button>
            <button 
              onClick={nextSlide}
              disabled={currentIndex >= maxIndex}
              className={`p-3 rounded-full border border-slate-200 transition-all ${
                currentIndex >= maxIndex 
                  ? 'text-slate-300 cursor-not-allowed bg-slate-50' 
                  : 'text-slate-600 hover:text-brand-600 hover:border-brand-200 hover:bg-brand-50 shadow-sm'
              }`}
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

        {/* Content */}
        {loading ? (
            <div className="py-20 flex justify-center text-brand-600"><Loader2 className="animate-spin" size={32} /></div>
        ) : team.length === 0 ? (
            <div className="py-12 text-center text-slate-500 italic bg-slate-50 rounded-xl">Our team list is currently being updated.</div>
        ) : (
            <div className="relative overflow-hidden -mx-4 px-4 py-4"> 
            <div 
                className="flex transition-transform duration-500 ease-out will-change-transform"
                style={{ transform: `translateX(-${currentIndex * (100 / cardsToShow)}%)` }}
            >
                {team.map((member, idx) => (
                <div 
                    key={member.id || idx} 
                    className="flex-shrink-0 px-4"
                    style={{ width: `${100 / cardsToShow}%` }}
                >
                    <div className="h-full bg-slate-50 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 group flex flex-col">
                    <div className="aspect-[4/3] overflow-hidden relative bg-slate-200">
                        {member.image_url ? (
                            <img 
                            src={member.image_url} 
                            alt={member.name} 
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                        ) : (
                            <div className="w-full h-full flex items-center justify-center text-slate-400 font-bold bg-slate-200">
                                {member.name.charAt(0)}
                            </div>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                    <div className="p-6 flex flex-col flex-grow">
                        <h4 className="text-xl font-bold text-slate-900 mb-1">{member.name}</h4>
                        <p className="text-brand-600 font-medium text-sm mb-3 uppercase tracking-wide min-h-[1.25rem]">
                            {member.specialization}
                        </p>
                        <div className="flex flex-wrap gap-2 mb-4">
                        {member.credentials?.map((cred, cIdx) => (
                            <span key={cIdx} className="px-2 py-0.5 bg-white text-slate-600 text-xs rounded font-medium border border-slate-200 shadow-sm">
                            {cred}
                            </span>
                        ))}
                        </div>
                        <p className="text-slate-600 text-sm leading-relaxed border-t border-slate-200 pt-4 mt-auto">
                        {member.bio || `Specialist at Smile 'n' Shine.`}
                        </p>
                    </div>
                    </div>
                </div>
                ))}
            </div>
            </div>
        )}
        
        {maxIndex > 0 && (
            <div className="flex justify-center mt-8 gap-2">
                {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
                    <button
                        key={idx}
                        onClick={() => setCurrentIndex(idx)}
                        className={`h-2 rounded-full transition-all duration-300 ${
                            idx === currentIndex ? 'w-8 bg-brand-600' : 'w-2 bg-slate-300 hover:bg-slate-400'
                        }`}
                        aria-label={`Go to slide ${idx + 1}`}
                    />
                ))}
            </div>
        )}

      </div>
    </section>
  );
};
