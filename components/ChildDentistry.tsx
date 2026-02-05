
import React, { useEffect } from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { Link } from 'react-router-dom';
import { Smile, Heart, ShieldCheck, Phone, ArrowRight, Baby, Milk, Sparkles, CheckCircle2 } from 'lucide-react';
import { usePageContent } from '../hooks/usePageContent';

export const ChildDentistry: React.FC = () => {
  const { content } = usePageContent('child-dentistry');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-slate-900 pt-32 pb-24 px-4 sm:px-6 lg:px-8 text-center relative overflow-hidden">
             <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-pink-500 rounded-full opacity-20 blur-3xl"></div>
             <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 bg-brand-400 rounded-full opacity-20 blur-3xl"></div>
             
             <div className="relative z-10 max-w-4xl mx-auto">
                 <span className="inline-block py-1 px-3 rounded-full bg-white/10 border border-white/20 text-pink-200 text-sm font-semibold mb-6">
                    Pedodontics & Pediatric Care
                 </span>
                 <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-8 tracking-tight leading-tight">
                     Gentle Dental Care for <br/>
                     <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-300 to-white">Little Smiles</span>
                 </h1>
                 <p className="text-slate-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-10">
                     Specialized care focusing on child psychology, trust, and prevention. We make visiting the dentist an enjoyable experience for your little ones.
                 </p>
                 <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <a href="#contact" className="inline-flex items-center justify-center px-8 py-3.5 bg-pink-600 text-white rounded-xl font-bold hover:bg-pink-700 transition-colors shadow-lg hover:shadow-pink-500/30">
                        Book Kids Appointment
                    </a>
                 </div>
             </div>
        </section>

        {/* Introduction */}
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div className="relative order-2 lg:order-1">
                        <div className="absolute inset-0 bg-pink-100 rounded-2xl transform -rotate-3 opacity-50"></div>
                        <img 
                            src={content['intro_image'] || "https://ojxtsjmowvocewzwglbl.supabase.co/storage/v1/object/public/images/site-assets/img1.jpeg"} 
                            alt="Happy Child Patient" 
                            className="relative rounded-2xl shadow-xl w-full h-auto object-cover"
                        />
                    </div>
                    <div className="order-1 lg:order-2">
                        <h2 className="text-3xl font-bold text-slate-900 mb-6">Why a Pedodontist?</h2>
                        <div className="space-y-4 text-slate-600 text-lg leading-relaxed">
                            <p>
                                Pediatric dentistry is dedicated to the oral health of children from infancy through the teen years. Children are not just small adults; their dental needs and psychological approach to treatment are entirely different.
                            </p>
                            <p>
                                At <span className="font-semibold text-pink-600">Smile 'n' Shine</span>, our specialist <strong>Dr. Payal Narula</strong> ensures that your child builds a positive relationship with dental care that lasts a lifetime.
                            </p>
                            
                            <div className="bg-pink-50 p-6 rounded-xl border border-pink-100 mt-4">
                                <h4 className="font-bold text-pink-900 mb-2 flex items-center gap-2"><Smile size={20} /> The First Visit</h4>
                                <p className="text-pink-800 text-sm">
                                    We recommend the first dental visit by the <strong>first birthday</strong>. Early visits help detect problems early and accustom the child to the clinic environment.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/* Services for Kids */}
        <section className="py-20 bg-slate-50 border-y border-slate-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-pink-600 font-bold uppercase tracking-wide text-sm mb-2">Our Services</h2>
                    <h3 className="text-3xl font-bold text-slate-900">Comprehensive Kids Care</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {/* Pit & Fissure Sealants */}
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:border-pink-200 transition-colors">
                        <div className="w-12 h-12 bg-purple-50 rounded-full flex items-center justify-center text-purple-600 mb-6">
                            <ShieldCheck size={24} />
                        </div>
                        <h4 className="text-xl font-bold text-slate-900 mb-3">Pit & Fissure Sealants</h4>
                        <p className="text-slate-600 leading-relaxed text-sm">
                            A protective coating applied to the chewing surfaces of back teeth (molars) to prevent cavities in deep grooves where brushes can't reach.
                        </p>
                    </div>

                    {/* Fluoride Treatment */}
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:border-pink-200 transition-colors">
                        <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 mb-6">
                            <Sparkles size={24} />
                        </div>
                        <h4 className="text-xl font-bold text-slate-900 mb-3">Fluoride Application</h4>
                        <p className="text-slate-600 leading-relaxed text-sm">
                            Professional fluoride treatment strengthens enamel and makes teeth more resistant to decay. Recommended every 6 months.
                        </p>
                    </div>

                    {/* Habit Breaking */}
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:border-pink-200 transition-colors">
                        <div className="w-12 h-12 bg-orange-50 rounded-full flex items-center justify-center text-orange-600 mb-6">
                            <Baby size={24} />
                        </div>
                        <h4 className="text-xl font-bold text-slate-900 mb-3">Habit Breaking</h4>
                        <p className="text-slate-600 leading-relaxed text-sm">
                            Custom appliances to stop harmful habits like thumb sucking, tongue thrusting, or mouth breathing that affect jaw growth.
                        </p>
                    </div>

                    {/* Space Maintainers */}
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:border-pink-200 transition-colors">
                        <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center text-green-600 mb-6">
                            <ArrowRight size={24} />
                        </div>
                        <h4 className="text-xl font-bold text-slate-900 mb-3">Space Maintainers</h4>
                        <p className="text-slate-600 leading-relaxed text-sm">
                            If a milk tooth is lost early, this device holds the space open for the permanent tooth to erupt correctly, preventing crowding.
                        </p>
                    </div>

                    {/* RCT for Kids */}
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:border-pink-200 transition-colors">
                        <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center text-red-600 mb-6">
                            <Heart size={24} />
                        </div>
                        <h4 className="text-xl font-bold text-slate-900 mb-3">Pulpectomy (Kids RCT)</h4>
                        <p className="text-slate-600 leading-relaxed text-sm">
                            Saving an infected milk tooth is vital for chewing and guiding permanent teeth. We perform painless root canal treatments for children.
                        </p>
                    </div>

                    {/* Diet Counseling */}
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:border-pink-200 transition-colors">
                        <div className="w-12 h-12 bg-yellow-50 rounded-full flex items-center justify-center text-yellow-600 mb-6">
                            <Milk size={24} />
                        </div>
                        <h4 className="text-xl font-bold text-slate-900 mb-3">Diet Counseling</h4>
                        <p className="text-slate-600 leading-relaxed text-sm">
                            Guidance on healthy snacking and feeding habits to prevent "Nursing Bottle Caries" and rampant tooth decay.
                        </p>
                    </div>
                </div>
            </div>
        </section>

        {/* Nursing Bottle Caries */}
        <section className="py-20 bg-white">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-pink-50 rounded-3xl p-8 md:p-12 border border-pink-100 flex flex-col md:flex-row gap-8 items-center">
                    <div className="flex-1">
                        <h3 className="text-2xl font-bold text-slate-900 mb-4">Warning: Nursing Bottle Caries</h3>
                        <p className="text-slate-700 mb-4 leading-relaxed">
                            Allowing your baby to fall asleep with a bottle containing milk, formula, or juice can cause rapid decay of the upper front teeth.
                        </p>
                        <h5 className="font-bold text-pink-800 mb-2">Prevention Tips:</h5>
                        <ul className="space-y-2">
                            <li className="flex items-start gap-2 text-slate-700 text-sm">
                                <CheckCircle2 size={16} className="mt-0.5 text-pink-600" /> Clean baby's gums with a damp cloth after feeding.
                            </li>
                            <li className="flex items-start gap-2 text-slate-700 text-sm">
                                <CheckCircle2 size={16} className="mt-0.5 text-pink-600" /> Don't let the child walk around with a bottle.
                            </li>
                            <li className="flex items-start gap-2 text-slate-700 text-sm">
                                <CheckCircle2 size={16} className="mt-0.5 text-pink-600" /> Start cup feeding by 12 months.
                            </li>
                        </ul>
                    </div>
                    <div className="shrink-0">
                        <Milk size={120} className="text-pink-200" />
                    </div>
                </div>
            </div>
        </section>

        {/* CTA */}
        <section id="contact" className="py-20 bg-slate-50 border-t border-slate-100">
             <div className="max-w-5xl mx-auto px-4 text-center">
                <h2 className="text-3xl font-bold text-slate-900 mb-4">Healthy Habits Start Young</h2>
                <p className="text-slate-600 mb-8 text-lg max-w-2xl mx-auto">
                    Give your child the gift of a healthy smile. Schedule their visit with our friendly team today.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link to="/contact-us" className="inline-flex items-center justify-center px-8 py-4 bg-pink-600 text-white rounded-xl font-bold hover:bg-pink-700 transition-colors shadow-lg shadow-pink-500/20">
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
