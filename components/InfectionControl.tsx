import React, { useEffect } from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { ShieldCheck, Stethoscope, Eye, Shirt, Droplets, Trash2, Zap, Phone, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export const InfectionControl: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-teal-900 pt-32 pb-24 px-4 sm:px-6 lg:px-8 text-center relative overflow-hidden">
             <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-brand-600 rounded-full opacity-20 blur-3xl"></div>
             <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 bg-teal-600 rounded-full opacity-20 blur-3xl"></div>
             
             <div className="relative z-10 max-w-4xl mx-auto">
                 <span className="inline-block py-1 px-3 rounded-full bg-white/10 border border-white/20 text-teal-200 text-sm font-semibold mb-6">
                    Zero Tolerance Policy
                 </span>
                 <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-8 tracking-tight leading-tight">
                     Infection <br/>
                     <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 to-white">Control & Safety</span>
                 </h1>
                 <p className="text-slate-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-10">
                     Hygiene is our top priority. We follow strict universal precautions to ensure every patient is treated in a safe, sterile environment.
                 </p>
                 <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <a href="#contact" className="inline-flex items-center justify-center px-8 py-3.5 bg-teal-600 text-white rounded-xl font-bold hover:bg-teal-700 transition-colors shadow-lg hover:shadow-teal-500/30">
                        Book Safe Visit
                    </a>
                 </div>
             </div>
        </section>

        {/* Introduction */}
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 className="text-3xl font-bold text-slate-900 mb-6">Uncompromising Hygiene Standards</h2>
                        <div className="space-y-4 text-slate-600 text-lg leading-relaxed">
                            <p>
                                In modern times, infection control in dental hospitals and clinics is the top priority. If you are looking for a hygienically maintained dental facility, then head to <span className="font-bold text-teal-800">Smile 'n' Shine</span>.
                            </p>
                            <p>
                                We work with a <strong>zero tolerance attitude</strong> to treat patients in a professional manner. In pursuit of this goal, we follow a complete routine for cleaning exercises for every inch, corner, and tool.
                            </p>
                            
                            <div className="mt-8 bg-teal-50 p-6 rounded-xl border border-teal-100">
                                <h4 className="text-xl font-bold text-teal-900 mb-2 flex items-center gap-2">
                                    <ShieldCheck size={24} className="text-teal-600" /> Universal Precautions
                                </h4>
                                <p className="text-teal-800 text-sm">
                                    We have earned the tag of Universal Precautions, which places us among top-of-the-line dental facilities. This means uniform protective measures are taken for <strong>every patient</strong> to protect against every infectious disease.
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="relative">
                        <div className="absolute inset-0 bg-teal-100 rounded-2xl transform rotate-3 opacity-50"></div>
                        <img 
                            src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=1000" 
                            alt="Sterile Dental Equipment" 
                            className="relative rounded-2xl shadow-xl w-full h-auto object-cover"
                        />
                    </div>
                </div>
            </div>
        </section>

        {/* Barrier Techniques */}
        <section className="py-20 bg-slate-50 border-y border-slate-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-teal-600 font-bold uppercase tracking-wide text-sm mb-2">Safety Protocols</h2>
                    <h3 className="text-3xl font-bold text-slate-900">Barrier Techniques</h3>
                    <p className="mt-4 text-slate-600">
                        We use the latest methods to sterilize non-disposable tools and high temperature/pressure to attain optimum results.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {/* Gloves */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:border-teal-200 transition-colors">
                        <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 mb-4">
                            <Stethoscope size={24} />
                        </div>
                        <h4 className="font-bold text-slate-900 mb-2">Gloves</h4>
                        <p className="text-sm text-slate-600 leading-relaxed">
                            High-quality gloves are worn for all procedures. We ensure hands are washed before wearing and after removing gloves. Heavy rubber gloves are used for instrument sterilization.
                        </p>
                    </div>

                    {/* Hand Washing */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:border-teal-200 transition-colors">
                        <div className="w-12 h-12 bg-teal-50 rounded-full flex items-center justify-center text-teal-600 mb-4">
                            <Droplets size={24} />
                        </div>
                        <h4 className="font-bold text-slate-900 mb-2">Hand Washing</h4>
                        <p className="text-sm text-slate-600 leading-relaxed">
                            Proper hand washing with medicated soap is mandatory before and after patient examination. Anti-microbial cleansers are used for surgical procedures.
                        </p>
                    </div>

                    {/* Face Masks */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:border-teal-200 transition-colors">
                        <div className="w-12 h-12 bg-purple-50 rounded-full flex items-center justify-center text-purple-600 mb-4">
                            <ShieldCheck size={24} />
                        </div>
                        <h4 className="font-bold text-slate-900 mb-2">Face Masks</h4>
                        <p className="text-sm text-slate-600 leading-relaxed">
                            Prevent oral and nasal mucosa from body fluid spatters. Masks are strictly switched for every patient to ensure no cross-contamination.
                        </p>
                    </div>

                    {/* Protective Eye Wear */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:border-teal-200 transition-colors">
                        <div className="w-12 h-12 bg-amber-50 rounded-full flex items-center justify-center text-amber-600 mb-4">
                            <Eye size={24} />
                        </div>
                        <h4 className="font-bold text-slate-900 mb-2">Eye Wear</h4>
                        <p className="text-sm text-slate-600 leading-relaxed">
                            Protective eyewear is necessary to protect eyes from spatters and aerosols generated during dental procedures.
                        </p>
                    </div>

                    {/* Protective Clothing */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:border-teal-200 transition-colors">
                        <div className="w-12 h-12 bg-rose-50 rounded-full flex items-center justify-center text-rose-600 mb-4">
                            <Shirt size={24} />
                        </div>
                        <h4 className="font-bold text-slate-900 mb-2">Protective Clothing</h4>
                        <p className="text-sm text-slate-600 leading-relaxed">
                            Disposable aprons are worn and changed when visibly soiled. They are strictly not worn outside the work area.
                        </p>
                    </div>

                    {/* Disposables */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:border-teal-200 transition-colors">
                        <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center text-red-600 mb-4">
                            <Trash2 size={24} />
                        </div>
                        <h4 className="font-bold text-slate-900 mb-2">Single Use Tools</h4>
                        <p className="text-sm text-slate-600 leading-relaxed">
                            A new dental bur is used for each patient. Needles, syringes, and other disposables are discarded immediately after a single use.
                        </p>
                    </div>
                </div>
            </div>
        </section>

        {/* Hand Piece Asepsis */}
        <section className="py-20 bg-white">
             <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row gap-12 items-center">
                     <div className="md:w-1/2">
                         <h2 className="text-3xl font-bold text-slate-900 mb-6">Hand Piece Asepsis</h2>
                         <p className="text-slate-600 text-lg mb-6 leading-relaxed">
                             A quality dental hand piece is very important for every dental practice as it is used on every patient. While expensive and not disposable, we ensure absolute sterility.
                         </p>
                         <ul className="space-y-4">
                             <li className="flex items-start gap-3">
                                 <CheckCircle2 className="text-teal-600 shrink-0 mt-1" />
                                 <p className="text-slate-700"><strong>New Bur Policy:</strong> We use a new bur for every patient.</p>
                             </li>
                             <li className="flex items-start gap-3">
                                 <CheckCircle2 className="text-teal-600 shrink-0 mt-1" />
                                 <p className="text-slate-700"><strong>No Retraction:</strong> We use techniques to prevent patient fluids from retracting back into the air-water lines.</p>
                             </li>
                             <li className="flex items-start gap-3">
                                 <CheckCircle2 className="text-teal-600 shrink-0 mt-1" />
                                 <p className="text-slate-700"><strong>Flushing:</strong> Hand pieces are flushed with water for 30 seconds between patients.</p>
                             </li>
                             <li className="flex items-start gap-3">
                                 <CheckCircle2 className="text-teal-600 shrink-0 mt-1" />
                                 <p className="text-slate-700"><strong>Sterilization:</strong> Sterilization between patients is done with proven techniques that guarantee internal and external sterility.</p>
                             </li>
                         </ul>
                     </div>
                     <div className="md:w-1/2">
                         <div className="bg-slate-900 text-white p-8 rounded-3xl relative overflow-hidden">
                             <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-teal-500 rounded-full opacity-20 blur-2xl"></div>
                             <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                                <Zap className="text-yellow-400" /> Strict Protocols
                             </h3>
                             <p className="text-slate-300 leading-relaxed mb-6">
                                Not a single registered case of disease transmission has been attached to our dental hand pieces. We follow manufacturer instructions rigidly for lubrication and expelling excess fluids.
                             </p>
                             <div className="flex items-center gap-4 text-teal-300 font-bold border-t border-slate-700 pt-6">
                                 <ShieldCheck size={28} />
                                 <span>100% Infection Free Record</span>
                             </div>
                         </div>
                     </div>
                </div>
             </div>
        </section>

        {/* CTA */}
        <section id="contact" className="py-20 bg-teal-50 border-t border-teal-100">
             <div className="max-w-5xl mx-auto px-4 text-center">
                <h2 className="text-3xl font-bold text-slate-900 mb-4">Your Safety is Our Responsibility</h2>
                <p className="text-slate-600 mb-8 text-lg max-w-2xl mx-auto">
                    Visit Smile 'n' Shine for a dental experience where hygiene and safety standards are never compromised.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link to="/contact-us" className="inline-flex items-center justify-center px-8 py-4 bg-teal-600 text-white rounded-xl font-bold hover:bg-teal-700 transition-colors shadow-lg shadow-teal-500/20">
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