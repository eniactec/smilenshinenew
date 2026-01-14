import React, { useEffect } from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { Link } from 'react-router-dom';
import { ShieldCheck, Activity, AlertCircle, Phone, CheckCircle2, Stethoscope, Syringe, Clock, Info } from 'lucide-react';

export const SurgicalDentistry: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-slate-900 pt-32 pb-24 px-4 sm:px-6 lg:px-8 text-center relative overflow-hidden">
             <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-blue-600 rounded-full opacity-20 blur-3xl"></div>
             <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 bg-teal-600 rounded-full opacity-20 blur-3xl"></div>
             
             <div className="relative z-10 max-w-4xl mx-auto">
                 <span className="inline-block py-1 px-3 rounded-full bg-white/10 border border-white/20 text-blue-200 text-sm font-semibold mb-6">
                    Oral Surgery & Extractions
                 </span>
                 <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-8 tracking-tight leading-tight">
                     Safe & Painless <br/>
                     <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-teal-200">Dental Extractions</span>
                 </h1>
                 <p className="text-slate-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-10">
                     Expert surgical and non-surgical procedures performed under strict asepsis by our team of skilled surgeons.
                 </p>
                 <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <a href="#contact" className="inline-flex items-center justify-center px-8 py-3.5 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-colors shadow-lg hover:shadow-blue-500/30">
                        Book Consultation
                    </a>
                 </div>
             </div>
        </section>

        {/* Introduction */}
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 className="text-3xl font-bold text-slate-900 mb-6">Surgical & Non-Surgical Extractions</h2>
                        <div className="space-y-4 text-slate-600 text-lg leading-relaxed">
                            <p>
                                Dental extraction is the removal of a tooth from the mouth. While conserving natural teeth is always our priority, extractions are sometimes necessary due to extensive decay, infection, or crowding.
                            </p>
                            <p>
                                At <span className="font-semibold text-brand-600">Smile 'n' Shine</span>, we are well-equipped with modern tools to ensure efficient and comfortable extractions. 
                            </p>
                            <div className="bg-teal-50 border-l-4 border-teal-500 p-4 rounded-r-lg my-4">
                                <div className="flex items-start gap-3">
                                    <ShieldCheck className="text-teal-600 shrink-0 mt-1" />
                                    <div>
                                        <h5 className="font-bold text-teal-900">Infection-Free Zone</h5>
                                        <p className="text-teal-800 text-sm">
                                            Every procedure is performed under complete asepsis. Surgical extractions are handled by a large team of trained and skilled surgeons.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="relative">
                        <div className="absolute inset-0 bg-blue-100 rounded-2xl transform rotate-3 opacity-50"></div>
                        <img 
                            src="https://images.unsplash.com/photo-1606811971618-4486d14f3f72?auto=format&fit=crop&q=80&w=1000" 
                            alt="Dental Surgeon" 
                            className="relative rounded-2xl shadow-xl w-full h-auto object-cover"
                        />
                    </div>
                </div>
            </div>
        </section>

        {/* Reasons for Extraction */}
        <section className="py-20 bg-slate-50 border-y border-slate-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-blue-600 font-bold uppercase tracking-wide text-sm mb-2">Why Is It Needed?</h2>
                    <h3 className="text-3xl font-bold text-slate-900">Common Reasons for Extraction</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[
                        { title: "Severe Tooth Decay", desc: "When decay has damaged too much tooth structure to prevent restoration." },
                        { title: "Impacted Wisdom Teeth", desc: "Teeth that have not erupted correctly or are causing pain and crowding." },
                        { title: "Orthodontic Space", desc: "To make space for proper alignment during braces treatment." },
                        { title: "Fracture or Breakage", desc: "Teeth damaged beyond repair due to trauma or injury." },
                        { title: "Advanced Gum Disease", desc: "Critical periodontal disease affecting supporting tissues and bone." },
                        { title: "Medical Necessity", desc: "In preparation for radiation therapy or organ transplants." }
                    ].map((item, idx) => (
                        <div key={idx} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:border-blue-200 transition-colors">
                            <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 mb-4">
                                <Activity size={20} />
                            </div>
                            <h4 className="font-bold text-slate-900 mb-2">{item.title}</h4>
                            <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        {/* Types of Extraction */}
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">Types of Procedure</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Simple */}
                    <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="w-14 h-14 bg-white rounded-xl shadow-sm flex items-center justify-center text-blue-600">
                                <Stethoscope size={28} />
                            </div>
                            <h3 className="text-2xl font-bold text-slate-900">Simple Extraction</h3>
                        </div>
                        <p className="text-slate-600 leading-relaxed mb-6">
                            Performed on visible teeth under local anesthesia.
                        </p>
                        <ul className="space-y-3">
                            <li className="flex items-start gap-3 text-slate-700">
                                <CheckCircle2 size={18} className="mt-1 text-blue-500 shrink-0" />
                                <span>Uses instruments to elevate and grasp the visible portion.</span>
                            </li>
                            <li className="flex items-start gap-3 text-slate-700">
                                <CheckCircle2 size={18} className="mt-1 text-blue-500 shrink-0" />
                                <span>Tooth is rocked back and forth to break the ligament.</span>
                            </li>
                            <li className="flex items-start gap-3 text-slate-700">
                                <CheckCircle2 size={18} className="mt-1 text-blue-500 shrink-0" />
                                <span>Generally quicker recovery time.</span>
                            </li>
                        </ul>
                    </div>

                    {/* Surgical */}
                    <div className="bg-slate-900 rounded-2xl p-8 border border-slate-800 text-slate-300">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="w-14 h-14 bg-slate-800 rounded-xl shadow-sm flex items-center justify-center text-teal-400">
                                <Syringe size={28} />
                            </div>
                            <h3 className="text-2xl font-bold text-white">Surgical Extraction</h3>
                        </div>
                        <p className="leading-relaxed mb-6">
                            Involves removal of teeth that are not easily accessible (broken under gum line or not fully erupted).
                        </p>
                        <ul className="space-y-3">
                            <li className="flex items-start gap-3">
                                <CheckCircle2 size={18} className="mt-1 text-teal-500 shrink-0" />
                                <span>Soft tissues are elevated to access the tooth and bone.</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <CheckCircle2 size={18} className="mt-1 text-teal-500 shrink-0" />
                                <span>May require removal of some surrounding bone tissue.</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <CheckCircle2 size={18} className="mt-1 text-teal-500 shrink-0" />
                                <span>Tooth may be split into pieces for easier removal.</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>

        {/* Post-Op & Problems */}
        <section className="py-20 bg-blue-50">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                 <div className="flex items-start gap-6">
                     <div className="hidden md:block">
                         <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                             <Info size={32} />
                         </div>
                     </div>
                     <div>
                         <h3 className="text-2xl font-bold text-slate-900 mb-4">What to Expect After Extraction</h3>
                         <p className="text-slate-700 leading-relaxed mb-6">
                             Some degree of pain and bleeding is normal. However, knowing what is typical vs. abnormal is key to recovery.
                         </p>
                         
                         <div className="space-y-6">
                             <div className="bg-white p-6 rounded-xl border border-blue-100">
                                 <h4 className="font-bold text-slate-900 mb-2">Normal Recovery</h4>
                                 <p className="text-sm text-slate-600">
                                     Pain improving over a week. Bleeding slowing down within 12-24 hours.
                                 </p>
                             </div>

                             <div className="bg-white p-6 rounded-xl border border-red-100">
                                 <h4 className="font-bold text-red-900 mb-2 flex items-center gap-2"><AlertCircle size={16}/> Warning Signs</h4>
                                 <ul className="text-sm text-slate-600 space-y-2">
                                     <li><strong>Worsening Pain:</strong> Pain that increases after 2 days could indicate "Dry Socket".</li>
                                     <li><strong>Persistent Bleeding:</strong> Bleeding that lasts more than 24 hours or increases over time.</li>
                                 </ul>
                                 <p className="text-xs text-slate-500 mt-3 italic">
                                     *Avoid rinsing, spitting, or smoking after extraction to prevent bleeding issues.
                                 </p>
                             </div>
                         </div>
                     </div>
                 </div>
            </div>
        </section>

        {/* CTA */}
        <section id="contact" className="py-20 bg-slate-50 border-t border-slate-100">
             <div className="max-w-5xl mx-auto px-4 text-center">
                <h2 className="text-3xl font-bold text-slate-900 mb-4">Expert Care for Complex Cases</h2>
                <p className="text-slate-600 mb-8 text-lg max-w-2xl mx-auto">
                    Don't let tooth pain linger. Our surgical team is ready to provide relief with the highest standards of safety.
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