
import React, { useEffect } from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight, Phone, Zap, ShieldCheck, Activity, Sparkles, Smile, Award, Loader2 } from 'lucide-react';
import { usePageContent } from '../hooks/usePageContent';

export const LaserDentistry: React.FC = () => {
  const { content, loading } = usePageContent('laser-dentistry');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const benefits = [
    { title: "Minimal / No Pain", desc: "Advanced laser technology ensures a much more comfortable experience compared to traditional methods.", icon: Smile },
    { title: "No Bleeding, No Stitches", icon: ShieldCheck },
    { title: "Faster Healing", icon: Activity },
    { title: "High Precision", icon: Zap },
    { title: "Safer, Sterilized Treatment", icon: ShieldCheck }
  ];

  const treatments = [
    { title: "Gum Treatment (No Surgery)" },
    { title: "Teeth Whitening" },
    { title: "Ulcer Relief" },
    { title: "Smile Design / Gum Contouring" },
    { title: "Root Canal Disinfection" }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#f0f7ff]">
      <Navbar />
      <main className="flex-grow pt-24 pb-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Poster Layout */}
            <div className="bg-white rounded-[2rem] shadow-2xl overflow-hidden border border-brand-100 flex flex-col">
                
                {/* Header with Logo and NABH */}
                <div className="p-8 flex justify-between items-center bg-white border-b border-slate-100">
                    <div className="flex items-center gap-4">
                        <div className="w-16 h-16 sm:w-20 sm:h-20 bg-brand-600 rounded-full flex items-center justify-center p-1 shadow-lg">
                            {/* Replicating the NABH/Logo style with a div since I don't have the exact logo SVG */}
                            <div className="w-full h-full bg-white rounded-full flex items-center justify-center overflow-hidden border-2 border-brand-500">
                                <span className="text-brand-700 font-black text-xs text-center leading-[0.8rem]">NABH<br/><span className="text-[0.5rem] font-bold">ACCREDITED</span></span>
                            </div>
                        </div>
                        <div className="flex flex-col">
                            <h2 className="text-2xl sm:text-3xl font-black text-[#0c2a63] uppercase tracking-tight leading-none">Smile 'n' Shine</h2>
                            <p className="text-sm sm:text-base font-bold text-brand-600 tracking-[0.2em] uppercase">Dental Care Centre</p>
                        </div>
                    </div>
                </div>

                {/* Main Hero Area */}
                <div className="relative bg-gradient-to-r from-[#1a3a7a] to-[#2659ce] py-16 px-8 text-center overflow-hidden">
                    {/* Decorative Background Elements */}
                    <div className="absolute top-0 left-0 w-full h-full opacity-10">
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border-[40px] border-white rounded-full"></div>
                    </div>
                    
                    <div className="relative z-10">
                        <h1 className="text-6xl sm:text-8xl font-black text-white mb-4 tracking-tighter uppercase italic leading-none drop-shadow-2xl">
                            Dental Laser
                        </h1>
                        <div className="flex items-center justify-center gap-4 text-white/90 text-xl sm:text-2xl font-bold italic">
                            <div className="h-[2px] w-12 bg-white/50"></div>
                            <span>Advanced • Painless • Precise Dental Care</span>
                            <div className="h-[2px] w-12 bg-white/50"></div>
                        </div>
                    </div>
                </div>

                {/* Body Content */}
                <div className="p-8 lg:p-12">
                    <div className="text-center mb-12">
                        <p className="text-[#0c2a63] text-xl font-bold mb-2">At Smile 'n' Shine Dental Care Centre, Gurgaon</p>
                        <h3 className="text-brand-600 text-3xl font-black italic uppercase">NABH Accredited Since 2003</h3>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                        {/* Information Columns */}
                        <div className="space-y-10">
                            {/* Benefits Segment */}
                            <div>
                                <h4 className="inline-block bg-emerald-600 text-white font-black px-6 py-2 rounded-lg text-lg uppercase tracking-wide mb-6 shadow-md italic">
                                    Benefits of Dental Laser
                                </h4>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {benefits.map((benefit, idx) => (
                                        <div key={idx} className="flex items-center gap-3 bg-slate-50 p-3 rounded-xl border border-slate-100 hover:border-emerald-200 transition-colors">
                                            <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 shrink-0">
                                                {benefit.icon ? <benefit.icon size={20} /> : <CheckCircle2 size={20} />}
                                            </div>
                                            <span className="font-bold text-[#0c2a63]">{benefit.title}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Treatments Segment */}
                            <div>
                                <h4 className="inline-block bg-[#1a3a7a] text-white font-black px-6 py-2 rounded-lg text-lg uppercase tracking-wide mb-6 shadow-md italic">
                                    Dental Laser Treatments
                                </h4>
                                <ul className="space-y-3">
                                    {treatments.map((treatment, idx) => (
                                        <li key={idx} className="flex items-center gap-3 text-lg font-bold text-[#1a3a7a] hover:translate-x-1 transition-transform">
                                            <CheckCircle2 size={24} className="text-brand-500" />
                                            <span>{treatment.title}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        {/* Visuals Column */}
                        <div className="space-y-8">
                            <div className="relative rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white group bg-slate-100">
                            {content['main_laser_image'] ? (
                                <img 
                                    src={content['main_laser_image']} 
                                    alt="Advanced Dental Laser Procedure" 
                                    className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700"
                                />
                            ) : (
                                <div className="aspect-video flex items-center justify-center text-slate-400 font-bold italic">
                                    Main Image Area
                                </div>
                            )}
                            <div className="absolute inset-0 bg-gradient-to-t from-[#1a3a7a]/60 to-transparent"></div>
                            {/* Secondary Circular Image Overlay Like in Poster */}
                            <div className="absolute bottom-4 right-4 w-40 h-40 rounded-full border-4 border-white overflow-hidden shadow-xl hidden sm:block bg-slate-200">
                                {content['detail_laser_image'] ? (
                                    <img 
                                        src={content['detail_laser_image']} 
                                        alt="Laser Detail" 
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-[0.6rem] text-slate-500 font-bold uppercase text-center p-4">
                                        Detail Overlay
                                    </div>
                                )}
                            </div>
                        </div>

                            {/* Why Choose Us Segment */}
                            <div className="bg-[#f0f7ff] rounded-3xl p-8 border border-brand-100 shadow-sm">
                                <h4 className="flex items-center gap-3 bg-[#1a3a7a] text-white font-black px-6 py-2 rounded-lg text-lg uppercase tracking-wide mb-6 shadow-md italic w-fit">
                                    Why Choose Us?
                                </h4>
                                <div className="space-y-3">
                                    {[
                                        "NABH Accredited Clinic",
                                        "Advanced Dental Laser Technology",
                                        "Experienced Team",
                                        "International Sterilization Protocols",
                                        "Patient-Centric Care"
                                    ].map((item, idx) => (
                                        <div key={idx} className="flex items-center gap-3 text-brand-900 font-bold">
                                            <CheckCircle2 size={20} className="text-[#1a3a7a]" />
                                            <span>{item}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer CTA in Poster */}
                <div className="bg-[#1a3a7a] p-8 text-center flex flex-col sm:flex-row items-center justify-between gap-6 mt-auto">
                    <div className="text-white text-left">
                        <h4 className="text-2xl font-black italic">Book Your Painless Experience</h4>
                        <p className="text-brand-200">Consult with Gurgaon's Dental Laser Specialists since 2003</p>
                    </div>
                    <div className="flex gap-4">
                        <Link to="/contact-us" className="bg-white text-[#1a3a7a] px-8 py-4 rounded-xl font-black hover:bg-brand-50 transition-colors flex items-center gap-2 shadow-xl">
                            <Phone size={20} /> Book Appointment
                        </Link>
                    </div>
                </div>
            </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

