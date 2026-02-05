
import React, { useEffect } from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { Link } from 'react-router-dom';
import { Sparkles, ShieldCheck, Clock, Activity, AlertCircle, Phone, CheckCircle2, Zap } from 'lucide-react';
import { usePageContent } from '../hooks/usePageContent';

export const TeethScaling: React.FC = () => {
  const { content } = usePageContent('teeth-scaling');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-slate-900 pt-32 pb-24 px-4 sm:px-6 lg:px-8 text-center relative overflow-hidden">
             <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-emerald-500 rounded-full opacity-20 blur-3xl"></div>
             <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 bg-brand-400 rounded-full opacity-20 blur-3xl"></div>
             
             <div className="relative z-10 max-w-4xl mx-auto">
                 <span className="inline-block py-1 px-3 rounded-full bg-white/10 border border-white/20 text-emerald-200 text-sm font-semibold mb-6">
                    Preventive Care & Gum Health
                 </span>
                 <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-8 tracking-tight leading-tight">
                     Professional <br/>
                     <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 to-white">Scaling & Gum Care</span>
                 </h1>
                 <p className="text-slate-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-10">
                     Keep your gums healthy and your smile bright. Professional cleaning removes plaque and tartar that brushing leaves behind.
                 </p>
                 <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <a href="#contact" className="inline-flex items-center justify-center px-8 py-3.5 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-700 transition-colors shadow-lg hover:shadow-emerald-500/30">
                        Book Cleaning
                    </a>
                 </div>
             </div>
        </section>

        {/* Introduction: What is Scaling? */}
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 className="text-3xl font-bold text-slate-900 mb-6">What is Scaling?</h2>
                        <div className="space-y-4 text-slate-600 text-lg leading-relaxed">
                            <p>
                                Scaling is a significant procedure that keeps gums and teeth healthy and firm. It involves removing infected deposits like plaque, calculus, stains, and other harmful elements from the tooth surface.
                            </p>
                            <p>
                                If these elements are not removed, they can cause infection, loosening of gums, and eventually tooth loss (pyorrhoea). Scaling is a safe, new-age process that, when done routinely, does not damage the tooth surface in any way.
                            </p>
                            <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-lg flex items-start gap-3 mt-4">
                                <Clock className="text-emerald-600 flex-shrink-0 mt-1" size={20} />
                                <p className="text-emerald-900 text-sm font-medium">
                                    We at Smile 'n' Shine Dental Care Centre suggest patients get scaling done once every six months for optimum oral health.
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="relative">
                        <div className="absolute inset-0 bg-emerald-100 rounded-2xl transform rotate-3 opacity-50"></div>
                        <img 
                            src={content['intro_image'] || "https://images.unsplash.com/photo-1626736985932-c0df2ae07a2e?auto=format&fit=crop&q=80&w=1000"} 
                            alt="Dental Scaling Procedure" 
                            className="relative rounded-2xl shadow-xl w-full h-auto object-cover"
                        />
                    </div>
                </div>
            </div>
        </section>

        {/* The Problem: Plaque & Tartar */}
        <section className="py-20 bg-slate-50 border-y border-slate-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-emerald-600 font-bold uppercase tracking-wide text-sm mb-2">Understanding the Enemy</h2>
                    <h3 className="text-3xl font-bold text-slate-900">Why Brush & Floss Isn't Enough</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Plaque */}
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                        <div className="w-12 h-12 bg-amber-50 rounded-full flex items-center justify-center text-amber-600 mb-6">
                            <AlertCircle size={24} />
                        </div>
                        <h4 className="text-xl font-bold text-slate-900 mb-3">What is Plaque?</h4>
                        <p className="text-slate-600 leading-relaxed">
                            A soft, colorless film of bacteria and food particles that forms on teeth. If not cleaned within 10-14 hours, it mineralizes into tartar.
                        </p>
                    </div>

                    {/* Tartar */}
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                        <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center text-red-600 mb-6">
                            <ShieldCheck size={24} />
                        </div>
                        <h4 className="text-xl font-bold text-slate-900 mb-3">The Tartar Threat</h4>
                        <p className="text-slate-600 leading-relaxed">
                            Once plaque hardens into tartar (calculus), it <strong>cannot</strong> be removed by brushing. It requires professional scaling to be removed.
                        </p>
                    </div>

                    {/* The Consequence */}
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                        <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 mb-6">
                            <Activity size={24} />
                        </div>
                        <h4 className="text-xl font-bold text-slate-900 mb-3">Why Scaling is Vital</h4>
                        <p className="text-slate-600 leading-relaxed">
                            Without scaling, tartar leads to gum pockets, bacterial growth, bone loss, and loose teeth. It prevents extensive gum surgeries later.
                        </p>
                    </div>
                </div>
            </div>
        </section>

        {/* The Procedure */}
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div className="order-2 md:order-1">
                        <div className="bg-slate-900 text-white p-8 rounded-3xl relative overflow-hidden">
                             <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-brand-500 rounded-full opacity-20 blur-2xl"></div>
                             <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                                <Zap className="text-yellow-400" /> Ultrasonic Technology
                             </h3>
                             <p className="text-slate-300 leading-relaxed mb-6">
                                We use advanced ultrasonic machines with fine tips that vibrate at high frequencies. These vibrations dislodge tartar and plaque effectively without harming the tooth enamel or gums.
                             </p>
                             <div className="flex flex-col gap-3">
                                 <div className="flex items-center gap-3">
                                     <CheckCircle2 className="text-emerald-400" size={20} />
                                     <span>Painless & Non-surgical</span>
                                 </div>
                                 <div className="flex items-center gap-3">
                                     <CheckCircle2 className="text-emerald-400" size={20} />
                                     <span>Cleans below gum line</span>
                                 </div>
                                 <div className="flex items-center gap-3">
                                     <CheckCircle2 className="text-emerald-400" size={20} />
                                     <span>Safe for tooth enamel</span>
                                 </div>
                             </div>
                        </div>
                    </div>
                    <div className="order-1 md:order-2">
                        <h2 className="text-3xl font-bold text-slate-900 mb-6">What is the Procedure?</h2>
                        <p className="text-slate-600 text-lg mb-6 leading-relaxed">
                            Scaling is the proper cleaning of teeth above and below the gum line to remove plaque, tartar, and calculus. It is a simple, non-surgical treatment that ensures your gums stay firm and healthy.
                        </p>
                        <p className="text-slate-600 leading-relaxed">
                             After the procedure, the dentist might schedule a follow-up appointment in 4-6 weeks to check the improvement in gum health.
                        </p>
                    </div>
                </div>
            </div>
        </section>

        {/* FAQ / Frequency */}
        <section className="py-20 bg-emerald-50">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                 <h2 className="text-3xl font-bold text-emerald-900 mb-8">How Frequently Should It Be Done?</h2>
                 <p className="text-lg text-emerald-800 mb-10 leading-relaxed">
                    Plaque formation is a continuous process. If not brushed away, it mineralizes into tartar within 14 hours. 
                    <br/><br/>
                    <strong>The Golden Rule:</strong> Go for a periodic check-up every <strong>6 months</strong>.
                 </p>
                 
                 <div className="bg-white p-8 rounded-2xl shadow-sm border border-emerald-100">
                     <p className="text-slate-600 italic">
                         "It must be emphasized that scaling <strong>does not weaken</strong> teeth but prevents gum diseases which cause bleeding gums and, if unchecked, lead to more critical problems."
                     </p>
                 </div>
            </div>
        </section>

        {/* CTA */}
        <section id="contact" className="py-20 bg-slate-50 border-t border-slate-100">
             <div className="max-w-5xl mx-auto px-4 text-center">
                <h2 className="text-3xl font-bold text-slate-900 mb-4">Time for a Clean Up?</h2>
                <p className="text-slate-600 mb-8 text-lg max-w-2xl mx-auto">
                    Don't let hidden tartar damage your smile. Schedule your scaling appointment today.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link to="/contact-us" className="inline-flex items-center justify-center px-8 py-4 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-500/20">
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
