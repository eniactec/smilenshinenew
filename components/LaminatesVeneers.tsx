import React, { useEffect } from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { Link } from 'react-router-dom';
import { Sparkles, Smile, ShieldCheck, Phone, CheckCircle2, Star, Palette, Layers } from 'lucide-react';

export const LaminatesVeneers: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-slate-900 pt-32 pb-24 px-4 sm:px-6 lg:px-8 text-center relative overflow-hidden">
             <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-fuchsia-500 rounded-full opacity-20 blur-3xl"></div>
             <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 bg-brand-400 rounded-full opacity-20 blur-3xl"></div>
             
             <div className="relative z-10 max-w-4xl mx-auto">
                 <span className="inline-block py-1 px-3 rounded-full bg-white/10 border border-white/20 text-fuchsia-200 text-sm font-semibold mb-6">
                    Cosmetic Dentistry
                 </span>
                 <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-8 tracking-tight leading-tight">
                     Porcelain <br/>
                     <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-300 to-white">Laminates & Veneers</span>
                 </h1>
                 <p className="text-slate-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-10">
                     The most popular technique for extreme smile makeovers. Correct irregular, stained, or damaged teeth with custom-made ceramic shells.
                 </p>
                 <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <a href="#contact" className="inline-flex items-center justify-center px-8 py-3.5 bg-fuchsia-600 text-white rounded-xl font-bold hover:bg-fuchsia-700 transition-colors shadow-lg hover:shadow-fuchsia-500/30">
                        Book Smile Makeover
                    </a>
                 </div>
             </div>
        </section>

        {/* Introduction */}
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div className="order-2 lg:order-1 relative">
                        <div className="absolute inset-0 bg-fuchsia-100 rounded-2xl transform -rotate-3 opacity-50"></div>
                        <img 
                            src="https://images.unsplash.com/photo-1600172454520-134a542a2255?auto=format&fit=crop&q=80&w=1000" 
                            alt="Smile Makeover" 
                            className="relative rounded-2xl shadow-xl w-full h-auto object-cover"
                        />
                    </div>
                    <div className="order-1 lg:order-2">
                        <h2 className="text-3xl font-bold text-slate-900 mb-6">What are Dental Veneers?</h2>
                        <div className="space-y-4 text-slate-600 text-lg leading-relaxed">
                            <p>
                                Dental veneers (also known as porcelain laminates) are wafer-thin, custom-made shells of tooth-colored materials engineered to cover the front surface of teeth. They are attached to the front of the teeth to improve appearance by changing their color, shape, size, or length.
                            </p>
                            <p>
                                Porcelain veneers are an effective way to correct irregular teeth, permanent stains, and structurally damaged teeth. Because of their aesthetic features, they are considered the premier choice for extreme makeovers.
                            </p>
                            <div className="flex gap-4 mt-6">
                                <div className="bg-slate-50 border border-slate-100 p-4 rounded-xl flex-1">
                                    <h5 className="font-bold text-slate-900 mb-1">Porcelain</h5>
                                    <p className="text-sm text-slate-500">Stain resistant & natural light reflection.</p>
                                </div>
                                <div className="bg-slate-50 border border-slate-100 p-4 rounded-xl flex-1">
                                    <h5 className="font-bold text-slate-900 mb-1">Resin Composite</h5>
                                    <p className="text-sm text-slate-500">Thinner & requires less enamel removal.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/* When to use them (The "Cons" from prompt interpreted as Indications) */}
        <section className="py-20 bg-slate-50 border-y border-slate-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-fuchsia-600 font-bold uppercase tracking-wide text-sm mb-2">Indications</h2>
                    <h3 className="text-3xl font-bold text-slate-900">Problems Veneers Can Solve</h3>
                    <p className="mt-4 text-slate-600">
                        Veneers are a versatile cosmetic solution for a variety of dental imperfections.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[
                        { title: "Discolored Teeth", desc: "Stains from root canals, tetracycline, excessive fluoride, or large resin fillings that cannot be whitened." },
                        { title: "Worn Down Teeth", desc: "Teeth that have been worn down over time due to grinding or aging." },
                        { title: "Chipped or Broken", desc: "Restoring the shape and integrity of teeth that have suffered minor trauma." },
                        { title: "Misaligned or Uneven", desc: "Creating a uniform, straight appearance for irregularly shaped or slightly misaligned teeth." },
                        { title: "Gaps Between Teeth", desc: "Closing spaces (diastemas) between teeth for a cohesive smile." }
                    ].map((item, idx) => (
                        <div key={idx} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:border-fuchsia-200 transition-colors">
                            <div className="w-10 h-10 bg-fuchsia-50 rounded-full flex items-center justify-center text-fuchsia-600 mb-4">
                                <CheckCircle2 size={20} />
                            </div>
                            <h4 className="font-bold text-slate-900 mb-2">{item.title}</h4>
                            <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        {/* Benefits (Pros) */}
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">Benefits of Porcelain Veneers</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="flex gap-6 p-6 rounded-2xl bg-fuchsia-50 border border-fuchsia-100">
                        <div className="shrink-0 w-12 h-12 bg-fuchsia-600 rounded-xl flex items-center justify-center text-white">
                            <Sparkles size={24} />
                        </div>
                        <div>
                            <h4 className="text-xl font-bold text-slate-900 mb-2">Natural Appearance</h4>
                            <p className="text-slate-700 leading-relaxed">
                                Porcelain mimics the light-reflecting properties of natural teeth, making them virtually indistinguishable from your real teeth.
                            </p>
                        </div>
                    </div>

                    <div className="flex gap-6 p-6 rounded-2xl bg-slate-50 border border-slate-100">
                        <div className="shrink-0 w-12 h-12 bg-slate-600 rounded-xl flex items-center justify-center text-white">
                            <ShieldCheck size={24} />
                        </div>
                        <div>
                            <h4 className="text-xl font-bold text-slate-900 mb-2">Stain Resistant</h4>
                            <p className="text-slate-700 leading-relaxed">
                                Porcelain veneers are highly resistant to stains from coffee, tea, and tobacco, ensuring your smile stays bright.
                            </p>
                        </div>
                    </div>

                    <div className="flex gap-6 p-6 rounded-2xl bg-slate-50 border border-slate-100">
                        <div className="shrink-0 w-12 h-12 bg-slate-600 rounded-xl flex items-center justify-center text-white">
                            <Smile size={24} />
                        </div>
                        <div>
                            <h4 className="text-xl font-bold text-slate-900 mb-2">Gum Tolerance</h4>
                            <p className="text-slate-700 leading-relaxed">
                                Gum tissue tolerates porcelain well, reducing the risk of irritation or inflammation around the gum line.
                            </p>
                        </div>
                    </div>

                    <div className="flex gap-6 p-6 rounded-2xl bg-fuchsia-50 border border-fuchsia-100">
                        <div className="shrink-0 w-12 h-12 bg-fuchsia-600 rounded-xl flex items-center justify-center text-white">
                            <Palette size={24} />
                        </div>
                        <div>
                            <h4 className="text-xl font-bold text-slate-900 mb-2">Color Correction</h4>
                            <p className="text-slate-700 leading-relaxed">
                                The color can be selected to make dark teeth appear white and shining. It offers a stronger, more aesthetic alternative to bonding without the extensive shaping required for crowns.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/* CTA */}
        <section id="contact" className="py-20 bg-slate-900 border-t border-slate-800 text-white">
             <div className="max-w-5xl mx-auto px-4 text-center">
                <h2 className="text-3xl font-bold mb-4">Transform Your Smile Today</h2>
                <p className="text-slate-300 mb-8 text-lg max-w-2xl mx-auto">
                    Smile 'n' Shine is the best stop to get laminates and veneers with a team of trained professionals.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link to="/contact-us" className="inline-flex items-center justify-center px-8 py-4 bg-fuchsia-600 text-white rounded-xl font-bold hover:bg-fuchsia-700 transition-colors shadow-lg shadow-fuchsia-500/20">
                        <Phone size={20} className="mr-2" /> Book Appointment
                    </Link>
                    <Link to="/services" className="inline-flex items-center justify-center px-8 py-4 bg-white/10 backdrop-blur-sm text-white rounded-xl font-bold hover:bg-white/20 transition-colors border border-white/20">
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