
import React, { useEffect } from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { Link } from 'react-router-dom';
import { Crown, Layers, ShieldCheck, Phone, ArrowRight, CheckCircle2 } from 'lucide-react';
import { usePageContent } from '../hooks/usePageContent';

export const CrownsBridges: React.FC = () => {
  const { content } = usePageContent('crowns-bridges');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-slate-900 pt-32 pb-24 px-4 sm:px-6 lg:px-8 text-center relative overflow-hidden">
             <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-amber-500 rounded-full opacity-20 blur-3xl"></div>
             <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 bg-brand-400 rounded-full opacity-20 blur-3xl"></div>
             
             <div className="relative z-10 max-w-4xl mx-auto">
                 <span className="inline-block py-1 px-3 rounded-full bg-white/10 border border-white/20 text-amber-200 text-sm font-semibold mb-6">
                    Fixed Prosthodontics
                 </span>
                 <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-8 tracking-tight leading-tight">
                     Crowns & <br/>
                     <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-white">Bridges</span>
                 </h1>
                 <p className="text-slate-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-10">
                     Restore the shape, size, strength, and appearance of your teeth. We use high-quality materials like Zirconia and ceramic for a natural look.
                 </p>
                 <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <a href="#contact" className="inline-flex items-center justify-center px-8 py-3.5 bg-amber-600 text-white rounded-xl font-bold hover:bg-amber-700 transition-colors shadow-lg hover:shadow-amber-500/30">
                        Book Consultation
                    </a>
                 </div>
             </div>
        </section>

        {/* Dental Crowns Section */}
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 className="text-3xl font-bold text-slate-900 mb-6">Dental Crowns</h2>
                        <div className="space-y-4 text-slate-600 text-lg leading-relaxed">
                            <p>
                                A crown (or cap) is a covering that encases the entire tooth surface restoring it to its original shape and size. It protects and strengthens tooth structure that cannot be restored with fillings or other types of restorations.
                            </p>
                            <p>
                                At <strong>Smile 'n' Shine</strong>, we offer:
                            </p>
                            <ul className="space-y-3 mt-4">
                                <li className="flex items-center gap-3">
                                    <CheckCircle2 className="text-amber-500" size={20} />
                                    <span><strong>Metal-Free Zirconia:</strong> Highest aesthetics and strength.</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <CheckCircle2 className="text-amber-500" size={20} />
                                    <span><strong>Porcelain Fused to Metal (PFM):</strong> Durable and cost-effective.</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <CheckCircle2 className="text-amber-500" size={20} />
                                    <span><strong>All-Ceramic:</strong> Perfect for front teeth aesthetics.</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className="relative">
                        <div className="absolute inset-0 bg-amber-100 rounded-2xl transform rotate-3 opacity-50"></div>
                        <img 
                            src={content['crown_image'] || "https://ojxtsjmowvocewzwglbl.supabase.co/storage/v1/object/public/images/clinic/3.jpeg"} 
                            alt="Dental Crown" 
                            className="relative rounded-2xl shadow-xl w-full h-auto object-cover"
                        />
                    </div>
                </div>
            </div>
        </section>

        {/* Dental Bridges Section (Static Image) */}
        <section className="py-20 bg-slate-50 border-y border-slate-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div className="order-2 lg:order-1 relative">
                        <div className="absolute inset-0 bg-slate-900 rounded-2xl transform -rotate-2 opacity-10"></div>
                        {/* Image */}
                        <div className="relative rounded-2xl shadow-xl overflow-hidden">
                            <img 
                                src={content['bridge_image'] || "https://ojxtsjmowvocewzwglbl.supabase.co/storage/v1/object/public/images/site-assets/dental%20bridges.jpeg"} 
                                alt="Dental Bridges" 
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>
                    <div className="order-1 lg:order-2">
                        <h2 className="text-3xl font-bold text-slate-900 mb-6">Dental Bridges</h2>
                        <div className="space-y-4 text-slate-600 text-lg leading-relaxed">
                            <p>
                                A bridge corrects the bite for a patient with one or more missing teeth. If left untreated, gaps can cause instability in surrounding teeth and diminish the charm of your smile.
                            </p>
                            <p>
                                Bridges are cemented to the natural teeth or implants surrounding the empty space. These teeth, called abutments, serve as anchors for the bridge.
                            </p>
                            <div className="bg-white border border-slate-200 p-6 rounded-xl shadow-sm mt-6">
                                <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-2">
                                    <Layers size={20} className="text-amber-600" /> Why replace missing teeth?
                                </h4>
                                <ul className="text-sm text-slate-600 space-y-2 list-disc list-inside">
                                    <li>Restore your smile and confidence.</li>
                                    <li>Restore the ability to chew and speak properly.</li>
                                    <li>Maintain the shape of your face.</li>
                                    <li>Distribute the forces in your bite properly.</li>
                                    <li>Prevent remaining teeth from drifting out of position.</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/* CTA */}
        <section id="contact" className="py-20 bg-slate-900 text-white">
             <div className="max-w-5xl mx-auto px-4 text-center">
                <h2 className="text-3xl font-bold mb-4">Reclaim Your Smile</h2>
                <p className="text-slate-300 mb-8 text-lg max-w-2xl mx-auto">
                    Whether you need a single crown or a complex bridge, our specialists are here to guide you.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link to="/contact-us" className="inline-flex items-center justify-center px-8 py-4 bg-amber-600 text-white rounded-xl font-bold hover:bg-amber-700 transition-colors shadow-lg shadow-amber-500/20">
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
