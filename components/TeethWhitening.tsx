import React, { useEffect } from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { Link } from 'react-router-dom';
import { Sparkles, Zap, Coffee, Clock, Ban, HelpCircle, Sun, Phone, CheckCircle2, AlertTriangle, Smile, ShieldCheck } from 'lucide-react';

export const TeethWhitening: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-slate-900 pt-32 pb-24 px-4 sm:px-6 lg:px-8 text-center relative overflow-hidden">
             <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-cyan-500 rounded-full opacity-20 blur-3xl"></div>
             <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 bg-blue-600 rounded-full opacity-20 blur-3xl"></div>
             
             <div className="relative z-10 max-w-4xl mx-auto">
                 <span className="inline-block py-1 px-3 rounded-full bg-white/10 border border-white/20 text-cyan-200 text-sm font-semibold mb-6">
                    Cosmetic Dentistry
                 </span>
                 <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-8 tracking-tight leading-tight">
                     Reveal Your <br/>
                     <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-white">Brightest Smile</span>
                 </h1>
                 <p className="text-slate-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-10">
                     Experience ZOOM! Advanced Power — the world's top-ranked teeth whitening system. Restore your natural shine safely in just one hour.
                 </p>
                 <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <a href="#contact" className="inline-flex items-center justify-center px-8 py-3.5 bg-cyan-600 text-white rounded-xl font-bold hover:bg-cyan-700 transition-colors shadow-lg hover:shadow-cyan-500/30">
                        Book Whitening Session
                    </a>
                 </div>
             </div>
        </section>

        {/* Intro Section */}
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 className="text-3xl font-bold text-slate-900 mb-6">Professional Teeth Bleaching</h2>
                        <div className="space-y-4 text-slate-600 text-lg leading-relaxed">
                            <p>
                                Teeth whitening restores the natural shine to stained or discolored teeth. While over-the-counter solutions exist, unproven products might cause damage instead of results. Always consult a trained dentist.
                            </p>
                            <p>
                                Smile 'n' Shine serves patients with <strong>ZOOM! ADVANCED POWER</strong>, considered the top-ranked system globally. It uses a specific sodium arc bulb or high-powered LED technology to activate a translucent bleaching gel, penetrating enamel to lighten stains effectively.
                            </p>
                            <div className="mt-6 flex gap-4">
                                <div className="flex items-center gap-2 bg-cyan-50 px-4 py-2 rounded-lg border border-cyan-100 text-cyan-800 font-medium">
                                    <Clock size={18} /> 1 Hour Procedure
                                </div>
                                <div className="flex items-center gap-2 bg-blue-50 px-4 py-2 rounded-lg border border-blue-100 text-blue-800 font-medium">
                                    <ShieldCheck size={18} /> Safe & Effective
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="relative">
                        <div className="absolute inset-0 bg-cyan-100 rounded-2xl transform rotate-3 opacity-50"></div>
                        <img 
                            src="https://ojxtsjmowvocewzwglbl.supabase.co/storage/v1/object/public/images/site-assets/zoomteeth.jpg" 
                            alt="Bright Smile" 
                            className="relative rounded-2xl shadow-xl w-full h-auto object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-500"
                        />
                    </div>
                </div>
            </div>
        </section>

        {/* Causes of Discoloration */}
        <section className="py-20 bg-slate-50 border-y border-slate-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-cyan-600 font-bold uppercase tracking-wide text-sm mb-2">Understanding Stains</h2>
                    <h3 className="text-3xl font-bold text-slate-900">What Causes Discoloration?</h3>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 text-center hover:-translate-y-1 transition-transform">
                        <div className="w-12 h-12 bg-amber-50 rounded-full flex items-center justify-center text-amber-700 mx-auto mb-4">
                            <Coffee size={24} />
                        </div>
                        <h4 className="font-bold text-slate-900">Coffee & Tea</h4>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 text-center hover:-translate-y-1 transition-transform">
                        <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center text-slate-600 mx-auto mb-4">
                            <Ban size={24} />
                        </div>
                        <h4 className="font-bold text-slate-900">Tobacco Use</h4>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 text-center hover:-translate-y-1 transition-transform">
                        <div className="w-12 h-12 bg-purple-50 rounded-full flex items-center justify-center text-purple-600 mx-auto mb-4">
                            <Clock size={24} />
                        </div>
                        <h4 className="font-bold text-slate-900">Advancing Age</h4>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 text-center hover:-translate-y-1 transition-transform">
                        <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center text-red-600 mx-auto mb-4">
                            <AlertTriangle size={24} />
                        </div>
                        <h4 className="font-bold text-slate-900">Medications/Trauma</h4>
                    </div>
                </div>
            </div>
        </section>

        {/* Technology & Benefits */}
        <section className="py-20 bg-slate-900 text-white">
             <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div>
                        <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                            <Zap className="text-yellow-400" /> Advanced Power Technology
                        </h3>
                        <p className="text-slate-300 leading-relaxed mb-6">
                            Our Zoom! system utilizes a scientifically prepared translucent bleaching gel. When exposed to our special light source, the crystals in the gel absorb energy and penetrate the enamel to break down stains.
                        </p>
                        <ul className="space-y-4">
                            <li className="flex items-center gap-3 text-cyan-200">
                                <Sun size={20} /> Sodium Arc Bulb or High Powered LED
                            </li>
                            <li className="flex items-center gap-3 text-cyan-200">
                                <CheckCircle2 size={20} /> Immediate results in one sitting
                            </li>
                            <li className="flex items-center gap-3 text-cyan-200">
                                <ShieldCheck size={20} /> Safety of a professional setting
                            </li>
                        </ul>
                    </div>
                    <div className="bg-white/5 p-8 rounded-2xl border border-white/10 backdrop-blur-sm">
                        <h4 className="text-xl font-bold mb-4 flex items-center gap-2"><Smile className="text-cyan-400"/> The Confidence Boost</h4>
                        <p className="text-slate-300 leading-relaxed mb-4">
                            "Whiter and clean teeth make you look younger and attractive."
                        </p>
                        <p className="text-slate-300 leading-relaxed">
                            Whether for a job interview, an important presentation, or a personal milestone, a bright smile boosts self-confidence. When you smile with confidence, the whole world smiles with you.
                        </p>
                        <div className="mt-6 text-sm text-slate-400">
                            *Over 4 million people have benefited from the Philips Zoom system.
                        </div>
                    </div>
                </div>
             </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 bg-white">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                 <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center flex items-center justify-center gap-3">
                    <HelpCircle className="text-cyan-600" /> Frequently Asked Questions
                </h2>

                <div className="space-y-6">
                    <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
                        <h4 className="font-bold text-slate-900 mb-2">Who can benefit from Zoom?</h4>
                        <p className="text-slate-600 text-sm">Anyone over 13 years of age with good health and teeth free of decay/calculus. <span className="text-red-500 font-semibold">Pregnant or lactating women must not go for this treatment.</span></p>
                    </div>

                    <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
                        <h4 className="font-bold text-slate-900 mb-2">Does it work on everyone?</h4>
                        <p className="text-slate-600 text-sm">Yellow staining from aging, tobacco, and cola removes perfectly. Grey shading from tetracycline may have less dramatic results but still positive ones. Persistent stains may require a combination of Chairside and Take-Home products.</p>
                    </div>

                    <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
                        <h4 className="font-bold text-slate-900 mb-2">Can pregnant women bleach?</h4>
                        <p className="text-slate-600 text-sm">No. Experiments have not been carried out to measure potential effects, so it is advised to avoid.</p>
                    </div>

                    <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
                        <h4 className="font-bold text-slate-900 mb-2">What about patients treated with Botox/Restylane?</h4>
                        <p className="text-slate-600 text-sm">Consult the doctor. Proper isolation ensures no light blasting affects treated areas.</p>
                    </div>

                    <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
                        <h4 className="font-bold text-slate-900 mb-2">How often can I Zoom?</h4>
                        <p className="text-slate-600 text-sm">There is no limit, but more sittings do not necessarily yield whiter results once maximum brightness is achieved. Generally, wait a week between procedures if repeating.</p>
                    </div>

                    <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
                        <h4 className="font-bold text-slate-900 mb-2">Why professional whitening?</h4>
                        <p className="text-slate-600 text-sm">Over-the-counter solutions cannot match the efficiency of professional whitening formulas or the safety of having a dental professional oversee the process.</p>
                    </div>
                </div>
            </div>
        </section>

        {/* CTA */}
        <section id="contact" className="py-20 bg-cyan-50 border-t border-cyan-100">
             <div className="max-w-5xl mx-auto px-4 text-center">
                <h2 className="text-3xl font-bold text-slate-900 mb-4">Get the Perfect Smile Today</h2>
                <p className="text-slate-600 mb-8 text-lg max-w-2xl mx-auto">
                    Don't hide your smile. Let us help you shine with confidence.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link to="/contact-us" className="inline-flex items-center justify-center px-8 py-4 bg-cyan-600 text-white rounded-xl font-bold hover:bg-cyan-700 transition-colors shadow-lg shadow-cyan-500/20">
                        <Phone size={20} className="mr-2" /> Book Appointment
                    </Link>
                    <Link to="/services" className="inline-flex items-center justify-center px-8 py-4 bg-white text-slate-700 rounded-xl font-bold hover:bg-slate-50 transition-colors border border-slate-200">
                        View All Services
                    </Link>
                </div>
             </div>
        </section>

      </main>
      <Footer />
    </div>
  );
};