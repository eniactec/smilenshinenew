import React, { useEffect } from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { Link } from 'react-router-dom';
import { Activity, ShieldCheck, Sparkles, AlertCircle, Phone, CheckCircle2, HelpCircle, Zap, FileText, Clock } from 'lucide-react';

export const RootCanal: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-slate-900 pt-32 pb-24 px-4 sm:px-6 lg:px-8 text-center relative overflow-hidden">
             <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-rose-600 rounded-full opacity-20 blur-3xl"></div>
             <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 bg-brand-400 rounded-full opacity-20 blur-3xl"></div>
             
             <div className="relative z-10 max-w-4xl mx-auto">
                 <span className="inline-block py-1 px-3 rounded-full bg-white/10 border border-white/20 text-rose-200 text-sm font-semibold mb-6">
                    Restorative & Endodontics
                 </span>
                 <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-8 tracking-tight leading-tight">
                     Painless Root Canals & <br/>
                     <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-300 to-white">Aesthetic Fillings</span>
                 </h1>
                 <p className="text-slate-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-10">
                     Save your natural teeth with our advanced single-sitting root canal treatments and nano-ceramic tooth-colored restorations.
                 </p>
                 <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <a href="#contact" className="inline-flex items-center justify-center px-8 py-3.5 bg-rose-600 text-white rounded-xl font-bold hover:bg-rose-700 transition-colors shadow-lg hover:shadow-rose-500/30">
                        Book Consultation
                    </a>
                 </div>
             </div>
        </section>

        {/* Tooth Coloured Restorations */}
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div className="order-2 lg:order-1 relative">
                         <div className="absolute inset-0 bg-brand-100 rounded-2xl transform -rotate-3 opacity-50"></div>
                        <img 
                            src="https://cdn.prod.website-files.com/643984990d1ed0c4f16227e4/674d34a2825ea3c7749474fd_istockphoto-1094536004-612x612.jpg" 
                            alt="Tooth Colored Filling" 
                            className="relative rounded-2xl shadow-xl w-full h-auto object-cover"
                        />
                    </div>
                    <div className="order-1 lg:order-2">
                        <h2 className="text-3xl font-bold text-slate-900 mb-6">Tooth Coloured Restorations</h2>
                        <div className="space-y-4 text-slate-600 text-lg leading-relaxed">
                            <p>
                                Gone are the days of silver amalgam fillings. We prioritize <strong>tooth-colored restorations</strong> (composite resin or glass ionomer cement) for their superior aesthetics and safety. Unlike amalgam, they are <strong>mercury-free</strong>.
                            </p>
                            <p>
                                We use high-quality <strong>nano-ceramic filled composite resin</strong> that offers exceptional durability and blends perfectly with your natural tooth enamel.
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
                                <div className="flex items-center gap-3 bg-slate-50 p-4 rounded-lg border border-slate-100">
                                    <Sparkles className="text-rose-500" size={20} />
                                    <span className="font-medium text-slate-800">Aesthetic Appeal</span>
                                </div>
                                <div className="flex items-center gap-3 bg-slate-50 p-4 rounded-lg border border-slate-100">
                                    <ShieldCheck className="text-rose-500" size={20} />
                                    <span className="font-medium text-slate-800">Mercury Free</span>
                                </div>
                                <div className="flex items-center gap-3 bg-slate-50 p-4 rounded-lg border border-slate-100">
                                    <Zap className="text-rose-500" size={20} />
                                    <span className="font-medium text-slate-800">LED Curing Tech</span>
                                </div>
                                <div className="flex items-center gap-3 bg-slate-50 p-4 rounded-lg border border-slate-100">
                                    <Activity className="text-rose-500" size={20} />
                                    <span className="font-medium text-slate-800">High Durability</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/* Root Canal Treatment Introduction */}
        <section className="py-20 bg-slate-50 border-y border-slate-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-rose-600 font-bold uppercase tracking-wide text-sm mb-2">Endodontics</h2>
                    <h3 className="text-3xl font-bold text-slate-900 mb-4">Root Canal Treatment (RCT)</h3>
                    <p className="text-slate-600 leading-relaxed">
                        When decay or injury affects the pulp (nerve supply) of the tooth, a simple filling isn't enough. RCT saves the tooth by removing the infection.
                    </p>
                </div>

                <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-slate-200 flex flex-col md:flex-row gap-12 items-center">
                    <div className="flex-1 space-y-6">
                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 bg-rose-50 rounded-full flex items-center justify-center text-rose-600 shrink-0">
                                <Activity size={24} />
                            </div>
                            <div>
                                <h4 className="text-xl font-bold text-slate-900 mb-2">Advanced Care</h4>
                                <p className="text-slate-600">
                                    Performed under strict asepsis by <strong>Dr. Rajat Sethi</strong> and Endodontist <strong>Dr. Monika Tandan</strong>. We use low-radiation digital X-rays and magnifying loupes for precision.
                                </p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 bg-brand-50 rounded-full flex items-center justify-center text-brand-600 shrink-0">
                                <Clock size={24} />
                            </div>
                            <div>
                                <h4 className="text-xl font-bold text-slate-900 mb-2">Single Sitting RCT</h4>
                                <p className="text-slate-600">
                                    Thanks to modern rotary instruments (Protapers) and advanced techniques, we achieve high success rates with single-sitting root canal treatments for many cases.
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="flex-1 bg-slate-900 text-white p-8 rounded-2xl relative overflow-hidden">
                        <div className="relative z-10">
                            <h4 className="text-xl font-bold mb-4">Why choose RCT?</h4>
                            <ul className="space-y-3">
                                <li className="flex items-start gap-3">
                                    <CheckCircle2 className="text-rose-400 mt-1" size={18} />
                                    <span className="text-slate-300">Stops infection from spreading</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <CheckCircle2 className="text-rose-400 mt-1" size={18} />
                                    <span className="text-slate-300">Relieves severe tooth pain</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <CheckCircle2 className="text-rose-400 mt-1" size={18} />
                                    <span className="text-slate-300">Saves the natural tooth from extraction</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <CheckCircle2 className="text-rose-400 mt-1" size={18} />
                                    <span className="text-slate-300">Restores normal biting and chewing</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/* RCT FAQ Grid */}
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center flex items-center justify-center gap-3">
                    <HelpCircle className="text-rose-600" /> Common Questions About RCT
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {[
                        {
                            q: "Why is Root Canal Treatment needed?",
                            a: "If the pulp gets affected, infection spreads through the root canal system, potentially leading to an abscess. Without RCT, the tooth might require extraction."
                        },
                        {
                            q: "Does it hurt?",
                            a: "No! Anesthesia is used, so the procedure feels like an ordinary filling. Post-treatment discomfort for 3-4 days is normal, but the procedure itself is virtually painless."
                        },
                        {
                            q: "What does the treatment involve?",
                            a: "We remove infected pulp, clean and shape the root canal, and disinfect it. Finally, a high-quality rubber material is compressed into the root to seal it permanently."
                        },
                        {
                            q: "What will my tooth look like after treatment?",
                            a: "Modern techniques do not cause discoloration. If discoloration happened in the past, effective treatments exist to restore the natural look."
                        },
                        {
                            q: "Are there any risks?",
                            a: "There is a small risk of pain/swelling post-treatment. Complications like instrument breakage or perforation are rare but possible. We take every precaution to minimize these risks."
                        },
                        {
                            q: "Will the tooth be safe after treatment?",
                            a: "Root-filled teeth can be more brittle. We often suggest a crown to provide extra strength. Sometimes, a composite filling is sufficient to restore strength without a crown."
                        },
                        {
                            q: "What if the infection comes back?",
                            a: "Success rates are 80-90%. If infection recurs, re-treatment is often possible. In rare cases where treatment fails, extraction may be the only option."
                        },
                        {
                            q: "What if I don't have the treatment?",
                            a: "The only alternative is extraction. It is generally advised to keep natural teeth whenever possible to maintain bone structure and chewing function."
                        }
                    ].map((item, idx) => (
                        <div key={idx} className="bg-slate-50 p-6 rounded-xl border border-slate-100 hover:border-rose-200 transition-colors">
                            <h4 className="font-bold text-slate-900 mb-3 flex items-start gap-2">
                                <span className="text-rose-600 text-lg">Q.</span> {item.q}
                            </h4>
                            <p className="text-slate-600 text-sm leading-relaxed pl-6 border-l-2 border-slate-200">
                                {item.a}
                            </p>
                        </div>
                    ))}
                </div>

                <div className="mt-12 p-6 bg-brand-50 rounded-xl border border-brand-100 text-center">
                    <h5 className="font-bold text-brand-900 mb-2">Aftercare Tips</h5>
                    <p className="text-brand-800">
                        Treat your root-filled tooth like any other! Clean teeth daily with fluoride toothpaste, reduce sugary snacks, and visit us for regular check-ups.
                    </p>
                </div>
            </div>
        </section>

        {/* CTA */}
        <section id="contact" className="py-20 bg-slate-50 border-t border-slate-100">
             <div className="max-w-5xl mx-auto px-4 text-center">
                <h2 className="text-3xl font-bold text-slate-900 mb-4">Don't Ignore Tooth Pain</h2>
                <p className="text-slate-600 mb-8 text-lg max-w-2xl mx-auto">
                    Early intervention can save your tooth. Contact us today for a consultation.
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