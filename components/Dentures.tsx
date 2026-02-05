
import React, { useEffect, useState } from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { Link } from 'react-router-dom';
import { Smile, Layers, ShieldCheck, Phone, ArrowRight, Component, Maximize, Zap, CheckCircle2, Play, X } from 'lucide-react';

export const Dentures: React.FC = () => {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-slate-900 pt-32 pb-24 px-4 sm:px-6 lg:px-8 text-center relative overflow-hidden">
             <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-orange-500 rounded-full opacity-20 blur-3xl"></div>
             <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 bg-brand-400 rounded-full opacity-20 blur-3xl"></div>
             
             <div className="relative z-10 max-w-4xl mx-auto">
                 <span className="inline-block py-1 px-3 rounded-full bg-white/10 border border-white/20 text-orange-200 text-sm font-semibold mb-6">
                    Prosthodontics
                 </span>
                 <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-8 tracking-tight leading-tight">
                     Complete & Partial <br/>
                     <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-300 to-white">Dentures</span>
                 </h1>
                 <p className="text-slate-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-10">
                     Restoring function and aesthetics with modern, comfortable, and natural-looking artificial teeth.
                 </p>
                 <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <a href="#contact" className="inline-flex items-center justify-center px-8 py-3.5 bg-orange-600 text-white rounded-xl font-bold hover:bg-orange-700 transition-colors shadow-lg hover:shadow-orange-500/30">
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
                        <h2 className="text-3xl font-bold text-slate-900 mb-6">What are Dentures?</h2>
                        <div className="space-y-4 text-slate-600 text-lg leading-relaxed">
                            <p>
                                Dentures (often called dental plates or false teeth) are artificially made teeth specifically fabricated to replace missing teeth. They are supported by the soft and hard tissues of the oral cavity.
                            </p>
                            <p>
                                While traditional dentures are removable, modern dentistry offers various designs, including those that bond or clip onto teeth or implants for better stability.
                            </p>
                            <div className="bg-orange-50 p-6 rounded-xl border border-orange-100 mt-4">
                                <h4 className="font-bold text-orange-900 mb-2 flex items-center gap-2"><Smile size={20} /> Restoring Your Smile</h4>
                                <p className="text-orange-800 text-sm">
                                    Whether you need to replace a few teeth or a full arch, dentures improve chewing ability, speech, and facial appearance.
                                </p>
                            </div>
                        </div>
                    </div>
                    
                    {/* Video Thumbnail Section */}
                    <div className="relative group cursor-pointer" onClick={() => setIsVideoOpen(true)}>
                        <div className="absolute inset-0 bg-orange-100 rounded-2xl transform rotate-3 opacity-50 transition-transform group-hover:rotate-6"></div>
                        <div className="relative rounded-2xl shadow-xl overflow-hidden border border-slate-100">
                            <img 
                                src="https://ojxtsjmowvocewzwglbl.supabase.co/storage/v1/object/public/images/site-assets/video%20thumbnail.png" 
                                alt="Dentures Explained" 
                                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                                <div className="w-16 h-16 bg-white/30 backdrop-blur-md rounded-full flex items-center justify-center text-white border-2 border-white shadow-lg group-hover:scale-110 transition-transform duration-300">
                                    <Play size={32} fill="currentColor" className="ml-1" />
                                </div>
                            </div>
                            <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-sm text-white text-xs px-3 py-1.5 rounded-full font-bold">
                                Watch Video
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/* Types of Dentures */}
        <section className="py-20 bg-slate-50 border-y border-slate-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-orange-600 font-bold uppercase tracking-wide text-sm mb-2">Prosthetic Solutions</h2>
                    <h3 className="text-3xl font-bold text-slate-900">Types of Dentures</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Removable Partial */}
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:border-orange-200 transition-colors">
                        <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 mb-6">
                            <Component size={28} />
                        </div>
                        <h4 className="text-2xl font-bold text-slate-900 mb-4">Removable Partial Dentures</h4>
                        <p className="text-slate-600 leading-relaxed mb-4">
                            Best suited for patients who have one or more teeth missing on a particular arch but still retain some healthy natural teeth.
                        </p>
                        <ul className="space-y-2">
                            <li className="flex items-center gap-2 text-sm text-slate-500"><CheckCircle2 size={16} className="text-blue-500"/> Fills gaps to prevent shifting</li>
                            <li className="flex items-center gap-2 text-sm text-slate-500"><CheckCircle2 size={16} className="text-blue-500"/> Removable for easy cleaning</li>
                        </ul>
                    </div>

                    {/* Complete Dentures */}
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:border-orange-200 transition-colors">
                        <div className="w-14 h-14 bg-orange-50 rounded-xl flex items-center justify-center text-orange-600 mb-6">
                            <Maximize size={28} />
                        </div>
                        <h4 className="text-2xl font-bold text-slate-900 mb-4">Complete Dentures</h4>
                        <p className="text-slate-600 leading-relaxed mb-4">
                            Placed in patients who have lost all teeth in an arch (maxillary or mandibular). They replace the entire set of teeth.
                        </p>
                        <ul className="space-y-2">
                            <li className="flex items-center gap-2 text-sm text-slate-500"><CheckCircle2 size={16} className="text-orange-500"/> Restores full function</li>
                            <li className="flex items-center gap-2 text-sm text-slate-500"><CheckCircle2 size={16} className="text-orange-500"/> Supports facial muscles</li>
                        </ul>
                    </div>
                </div>

                <div className="mt-12 bg-slate-900 text-white p-8 rounded-2xl">
                     <h4 className="text-xl font-bold mb-4">Note on Fixed Partial Dentures</h4>
                     <p className="text-slate-300 leading-relaxed">
                         Also known as "Crown and Bridge", these are fixed on remaining teeth to act as anchors. While more stable than removable dentures, they are different in application. 
                         <Link to="/crowns-bridges" className="text-orange-300 hover:text-orange-200 underline ml-2">Learn about Crowns & Bridges</Link>.
                     </p>
                </div>
            </div>
        </section>

        {/* Materials & Flexible Dentures */}
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    <div>
                        <h2 className="text-3xl font-bold text-slate-900 mb-6">Material Options</h2>
                        <div className="space-y-6">
                            <div className="flex gap-4">
                                <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center font-bold text-slate-600 shrink-0">1</div>
                                <div>
                                    <h5 className="font-bold text-lg text-slate-900">Regular Acrylic</h5>
                                    <p className="text-slate-600 text-sm">Traditional hard plastic material used for the majority of standard dentures.</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center font-bold text-slate-600 shrink-0">2</div>
                                <div>
                                    <h5 className="font-bold text-lg text-slate-900">Unbreakable 'Sunflex'</h5>
                                    <p className="text-slate-600 text-sm">Known as flexible dentures, made from thermoplastic nylon resin that is thinner and more pliable.</p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-10 bg-orange-50 p-8 rounded-2xl border border-orange-100">
                             <h4 className="text-xl font-bold text-orange-900 mb-4 flex items-center gap-2">
                                <Zap className="fill-orange-500 text-orange-500" /> The Flexible Advantage
                             </h4>
                             <p className="text-slate-700 mb-4 leading-relaxed">
                                One of the most common threats for dentures is bad fit, often caused by the hard acrylic liner against the jawbone.
                             </p>
                             <p className="text-slate-700 leading-relaxed">
                                <strong>Soft/Flexible Dentures</strong> eliminate this discomfort. They adjust to irregularities in the mouth, stay in place without adhesive, and even hook into gum ridge undercuts to provide firmness for eating solid foods like dry fruits.
                             </p>
                        </div>
                    </div>
                    <div className="relative h-full min-h-[400px]">
                        <div className="absolute inset-0 bg-slate-100 rounded-2xl overflow-hidden">
                             <img 
                                src="https://ojxtsjmowvocewzwglbl.supabase.co/storage/v1/object/public/images/services/dentures/materials_image_1770288677283.jpeg" 
                                alt="Denture Materials" 
                                className="w-full h-full object-cover"
                             />
                             <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent flex items-end p-8">
                                 <div className="text-white">
                                     <p className="font-bold text-lg">Comfort First</p>
                                     <p className="text-slate-300 text-sm">We ensure your dentures fit perfectly to avoid gum irritation.</p>
                                 </div>
                             </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/* CTA */}
        <section id="contact" className="py-20 bg-slate-50 border-t border-slate-100">
             <div className="max-w-5xl mx-auto px-4 text-center">
                <h2 className="text-3xl font-bold text-slate-900 mb-4">Rediscover Your Smile</h2>
                <p className="text-slate-600 mb-8 text-lg max-w-2xl mx-auto">
                    Contact us today to discuss the best denture options for your lifestyle and comfort.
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

      {/* Video Lightbox */}
      {isVideoOpen && (
        <div 
            className="fixed inset-0 z-[60] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200"
            onClick={() => setIsVideoOpen(false)}
        >
            <button 
                onClick={(e) => { e.stopPropagation(); setIsVideoOpen(false); }}
                className="absolute top-4 right-4 text-white/70 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors z-[70]"
            >
                <X size={32} />
            </button>
            
            <div 
                className="w-full max-w-5xl aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl relative"
                onClick={(e) => e.stopPropagation()}
            >
                <video 
                    src="https://ojxtsjmowvocewzwglbl.supabase.co/storage/v1/object/public/images/site-assets/vid.mp4" 
                    controls 
                    autoPlay 
                    className="w-full h-full object-contain"
                >
                    Your browser does not support the video tag.
                </video>
            </div>
        </div>
      )}
    </div>
  );
};
