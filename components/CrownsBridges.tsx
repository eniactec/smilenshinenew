import React, { useEffect } from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { Link } from 'react-router-dom';
import { Crown, Layers, ShieldCheck, Phone, ArrowRight, Cog, Smile, Hammer, Construction } from 'lucide-react';

export const CrownsBridges: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-slate-900 pt-32 pb-24 px-4 sm:px-6 lg:px-8 text-center relative overflow-hidden">
             <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-amber-500 rounded-full opacity-10 blur-3xl"></div>
             <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 bg-brand-400 rounded-full opacity-20 blur-3xl"></div>
             
             <div className="relative z-10 max-w-4xl mx-auto">
                 <span className="inline-block py-1 px-3 rounded-full bg-white/10 border border-white/20 text-amber-200 text-sm font-semibold mb-6">
                    Fixed Prosthodontics
                 </span>
                 <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-8 tracking-tight leading-tight">
                     Crowns & Bridges: <br/>
                     <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-white">Restoring Strength & Shape</span>
                 </h1>
                 <p className="text-slate-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-10">
                     Fixed partial dentures to protect damaged teeth and replace missing ones, restoring the integrity of your jaw and the charm of your smile.
                 </p>
                 <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <a href="#contact" className="inline-flex items-center justify-center px-8 py-3.5 bg-amber-600 text-white rounded-xl font-bold hover:bg-amber-700 transition-colors shadow-lg hover:shadow-amber-500/30">
                        Book Consultation
                    </a>
                 </div>
             </div>
        </section>

        {/* Intro Section */}
        <section className="py-20 bg-white">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h2 className="text-3xl font-bold text-slate-900 mb-6">Why Fix Damaged Teeth?</h2>
                <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                    Teeth and gums are vital parts of the human body. Missing or damaged teeth can allow adjacent teeth to displace, become irregular, or affect facial structure. 
                    <br/><br/>
                    <strong>Crowns</strong> fix and protect badly damaged teeth. <strong>Bridges</strong> replace missing teeth and support surrounding ones. Taking care of these problems instantly reduces the risk of further ailments.
                </p>
                <div className="h-1 w-20 bg-amber-500 mx-auto rounded-full"></div>
            </div>
        </section>

        {/* Dental Crowns */}
        <section className="py-20 bg-slate-50 border-y border-slate-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <div className="flex items-center gap-4 mb-6">
                            <div className="w-14 h-14 bg-amber-100 rounded-xl flex items-center justify-center text-amber-600">
                                <Crown size={32} />
                            </div>
                            <h2 className="text-3xl font-bold text-slate-900">Dental Crowns (Caps)</h2>
                        </div>
                        <div className="space-y-4 text-slate-600 leading-relaxed">
                            <p>
                                Crowns, also known as caps, restore affected teeth while maintaining the shape, size, and color of adjacent teeth.
                            </p>
                            <h4 className="font-bold text-slate-900 mt-4">Common Indications:</h4>
                            <ul className="space-y-2">
                                <li className="flex items-start gap-2"><ShieldCheck size={18} className="mt-1 text-amber-500" /> Protecting teeth treated with Root Canal (RCT).</li>
                                <li className="flex items-start gap-2"><ShieldCheck size={18} className="mt-1 text-amber-500" /> Restoring fractured or distorted teeth.</li>
                                <li className="flex items-start gap-2"><ShieldCheck size={18} className="mt-1 text-amber-500" /> Covering bad-shaped or stained teeth.</li>
                                <li className="flex items-start gap-2"><ShieldCheck size={18} className="mt-1 text-amber-500" /> Providing extra support for bridges.</li>
                            </ul>
                            <p className="mt-4 text-sm bg-white p-4 rounded-lg border border-slate-200">
                                <strong>Materials:</strong> Metal, Porcelain, or Metal-Free Ceramics (Zirconia). They are custom-made to match your natural teeth and typically last 5-8 years or longer with good hygiene.
                            </p>
                        </div>
                    </div>
                    <div className="relative">
                        <div className="absolute inset-0 bg-amber-200 rounded-2xl transform rotate-3 opacity-30"></div>
                        <img 
                            src="https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=1000" 
                            alt="Dental Crowns" 
                            className="relative rounded-2xl shadow-xl w-full h-auto object-cover"
                        />
                    </div>
                </div>
            </div>
        </section>

        {/* Dental Bridges */}
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div className="order-2 lg:order-1 relative">
                        <div className="absolute inset-0 bg-brand-200 rounded-2xl transform -rotate-3 opacity-30"></div>
                        <img 
                            src="https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?auto=format&fit=crop&q=80&w=1000" 
                            alt="Dental Bridge" 
                            className="relative rounded-2xl shadow-xl w-full h-auto object-cover"
                        />
                    </div>
                    <div className="order-1 lg:order-2">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="w-14 h-14 bg-brand-100 rounded-xl flex items-center justify-center text-brand-600">
                                <Construction size={32} />
                            </div>
                            <h2 className="text-3xl font-bold text-slate-900">Dental Bridges</h2>
                        </div>
                        <div className="space-y-4 text-slate-600 leading-relaxed">
                            <p>
                                A bridge corrects the bite for a patient with one or more missing teeth. If left untreated, gaps can cause instability in surrounding teeth and diminish the charm of your smile.
                            </p>
                            <div className="p-4 bg-brand-50 border-l-4 border-brand-500 rounded-r-lg">
                                <p className="font-semibold text-brand-900">
                                    "Contrary to partial dentures, bridges are permanent solutions; patients do not need to remove them."
                                </p>
                            </div>
                            <p>
                                Missing teeth are replaced with artificial teeth connected between two crowns (caps) permanently fixed on adjacent healthy teeth. 
                            </p>
                            <h4 className="font-bold text-slate-900 mt-4">Assessment Factors:</h4>
                            <p className="text-sm">
                                Number of missing teeth, condition of gums/bone, and the stability of surrounding teeth are assessed before planning a bridge.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/* The Procedure & Materials */}
        <section className="py-20 bg-slate-900 text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {/* Process */}
                    <div>
                        <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                            <Cog className="text-amber-400" /> The Procedure
                        </h3>
                        <div className="space-y-6">
                            <div className="flex gap-4">
                                <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center shrink-0 font-bold">1</div>
                                <div>
                                    <h5 className="font-bold text-lg text-slate-200">Preparation</h5>
                                    <p className="text-slate-400 text-sm">Teeth to be crowned are trimmed (under local anesthesia) to create space for the fitting.</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center shrink-0 font-bold">2</div>
                                <div>
                                    <h5 className="font-bold text-lg text-slate-200">Impression</h5>
                                    <p className="text-slate-400 text-sm">A mould of the prepared tooth is taken and sent to our laboratory.</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center shrink-0 font-bold">3</div>
                                <div>
                                    <h5 className="font-bold text-lg text-slate-200">Temporary Crown</h5>
                                    <p className="text-slate-400 text-sm">A temporary cap is fitted while experts manufacture your permanent crown.</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="w-8 h-8 rounded-full bg-brand-600 flex items-center justify-center shrink-0 font-bold">4</div>
                                <div>
                                    <h5 className="font-bold text-lg text-white">Final Fitting</h5>
                                    <p className="text-slate-400 text-sm">The custom-made crown or bridge is permanently cemented into place.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Materials */}
                    <div>
                         <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                            <Layers className="text-blue-400" /> Materials Used
                        </h3>
                        <p className="text-slate-300 leading-relaxed mb-6">
                            Crowns and bridges can be made from a variety of materials depending on the requirement for strength and aesthetics.
                        </p>
                        <div className="grid grid-cols-1 gap-4">
                            <div className="bg-white/10 p-4 rounded-lg backdrop-blur-sm border border-white/10">
                                <h5 className="font-bold text-amber-200 mb-1">Porcelain / Ceramic</h5>
                                <p className="text-sm text-slate-300">Matches natural tooth color perfectly. Ideal for front teeth.</p>
                            </div>
                            <div className="bg-white/10 p-4 rounded-lg backdrop-blur-sm border border-white/10">
                                <h5 className="font-bold text-slate-200 mb-1">Metal Alloys</h5>
                                <p className="text-sm text-slate-300">Gold or base metal alloys. Extremely durable, often used for back teeth.</p>
                            </div>
                            <div className="bg-white/10 p-4 rounded-lg backdrop-blur-sm border border-white/10">
                                <h5 className="font-bold text-white mb-1">PFM (Porcelain Fused to Metal)</h5>
                                <p className="text-sm text-slate-300">Combines strength of metal with aesthetics of porcelain.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/* CTA */}
        <section id="contact" className="py-20 bg-amber-50 border-t border-amber-100">
             <div className="max-w-5xl mx-auto px-4 text-center">
                <h2 className="text-3xl font-bold text-slate-900 mb-4">Restore Function & Aesthetics</h2>
                <p className="text-slate-600 mb-8 text-lg max-w-2xl mx-auto">
                    Don't let damaged or missing teeth compromise your life. Consult our experts for a permanent solution.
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