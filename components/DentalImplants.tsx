
import React, { useEffect } from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight, Phone, ShieldCheck, Smile, Zap, Activity } from 'lucide-react';
import { usePageContent } from '../hooks/usePageContent';

export const DentalImplants: React.FC = () => {
  const { content } = usePageContent('dental-implants');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-slate-900 pt-32 pb-24 px-4 sm:px-6 lg:px-8 text-center relative overflow-hidden">
             <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-brand-600 rounded-full opacity-20 blur-3xl"></div>
             <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 bg-blue-600 rounded-full opacity-20 blur-3xl"></div>
             
             <div className="relative z-10 max-w-4xl mx-auto">
                 <span className="inline-block py-1 px-3 rounded-full bg-brand-500/20 border border-brand-500/30 text-brand-300 text-sm font-semibold mb-6">
                    Advanced Restorative Dentistry
                 </span>
                 <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-8 tracking-tight leading-tight">
                     Dental Implants: <br/>
                     <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-300 to-white">Teeth That Look and Feel Like Your Own</span>
                 </h1>
                 <p className="text-slate-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-10">
                     A permanent solution to missing teeth using state-of-the-art technology. Regain your confidence, smile, and ability to eat without hesitation.
                 </p>
                 <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <a href="#contact" className="inline-flex items-center justify-center px-8 py-3.5 bg-brand-600 text-white rounded-xl font-bold hover:bg-brand-700 transition-colors shadow-lg hover:shadow-brand-500/30">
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
                        <h2 className="text-3xl font-bold text-slate-900 mb-6">What are Dental Implants?</h2>
                        <div className="space-y-4 text-slate-600 text-lg leading-relaxed">
                            <p>
                                A dental implant procedure involves placing an artificial tooth root into the jaw to hold a replacement tooth or bridge. At <span className="font-semibold text-brand-700">Smile 'n' Shine Dental Care Centre</span>, we carry out this hi-tech, tooth-saving procedure using the most modern instruments and expertise.
                            </p>
                            <p>
                                Unlike traditional bridgework, implants do not depend on adjacent teeth for support. They integrate with your bone, looking natural and giving you a feeling of absolute confidence.
                            </p>
                            <p className="font-medium text-slate-800 border-l-4 border-brand-500 pl-4 py-2 bg-slate-50 rounded-r-lg">
                                "If you are missing one or more teeth and would like to smile, speak, and eat again with confidence, dental implants are the best solution."
                            </p>
                        </div>
                    </div>
                    <div className="relative">
                        <div className="absolute inset-0 bg-brand-600 rounded-2xl transform rotate-3 opacity-10"></div>
                        <img 
                            src={content['intro_image'] || "https://images.unsplash.com/photo-1593022356769-11f762e25ed9?auto=format&fit=crop&q=80&w=1000"} 
                            alt="Dental Implant Model" 
                            className="relative rounded-2xl shadow-xl w-full h-auto object-cover"
                        />
                    </div>
                </div>
            </div>
        </section>

        {/* Capabilities */}
        <section className="py-20 bg-slate-50 border-y border-slate-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-brand-600 font-bold uppercase tracking-wide text-sm mb-2">Restorative Power</h2>
                    <h3 className="text-3xl font-bold text-slate-900">What Dental Implants Can Do</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[
                        { title: "Preserve Healthy Teeth", desc: "Replace affected teeth with ease without grinding down or affecting bordering healthy teeth." },
                        { title: "Eliminate Partials", desc: "Support a bridge securely while eliminating the need for uncomfortable removable partial dentures." },
                        { title: "Stabilize Dentures", desc: "Support dentures to make them more convenient, promising, and free from wobbling." },
                        { title: "Bone Support", desc: "Ideal for patients with minimal bone height to prevent further bone loss." }
                    ].map((item, idx) => (
                        <div key={idx} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:border-brand-200 transition-colors">
                            <div className="w-10 h-10 bg-brand-50 rounded-full flex items-center justify-center text-brand-600 mb-4">
                                <CheckCircle2 size={20} />
                            </div>
                            <h4 className="font-bold text-slate-900 mb-2">{item.title}</h4>
                            <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        {/* Advantages */}
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">Advantages Over Dentures or Bridges</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="flex gap-6 p-6 rounded-2xl bg-brand-50 border border-brand-100">
                        <div className="shrink-0 w-12 h-12 bg-brand-600 rounded-xl flex items-center justify-center text-white">
                            <Smile size={24} />
                        </div>
                        <div>
                            <h4 className="text-xl font-bold text-slate-900 mb-2">Esthetic & Natural</h4>
                            <p className="text-slate-700 leading-relaxed">
                                Implants look and feel like naturally grown teeth as they integrate with bone structure. They prevent bone loss and gum recession often seen with bridgework. Nobody will know you have an artificial tooth.
                            </p>
                        </div>
                    </div>

                    <div className="flex gap-6 p-6 rounded-2xl bg-emerald-50 border border-emerald-100">
                        <div className="shrink-0 w-12 h-12 bg-emerald-600 rounded-xl flex items-center justify-center text-white">
                            <ShieldCheck size={24} />
                        </div>
                        <div>
                            <h4 className="text-xl font-bold text-slate-900 mb-2">Tooth-Saving</h4>
                            <p className="text-slate-700 leading-relaxed">
                                Adjacent teeth are not altered to support the implant, unlike dental bridges. Your natural teeth are left untouched, resulting in significant long-term oral health benefits.
                            </p>
                        </div>
                    </div>

                    <div className="flex gap-6 p-6 rounded-2xl bg-blue-50 border border-blue-100">
                        <div className="shrink-0 w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center text-white">
                            <Zap size={24} />
                        </div>
                        <div>
                            <h4 className="text-xl font-bold text-slate-900 mb-2">Confidence & Comfort</h4>
                            <p className="text-slate-700 leading-relaxed">
                                Mechanically fixed teeth allow speaking and eating with confidence. Say goodbye to the irksome clicks, wobbles of dentures, and messy pastes or glues.
                            </p>
                        </div>
                    </div>

                    <div className="flex gap-6 p-6 rounded-2xl bg-amber-50 border border-amber-100">
                        <div className="shrink-0 w-12 h-12 bg-amber-600 rounded-xl flex items-center justify-center text-white">
                            <Activity size={24} />
                        </div>
                        <div>
                            <h4 className="text-xl font-bold text-slate-900 mb-2">Reliable & Long-Lasting</h4>
                            <p className="text-slate-700 leading-relaxed">
                                Implants are a safe, secure, and reliable cure. With proper maintenance, specifically by a periodontist, they can last a lifetime, offering excellent success rates.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/* Treatment Types */}
        <section className="py-20 bg-slate-900 text-white">
             <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl font-bold mb-12 text-center">What Is Treatment Like?</h2>
                
                <div className="space-y-8">
                    {/* Item */}
                    <div className="border-l-4 border-brand-500 pl-6 py-2">
                        <h4 className="text-xl font-bold text-brand-300 mb-2">Replacing a Single Tooth</h4>
                        <p className="text-slate-300 text-lg">In case of a single missing tooth, one implant and a crown can replace it successfully. It effectively replaces both the lost tooth and its root.</p>
                    </div>

                    {/* Item */}
                    <div className="border-l-4 border-blue-500 pl-6 py-2">
                        <h4 className="text-xl font-bold text-blue-300 mb-2">Replacing Several Teeth</h4>
                        <p className="text-slate-300 text-lg">If you are suffering from the loss of several teeth, implant-supported bridges can replace them. This ideally restores both the lost natural teeth and their roots.</p>
                    </div>

                    {/* Item */}
                    <div className="border-l-4 border-emerald-500 pl-6 py-2">
                        <h4 className="text-xl font-bold text-emerald-300 mb-2">Replacing All of Your Teeth</h4>
                        <p className="text-slate-300 text-lg">If all teeth are missing, an implant-supported full bridge or full denture can replace them, offering far superior stability compared to traditional dentures.</p>
                    </div>
                </div>

                <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/10">
                        <h4 className="text-xl font-bold mb-4 flex items-center gap-2"><Zap size={20} className="text-yellow-400" /> Sinus Augmentation</h4>
                        <p className="text-slate-300 leading-relaxed">
                            The upper back jaw traditionally presents challenges due to insufficient bone quality and proximity to the sinus. Sinus augmentation raises the sinus floor and develops bone for successful implant placement.
                        </p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/10">
                        <h4 className="text-xl font-bold mb-4 flex items-center gap-2"><Activity size={20} className="text-green-400" /> Ridge Modification</h4>
                        <p className="text-slate-300 leading-relaxed">
                             Deformities in the jaw can result in inadequate bone. The gum is lifted to expose the defect, which is then filled with bone or bone substitute to build up the ridge, improving appearance and implant success chances.
                        </p>
                    </div>
                </div>
             </div>
        </section>

        {/* After Care */}
        <section className="py-20 bg-white">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                 <h2 className="text-3xl font-bold text-slate-900 mb-6">What Can I Expect After Treatment?</h2>
                 <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                    It is essential to know that artificial teeth require the same care as natural teeth. Regular at-home oral care (brushing and flossing) and regular dental visits are necessary to keep the implant clean and plaque-free.
                 </p>
                 <div className="p-6 bg-amber-50 rounded-xl border border-amber-100 inline-block text-left">
                    <h5 className="font-bold text-amber-900 mb-2 flex items-center gap-2">Are you a candidate?</h5>
                    <ul className="space-y-2 text-amber-800">
                        <li className="flex items-start gap-2"><CheckCircle2 size={18} className="mt-0.5" /> Good general and oral health</li>
                        <li className="flex items-start gap-2"><CheckCircle2 size={18} className="mt-0.5" /> Adequate bone in the jaw to support the implant</li>
                        <li className="flex items-start gap-2"><CheckCircle2 size={18} className="mt-0.5" /> Healthy gum tissues free of periodontal disease</li>
                    </ul>
                 </div>
            </div>
        </section>

        {/* CTA */}
        <section id="contact" className="py-20 bg-slate-50 border-t border-slate-100">
             <div className="max-w-5xl mx-auto px-4 text-center">
                <h2 className="text-3xl font-bold text-slate-900 mb-4">Ready to Restore Your Smile?</h2>
                <p className="text-slate-600 mb-8 text-lg max-w-2xl mx-auto">
                    Contact us today to schedule a consultation and find out if dental implants are the right solution for you.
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
