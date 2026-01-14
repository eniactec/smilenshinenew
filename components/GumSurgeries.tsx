import React, { useEffect } from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { Link } from 'react-router-dom';
import { Heart, Activity, ShieldCheck, AlertCircle, Phone, CheckCircle2, Stethoscope, Microscope, Scissors, Layers } from 'lucide-react';

export const GumSurgeries: React.FC = () => {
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
                    Periodontics
                 </span>
                 <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-8 tracking-tight leading-tight">
                     Advanced <br/>
                     <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-300 to-white">Gum Surgeries</span>
                 </h1>
                 <p className="text-slate-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-10">
                     Specialized care for the supporting structures of your teeth. From deep cleaning to advanced flap surgeries, we ensure your gums stay healthy and strong.
                 </p>
                 <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <a href="#contact" className="inline-flex items-center justify-center px-8 py-3.5 bg-rose-600 text-white rounded-xl font-bold hover:bg-rose-700 transition-colors shadow-lg hover:shadow-rose-500/30">
                        Book Periodontal Consult
                    </a>
                 </div>
             </div>
        </section>

        {/* Introduction */}
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 className="text-3xl font-bold text-slate-900 mb-6">What is Periodontics?</h2>
                        <div className="space-y-4 text-slate-600 text-lg leading-relaxed">
                            <p>
                                Periodontics is the branch of science that studies the clinical aspects of supporting structures of teeth (the periodontium), which includes gingiva (gums), alveolar bone (jaw), root cementum, and periodontal ligament.
                            </p>
                            <div className="bg-rose-50 border-l-4 border-rose-500 p-4 rounded-r-lg">
                                <p className="text-rose-900 font-medium">
                                    Derived from Greek: <em>'peri'</em> (around) and <em>'odons'</em> (tooth).
                                </p>
                            </div>
                            <p>
                                A periodontist specializes in treating diseases of these supporting structures. At <span className="font-semibold text-brand-600">Smile 'n' Shine</span>, our range of latest periodontal treatments—including bone grafting and flap surgeries—are perfectly executed by our specialist, <span className="font-bold text-slate-900">Dr. Shalini Grover</span>.
                            </p>
                        </div>
                    </div>
                    <div className="relative">
                        <div className="absolute inset-0 bg-rose-100 rounded-2xl transform rotate-3 opacity-50"></div>
                        <img 
                            src="https://images.unsplash.com/photo-1606811971618-4486d14f3f72?auto=format&fit=crop&q=80&w=1000" 
                            alt="Healthy Gums" 
                            className="relative rounded-2xl shadow-xl w-full h-auto object-cover"
                        />
                    </div>
                </div>
            </div>
        </section>

        {/* Periodontitis & Symptoms */}
        <section className="py-20 bg-slate-50 border-y border-slate-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-rose-600 font-bold uppercase tracking-wide text-sm mb-2">The Silent Disease</h2>
                    <h3 className="text-3xl font-bold text-slate-900 mb-4">Understanding Periodontitis</h3>
                    <p className="text-slate-600">
                        Previously known as pyorrhea, this inflammatory disease is the main cause of tooth loss after age 40. Over 80% of the population above 40 suffers from it in varying degrees.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {/* Risk Factors */}
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                         <h4 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                            <Activity className="text-rose-500" /> Risk Factors
                         </h4>
                         <p className="text-slate-600 mb-4">Several conditions make you more vulnerable:</p>
                         <div className="flex flex-wrap gap-2">
                             {["Pregnancy", "Diabetes", "Epilepsy", "Chemotherapy", "Heart Problems", "Certain Medications"].map((tag, i) => (
                                 <span key={i} className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm font-medium">{tag}</span>
                             ))}
                         </div>
                    </div>

                    {/* Symptoms */}
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                         <h4 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                            <AlertCircle className="text-rose-500" /> Warning Signs
                         </h4>
                         <ul className="space-y-3">
                             {[
                                 "Bleeding gums while brushing",
                                 "Red or swollen gums",
                                 "Gums pulling away from teeth (recession)",
                                 "Persistent bad breath",
                                 "Pus between teeth and gums",
                                 "Loose teeth or change in bite"
                             ].map((symptom, i) => (
                                 <li key={i} className="flex items-start gap-3 text-slate-600">
                                     <CheckCircle2 size={16} className="mt-1 text-rose-400 shrink-0" />
                                     <span>{symptom}</span>
                                 </li>
                             ))}
                         </ul>
                    </div>
                </div>
            </div>
        </section>

        {/* Non-Surgical Therapy */}
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">Non-Surgical Therapy</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
                        <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center text-brand-600 shadow-sm mb-4">
                            <ShieldCheck size={24} />
                        </div>
                        <h4 className="text-lg font-bold text-slate-900 mb-2">Scaling & Root Planing</h4>
                        <p className="text-slate-600 text-sm">
                            Manual removal of plaque and tartar from root surfaces below the gum line to remove bacterial toxins.
                        </p>
                    </div>
                    <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
                        <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center text-brand-600 shadow-sm mb-4">
                            <Microscope size={24} />
                        </div>
                        <h4 className="text-lg font-bold text-slate-900 mb-2">Antibiotics</h4>
                        <p className="text-slate-600 text-sm">
                            Used as pills or fibers placed directly into pockets (removed after 7-10 days) to kill bacteria. Antibacterial rinses may also be prescribed.
                        </p>
                    </div>
                    <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
                        <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center text-brand-600 shadow-sm mb-4">
                            <Layers size={24} />
                        </div>
                        <h4 className="text-lg font-bold text-slate-900 mb-2">Splinting</h4>
                        <p className="text-slate-600 text-sm">
                            Joins weak teeth together to make them a stronger single unit, improving stability for comfortable chewing.
                        </p>
                    </div>
                </div>
            </div>
        </section>

        {/* Surgical Therapy */}
        <section className="py-20 bg-slate-900 text-white">
             <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center gap-3 justify-center mb-12">
                    <Scissors className="text-rose-400" size={32} />
                    <h2 className="text-3xl font-bold">Advanced Surgical Therapy</h2>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {/* Flap Surgery */}
                    <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/10 hover:bg-white/15 transition-colors">
                        <h4 className="text-xl font-bold text-rose-300 mb-3">Flap Surgery</h4>
                        <p className="text-slate-300 text-sm leading-relaxed">
                            Our specialist divides gum from teeth creating a "flap" to access infected pockets. This decreases pocket depth and makes it easier to keep the area clean.
                        </p>
                    </div>

                    {/* Gingivectomy */}
                    <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/10 hover:bg-white/15 transition-colors">
                        <h4 className="text-xl font-bold text-rose-300 mb-3">Gingivectomy</h4>
                        <p className="text-slate-300 text-sm leading-relaxed">
                            Performed when there is excess gum growth. It removes false pockets caused by overgrown tissue, enabling better hygiene.
                        </p>
                    </div>

                    {/* Osseous Surgery */}
                    <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/10 hover:bg-white/15 transition-colors">
                        <h4 className="text-xl font-bold text-rose-300 mb-3">Osseous (Bone) Surgery</h4>
                        <p className="text-slate-300 text-sm leading-relaxed">
                            Smooths shallow craters and defects in the bone caused by mild or moderate bone loss.
                        </p>
                    </div>

                    {/* GTR */}
                    <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/10 hover:bg-white/15 transition-colors">
                        <h4 className="text-xl font-bold text-rose-300 mb-3">Guided Tissue Regeneration</h4>
                        <p className="text-slate-300 text-sm leading-relaxed">
                            A barrier is placed during flap surgery to allow bone, cementum, and ligament cells to populate a bony defect and regenerate.
                        </p>
                    </div>

                    {/* Bone Grafts */}
                    <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/10 hover:bg-white/15 transition-colors">
                        <h4 className="text-xl font-bold text-rose-300 mb-3">Bone Grafts</h4>
                        <p className="text-slate-300 text-sm leading-relaxed">
                            Synthetic or natural bone is used to fill defects. It acts as scaffolding for your own bone to grow and repair the damaged area.
                        </p>
                    </div>

                    {/* Soft Tissue Graft */}
                    <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/10 hover:bg-white/15 transition-colors">
                        <h4 className="text-xl font-bold text-rose-300 mb-3">Soft Tissue Graft</h4>
                        <p className="text-slate-300 text-sm leading-relaxed">
                            For gum recession, tissue is taken from the palate and transplanted to the receding area to strengthen thin gums.
                        </p>
                    </div>
                </div>

                <div className="mt-12 p-6 bg-rose-900/50 border border-rose-500/30 rounded-xl text-center">
                    <h5 className="font-bold text-white mb-2">Flap and Bone Surgery Benefits</h5>
                    <p className="text-rose-200 text-sm max-w-3xl mx-auto">
                        When gums are severely inflamed and bone is absorbed, this surgery contours the bone and deep cleans the tooth to reduce inflammation, promoting bone regrowth and firm connections.
                    </p>
                </div>
             </div>
        </section>

        {/* CTA */}
        <section id="contact" className="py-20 bg-rose-50 border-t border-rose-100">
             <div className="max-w-5xl mx-auto px-4 text-center">
                <h2 className="text-3xl font-bold text-slate-900 mb-4">Healthy Gums, Healthy Life</h2>
                <p className="text-slate-600 mb-8 text-lg max-w-2xl mx-auto">
                    Gum disease is silent but serious. If you notice bleeding or loose teeth, contact us immediately.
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