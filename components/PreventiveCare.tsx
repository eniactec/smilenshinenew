import React, { useEffect } from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { Link } from 'react-router-dom';
import { ShieldCheck, Heart, Sparkles, AlertCircle, Phone, CheckCircle2, Baby, Clock, Zap, Stethoscope, Smile, Milk, Activity } from 'lucide-react';

export const PreventiveCare: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-slate-900 pt-32 pb-24 px-4 sm:px-6 lg:px-8 text-center relative overflow-hidden">
             <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-green-500 rounded-full opacity-20 blur-3xl"></div>
             <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 bg-brand-400 rounded-full opacity-20 blur-3xl"></div>
             
             <div className="relative z-10 max-w-4xl mx-auto">
                 <span className="inline-block py-1 px-3 rounded-full bg-white/10 border border-white/20 text-green-200 text-sm font-semibold mb-6">
                    Oral Hygiene & Education
                 </span>
                 <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-8 tracking-tight leading-tight">
                     Preventive <br/>
                     <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-300 to-white">Dental Care</span>
                 </h1>
                 <p className="text-slate-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-10">
                     Prevention is better (and cheaper) than cure. Simple daily habits and regular check-ups can save you from costly treatments like root canals and fillings.
                 </p>
                 <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <a href="#contact" className="inline-flex items-center justify-center px-8 py-3.5 bg-green-600 text-white rounded-xl font-bold hover:bg-green-700 transition-colors shadow-lg hover:shadow-green-500/30">
                        Book Check-up
                    </a>
                 </div>
             </div>
        </section>

        {/* General Tips */}
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                    <div>
                        <h2 className="text-3xl font-bold text-slate-900 mb-6">Essential Dental Tips</h2>
                        <div className="space-y-4 text-slate-600 text-lg leading-relaxed">
                            <p>
                                When you consider the high cost of poor dental hygiene, adhering to basic care tips makes perfect sense. Preventative care is much less expensive than fixing neglected teeth.
                            </p>
                            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 mt-6">
                                <ul className="space-y-3">
                                    {[
                                        "Have a dental checkup at least EVERY 6 MONTHS.",
                                        "Brush twice a day with a soft toothbrush & fluoride toothpaste.",
                                        "Floss every single day.",
                                        "Use an interdental brush daily.",
                                        "Use an anti-microbial mouth rinse to control gingivitis.",
                                        "Quit smoking (it makes gum disease worse).",
                                        "If gums bleed when brushing or eating, see a dentist.",
                                    ].map((tip, idx) => (
                                        <li key={idx} className="flex items-start gap-3 text-slate-700">
                                            <CheckCircle2 size={18} className="mt-1 text-green-500 shrink-0" />
                                            <span>{tip}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                    
                    {/* Diabetes & Gums */}
                    <div className="bg-red-50 p-8 rounded-3xl border border-red-100">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center text-red-600">
                                <Activity size={24} />
                            </div>
                            <h3 className="text-2xl font-bold text-red-900">Diabetes & Oral Health</h3>
                        </div>
                        <p className="text-red-800/80 mb-6 leading-relaxed">
                            People with diabetes are at higher risk for gum disease. The relationship goes both ways:
                        </p>
                        <ul className="space-y-4">
                            <li className="flex gap-4 p-4 bg-white rounded-xl shadow-sm">
                                <AlertCircle className="text-red-500 shrink-0" />
                                <span className="text-slate-700 text-sm">Gum infections make it harder to control blood sugar levels.</span>
                            </li>
                            <li className="flex gap-4 p-4 bg-white rounded-xl shadow-sm">
                                <Clock className="text-red-500 shrink-0" />
                                <span className="text-slate-700 text-sm">Once an infection starts, it takes a long time to heal in diabetics.</span>
                            </li>
                            <li className="flex gap-4 p-4 bg-white rounded-xl shadow-sm">
                                <ShieldCheck className="text-red-500 shrink-0" />
                                <span className="text-slate-700 text-sm">Severe infection can lead to tooth loss. Protect your natural teeth!</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>

        {/* Brushing & Flossing Guide */}
        <section className="py-20 bg-slate-50 border-y border-slate-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-green-600 font-bold uppercase tracking-wide text-sm mb-2">Technique Matters</h2>
                    <h3 className="text-3xl font-bold text-slate-900">Mastering the Basics</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {/* Brushing */}
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                        <h4 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                            <Sparkles className="text-brand-500" /> Brushing Tips
                        </h4>
                        <ul className="space-y-4 text-sm text-slate-600">
                            <li className="flex gap-3">
                                <span className="font-bold text-brand-600">1.</span>
                                <span>Use a soft-bristled brush. Hard bristles can injure gums and wear down enamel.</span>
                            </li>
                            <li className="flex gap-3">
                                <span className="font-bold text-brand-600">2.</span>
                                <span>Place bristles at a 45-degree angle to the gum line. Slide tips under the gums gently.</span>
                            </li>
                            <li className="flex gap-3">
                                <span className="font-bold text-brand-600">3.</span>
                                <span>Use small circular motions. Don't scrub vigorously.</span>
                            </li>
                            <li className="flex gap-3">
                                <span className="font-bold text-brand-600">4.</span>
                                <span>Brush all surfaces: outside, inside, and chewing surfaces.</span>
                            </li>
                            <li className="flex gap-3">
                                <span className="font-bold text-brand-600">5.</span>
                                <span>Replace your brush every 2-3 months or after a cold.</span>
                            </li>
                            <li className="flex gap-3">
                                <span className="font-bold text-brand-600">6.</span>
                                <span>Brush your tongue to remove debris and freshen breath.</span>
                            </li>
                        </ul>
                    </div>

                    {/* Flossing */}
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                        <h4 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                            <Zap className="text-brand-500" /> Flossing Tips
                        </h4>
                        <ul className="space-y-4 text-sm text-slate-600">
                            <li className="flex gap-3">
                                <span className="font-bold text-brand-600">1.</span>
                                <span>Wrap about 18 inches of floss around your middle fingers.</span>
                            </li>
                            <li className="flex gap-3">
                                <span className="font-bold text-brand-600">2.</span>
                                <span>Hold floss tightly with thumbs and forefingers.</span>
                            </li>
                            <li className="flex gap-3">
                                <span className="font-bold text-brand-600">3.</span>
                                <span>Gently guide it between teeth. <strong>Don't "snap" it</strong> into the gums!</span>
                            </li>
                            <li className="flex gap-3">
                                <span className="font-bold text-brand-600">4.</span>
                                <span>Curve into a C-shape against the tooth at the gum line.</span>
                            </li>
                            <li className="flex gap-3">
                                <span className="font-bold text-brand-600">5.</span>
                                <span>Gently scrape the side of the tooth. Repeat for all teeth.</span>
                            </li>
                            <li className="flex gap-3">
                                <span className="font-bold text-brand-600">6.</span>
                                <span>Use a clean section of floss for each tooth.</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>

        {/* Child Care */}
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center gap-4 mb-10 justify-center">
                    <Baby size={32} className="text-pink-500" />
                    <h2 className="text-3xl font-bold text-slate-900">Child Dental Care</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="bg-pink-50 p-6 rounded-2xl border border-pink-100">
                        <h4 className="font-bold text-pink-900 mb-4 flex items-center gap-2"><Smile size={18} /> Brushing</h4>
                        <p className="text-sm text-pink-800 mb-4">
                            Start brushing as soon as teeth appear. Do it for them until age 4-5.
                        </p>
                        <p className="text-sm text-pink-800 font-medium">
                            Teaching Tip: Have them brush in the morning, and you brush at night until they master the skill.
                        </p>
                    </div>

                    <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
                        <h4 className="font-bold text-blue-900 mb-4 flex items-center gap-2"><Zap size={18} /> Flossing</h4>
                        <p className="text-sm text-blue-800 mb-4">
                            Start flossing your child's teeth as soon as they touch each other. This prevents cavities between teeth.
                        </p>
                        <p className="text-sm text-blue-800 font-medium">
                            If local water lacks fluoride, consult us for supplements.
                        </p>
                    </div>

                    <div className="bg-orange-50 p-6 rounded-2xl border border-orange-100">
                        <h4 className="font-bold text-orange-900 mb-4 flex items-center gap-2"><Milk size={18} /> Diet</h4>
                        <p className="text-sm text-orange-800 mb-4">
                            Avoid sticky, sugary foods like taffy and raisins. Don't snack before bedtime.
                        </p>
                        <p className="text-sm text-orange-800 font-medium">
                            Good snacks: Cheese, yogurt, milk, peanuts. They help clear harmful sugars.
                        </p>
                    </div>
                </div>
            </div>
        </section>

        {/* Emergency / First Aid */}
        <section className="py-20 bg-slate-900 text-white">
             <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-start gap-6">
                    <div className="hidden md:block w-16 h-16 bg-red-500 rounded-full flex items-center justify-center shrink-0">
                        <Stethoscope size={32} />
                    </div>
                    <div>
                        <h2 className="text-3xl font-bold mb-6">First Aid: Knocked Out Tooth</h2>
                        <p className="text-slate-300 text-lg mb-8">
                            If a permanent tooth is knocked out, act fast! Every minute counts.
                        </p>
                        
                        <div className="space-y-4">
                            <div className="flex gap-4 items-center bg-white/10 p-4 rounded-xl">
                                <span className="font-bold text-xl text-red-400">1</span>
                                <p>Handle the tooth by the <strong>crown</strong>, not the root.</p>
                            </div>
                            <div className="flex gap-4 items-center bg-white/10 p-4 rounded-xl">
                                <span className="font-bold text-xl text-red-400">2</span>
                                <p>Rinse gently in milk or saline if dirty. Do not scrub.</p>
                            </div>
                            <div className="flex gap-4 items-center bg-white/10 p-4 rounded-xl">
                                <span className="font-bold text-xl text-red-400">3</span>
                                <p><strong>Put it back in the socket</strong> immediately if possible. Bite on a handkerchief to hold it.</p>
                            </div>
                            <div className="flex gap-4 items-center bg-white/10 p-4 rounded-xl">
                                <span className="font-bold text-xl text-red-400">4</span>
                                <p>If you can't reinsert it, store it in <strong>milk</strong> or saliva (inside cheek). Never in water.</p>
                            </div>
                            <div className="flex gap-4 items-center bg-white/10 p-4 rounded-xl border border-red-500/50">
                                <span className="font-bold text-xl text-red-400">!</span>
                                <p>Contact dentist immediately. <strong>Do not</strong> reinsert a baby (milk) tooth.</p>
                            </div>
                        </div>
                    </div>
                </div>
             </div>
        </section>

        {/* CTA */}
        <section id="contact" className="py-20 bg-slate-50 border-t border-slate-100">
             <div className="max-w-5xl mx-auto px-4 text-center">
                <h2 className="text-3xl font-bold text-slate-900 mb-4">Schedule Your Check-up Today</h2>
                <p className="text-slate-600 mb-8 text-lg max-w-2xl mx-auto">
                    Don't wait for pain to visit the dentist. Preventive care is the key to a lifetime of healthy smiles.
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