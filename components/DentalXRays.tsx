import React, { useEffect } from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { Link } from 'react-router-dom';
import { Scan, ShieldCheck, Zap, Activity, Phone, ArrowRight, Baby, FileText, Eye, CheckCircle2 } from 'lucide-react';

export const DentalXRays: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-slate-900 pt-32 pb-24 px-4 sm:px-6 lg:px-8 text-center relative overflow-hidden">
             {/* Backgrounds */}
             <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-indigo-500 rounded-full opacity-20 blur-3xl"></div>
             <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 bg-blue-600 rounded-full opacity-20 blur-3xl"></div>
             
             <div className="relative z-10 max-w-4xl mx-auto">
                 <span className="inline-block py-1 px-3 rounded-full bg-white/10 border border-white/20 text-indigo-200 text-sm font-semibold mb-6">
                    Diagnostic Imaging
                 </span>
                 <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-8 tracking-tight leading-tight">
                     Digital OPG & <br/>
                     <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 to-white">Zero Radiation X-Rays</span>
                 </h1>
                 <p className="text-slate-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-10">
                     Advanced diagnostic technology for precise treatment planning with minimum radiation exposure.
                 </p>
                 <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <a href="#contact" className="inline-flex items-center justify-center px-8 py-3.5 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-colors shadow-lg hover:shadow-indigo-500/30">
                        Book Consultation
                    </a>
                 </div>
             </div>
        </section>

        {/* OPG Section */}
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 className="text-3xl font-bold text-slate-900 mb-6">Digital OPG Technology</h2>
                        <div className="space-y-4 text-slate-600 text-lg leading-relaxed">
                            <p>
                                Smile 'n' Shine is equipped with the most modern digital OPG (Orthopantomogram) machine. This technology enables a panoramic display of all teeth in a single image, facilitating proper diagnosis of the jaw, teeth, and soft tissues.
                            </p>
                            <p>
                                <strong>Key Advantages:</strong>
                            </p>
                            <ul className="space-y-2">
                                <li className="flex items-start gap-2"><Scan size={18} className="mt-1 text-indigo-500" /> Locating potential causes of dental pain</li>
                                <li className="flex items-start gap-2"><Scan size={18} className="mt-1 text-indigo-500" /> Examining impacted teeth (e.g., wisdom teeth)</li>
                                <li className="flex items-start gap-2"><Scan size={18} className="mt-1 text-indigo-500" /> Diagnosing Temporomandibular Joint (TMJ) issues</li>
                                <li className="flex items-start gap-2"><Scan size={18} className="mt-1 text-indigo-500" /> Checking bone fractures or structure</li>
                            </ul>
                        </div>
                    </div>
                    <div className="relative">
                        <div className="absolute inset-0 bg-indigo-100 rounded-2xl transform rotate-3 opacity-50"></div>
                        <div className="relative rounded-2xl shadow-xl w-full h-80 bg-slate-800 flex items-center justify-center text-slate-400 overflow-hidden">
                             {/* Placeholder for X-Ray Visual */}
                             <img src="https://ojxtsjmowvocewzwglbl.supabase.co/storage/v1/object/public/images/site-assets/dentalxray.jpg" alt="Dental X-Ray" className="w-full h-full object-cover opacity-80" />
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/* Digital X-Rays Section */}
        <section className="py-20 bg-slate-50 border-y border-slate-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-indigo-600 font-bold uppercase tracking-wide text-sm mb-2">Safety First</h2>
                    <h3 className="text-3xl font-bold text-slate-900">Zero Radiation Digital X-Rays</h3>
                    <p className="mt-4 text-slate-600">
                        We use premium Digital X-Ray machines that allow minimum radiation exposure to patient and operator, while providing high-definition images for detecting cavities and hidden structures.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                        <h4 className="text-xl font-bold text-slate-900 mb-3 text-center">Bitewing X-Rays</h4>
                        <p className="text-slate-600 text-sm leading-relaxed">
                            Shows upper and lower back teeth in a single frame. Used to detect decay between teeth and check alignment. Also indicates bone loss or gum disease.
                        </p>
                    </div>
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                        <h4 className="text-xl font-bold text-slate-900 mb-3 text-center">Periapical X-Rays</h4>
                        <p className="text-slate-600 text-sm leading-relaxed">
                            Shows the entire tooth from crown to root, plus supporting bone. Used to identify problems below the gum line, including impacted teeth or abscesses.
                        </p>
                    </div>
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                        <h4 className="text-xl font-bold text-slate-900 mb-3 text-center">Occlusal X-Rays</h4>
                        <p className="text-slate-600 text-sm leading-relaxed">
                            Shows the floor or roof of the mouth. Used to find extra teeth, jaw fractures, cysts, abscesses, or foreign objects.
                        </p>
                    </div>
                </div>
            </div>
        </section>

        {/* Why it is done */}
        <section className="py-20 bg-white">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">Why Is It Done?</h2>
                <div className="space-y-4">
                    {[
                        "Diagnose decay, bone damage, and injuries (like broken roots).",
                        "Detect impacted teeth (teeth that are crowded or haven't erupted).",
                        "Identify cysts, tumors, or abscesses early.",
                        "Plan treatments for root canals, implants, and extractions.",
                        "Monitor permanent teeth growth in children."
                    ].map((item, idx) => (
                         <div key={idx} className="flex items-start gap-4 p-4 bg-slate-50 rounded-lg border border-slate-100">
                            <CheckCircle2 className="text-indigo-500 shrink-0 mt-0.5" />
                            <p className="text-slate-700">{item}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        {/* Preparation / Pregnancy */}
        <section className="py-20 bg-indigo-50">
             <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-indigo-100 flex flex-col md:flex-row gap-8 items-start">
                    <div className="shrink-0 w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600">
                        <Baby size={32} />
                    </div>
                    <div>
                        <h3 className="text-2xl font-bold text-slate-900 mb-4">Important Note for Pregnancy</h3>
                        <p className="text-slate-600 leading-relaxed mb-4">
                            You must inform the dentist about pregnancy before undergoing an X-Ray. While the risk to the baby is very small, we typically postpone routine X-Rays to reduce radiation exposure.
                        </p>
                        <p className="text-slate-600 leading-relaxed">
                            If an X-Ray is essential for an emergency, we ensure the abdomen is covered with a lead apron to shield the baby completely.
                        </p>
                    </div>
                </div>
             </div>
        </section>

        {/* CTA */}
        <section id="contact" className="py-20 bg-slate-50 border-t border-slate-100">
             <div className="max-w-5xl mx-auto px-4 text-center">
                <h2 className="text-3xl font-bold text-slate-900 mb-4">Precise Diagnosis, Better Care</h2>
                <p className="text-slate-600 mb-8 text-lg max-w-2xl mx-auto">
                    Visit us for advanced diagnostic imaging to ensure your dental health is on the right track.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link to="/contact-us" className="inline-flex items-center justify-center px-8 py-4 bg-brand-600 text-white rounded-xl font-bold hover:bg-brand-700 transition-colors shadow-lg shadow-brand-500/20">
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