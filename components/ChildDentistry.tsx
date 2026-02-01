import React, { useEffect } from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { Link } from 'react-router-dom';
import { Smile, Heart, ShieldCheck, Phone, ArrowRight, Baby, Milk, Sparkles, Clock, CheckCircle2 } from 'lucide-react';

export const ChildDentistry: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <main className="flex-grow">
        {/* Hero Section - Designed to look softer and friendlier */}
        <section className="bg-slate-900 pt-32 pb-24 px-4 sm:px-6 lg:px-8 text-center relative overflow-hidden">
             {/* Background Gradients - Warmer colors for kids page */}
             <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-pink-500 rounded-full opacity-10 blur-3xl"></div>
             <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 bg-brand-400 rounded-full opacity-20 blur-3xl"></div>
             
             <div className="relative z-10 max-w-4xl mx-auto">
                 <span className="inline-block py-1 px-3 rounded-full bg-white/10 border border-white/20 text-brand-200 text-sm font-semibold mb-6">
                    Pedodontics & Pediatric Care
                 </span>
                 <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-8 tracking-tight leading-tight">
                     Gentle Dental Care for <br/>
                     <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-300 to-brand-200">Little Smiles</span>
                 </h1>
                 <p className="text-slate-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-10">
                     Specialized care focusing on child psychology, trust, and prevention. We make visiting the dentist an enjoyable experience for your little ones.
                 </p>
                 <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <a href="#contact" className="inline-flex items-center justify-center px-8 py-3.5 bg-brand-600 text-white rounded-xl font-bold hover:bg-brand-700 transition-colors shadow-lg hover:shadow-brand-500/30">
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
                        <div className="absolute inset-0 bg-brand-100 rounded-2xl transform -rotate-3"></div>
                        <img 
                            src="https://ojxtsjmowvocewzwglbl.supabase.co/storage/v1/object/public/images/ortho/dental%20implants.jpeg" 
                            alt="Happy Child at Dentist" 
                            className="relative rounded-2xl shadow-xl w-full h-auto object-cover"
                        />
                    </div>
                    <div className="order-1 lg:order-2">
                        <h2 className="text-3xl font-bold text-slate-900 mb-6">What is Pedodontics?</h2>
                        <div className="space-y-4 text-slate-600 text-lg leading-relaxed">
                            <p>
                                Pedodontics (Pediatric Dentistry) is a dedicated branch of dental science for the treatment of children. It is considered one of the most challenging branches as it involves caring for young patients who often don't understand what is best for them.
                            </p>
                            <p>
                                At <span className="font-semibold text-brand-600">Smile 'n' Shine</span>, we distinguish ourselves by focusing on establishing trust and confidence. Our specialists are trained in child psychology to make every visit enjoyable.
                            </p>
                            <div className="bg-pink-50 p-6 rounded-xl border border-pink-100 mt-6">
                                <h4 className="font-bold text-pink-900 mb-2 flex items-center gap-2"><Heart size={18} className="fill-pink-500 text-pink-500" /> Why Special Care?</h4>
                                <p className="text-pink-800 text-sm">
                                    Pediatric dentists undergo 2-3 extra years of training to meet the unique needs of infants, children, and adolescents, including those with special health care needs.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/* Why Primary Teeth Matter */}
        <section className="py-20 bg-slate-50 border-y border-slate-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-brand-600 font-bold uppercase tracking-wide text-sm mb-2">Foundation of Health</h2>
                    <h3 className="text-3xl font-bold text-slate-900">Why Are Baby Teeth Important?</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 text-center hover:-translate-y-1 transition-transform">
                        <div className="w-14 h-14 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 mx-auto mb-6">
                            <Milk size={28} />
                        </div>
                        <h4 className="text-xl font-bold text-slate-900 mb-3">Nutrition & Digestion</h4>
                        <p className="text-slate-600 leading-relaxed">
                            Primary teeth allow children to chew properly, maintaining good nutrition which is crucial for their growth and development.
                        </p>
                    </div>
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 text-center hover:-translate-y-1 transition-transform">
                        <div className="w-14 h-14 bg-purple-50 rounded-full flex items-center justify-center text-purple-600 mx-auto mb-6">
                            <Smile size={28} />
                        </div>
                        <h4 className="text-xl font-bold text-slate-900 mb-3">Speech Development</h4>
                        <p className="text-slate-600 leading-relaxed">
                            Teeth play a vital role in speech development. Healthy teeth help children speak clearly and confidently.
                        </p>
                    </div>
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 text-center hover:-translate-y-1 transition-transform">
                        <div className="w-14 h-14 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-600 mx-auto mb-6">
                            <ArrowRight size={28} />
                        </div>
                        <h4 className="text-xl font-bold text-slate-900 mb-3">Saving Space</h4>
                        <p className="text-slate-600 leading-relaxed">
                            They act as placeholders for permanent teeth. Premature loss can lead to crowding or alignment issues later in life.
                        </p>
                    </div>
                </div>
            </div>
        </section>

        {/* Parent's Guide / Best Practices */}
        <section className="py-20 bg-white">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">Summary of Best Practices</h2>
                
                <div className="space-y-6">
                    <div className="flex gap-6 p-6 rounded-2xl bg-brand-50/50 border border-brand-100 items-start">
                        <div className="shrink-0 w-10 h-10 bg-brand-600 rounded-full flex items-center justify-center text-white mt-1">
                            <Clock size={20} />
                        </div>
                        <div>
                            <h4 className="text-lg font-bold text-slate-900 mb-2">When to Start Cleaning?</h4>
                            <p className="text-slate-700">
                                <strong>"Early you start, better it proves."</strong> The American Academy of Pediatric Dentistry recommends cleaning gums at birth with a soft damp cloth. Do not use fluoridated toothpaste until age 2-3.
                            </p>
                        </div>
                    </div>

                    <div className="flex gap-6 p-6 rounded-2xl bg-brand-50/50 border border-brand-100 items-start">
                        <div className="shrink-0 w-10 h-10 bg-brand-600 rounded-full flex items-center justify-center text-white mt-1">
                            <Baby size={20} />
                        </div>
                        <div>
                            <h4 className="text-lg font-bold text-slate-900 mb-2">First Dental Visit</h4>
                            <p className="text-slate-700">
                                <strong>"By the First Birthday."</strong> Children should visit the dentist when they receive their first tooth or by their first birthday. Early detection helps prevents "Nursing Caries" or bottle rot.
                            </p>
                        </div>
                    </div>

                    <div className="flex gap-6 p-6 rounded-2xl bg-brand-50/50 border border-brand-100 items-start">
                        <div className="shrink-0 w-10 h-10 bg-brand-600 rounded-full flex items-center justify-center text-white mt-1">
                            <Milk size={20} />
                        </div>
                        <div>
                            <h4 className="text-lg font-bold text-slate-900 mb-2">Preventing Bottle Decay</h4>
                            <p className="text-slate-700">
                                Avoid putting your child to bed with a bottle. Milk or juice sitting on teeth overnight causes severe decay ("Bottle Mouth"). Encourage drinking from a cup by the first birthday.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/* Detailed Info Sections */}
        <section className="py-20 bg-slate-900 text-slate-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                 <h2 className="text-3xl font-bold text-white mb-12 text-center">Advanced Prevention & Care</h2>

                 <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                     {/* Fluoride */}
                     <div>
                         <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                             <Sparkles className="text-yellow-400" /> Fluoride Treatments
                         </h3>
                         <p className="leading-relaxed mb-4">
                            When primary teeth appear, we apply topical fluoride to harden enamel and ward off cavities. Consistent use makes enamel resistant to acid attacks from bacteria and sugars.
                         </p>
                         <p className="text-sm text-slate-400 bg-slate-800 p-4 rounded-lg">
                            <strong className="text-white">Note:</strong> While toothpaste contains fluoride, professional application is more effective. Be careful with quantity at home to prevent discoloration.
                         </p>
                     </div>

                     {/* Sealants */}
                     <div>
                         <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                             <ShieldCheck className="text-emerald-400" /> Dental Sealants
                         </h3>
                         <p className="leading-relaxed mb-4">
                            As permanent molars come in, we apply a thin wash of resin (Sealant) to the back teeth where chewing happens. This protective coating seals deep grooves, keeping bacteria and food particles out of hard-to-reach crevices.
                         </p>
                         <p className="text-sm text-slate-400 bg-slate-800 p-4 rounded-lg">
                            <strong className="text-white">Teamwork:</strong> Sealants are great, but they don't replace brushing. Parents must help children maintain good habits.
                         </p>
                     </div>

                     {/* Orthodontics */}
                     <div>
                         <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                             <Smile className="text-blue-400" /> Early Orthodontics
                         </h3>
                         <p className="leading-relaxed">
                            Orthodontic treatment begins earlier now. Kids as young as 7 may use corrective appliances. Early manipulation of teeth can be easier and more effective, often preventing major orthodontic work later in life. Modern plastic-based materials are efficient and comfortable.
                         </p>
                     </div>

                     {/* Restorations */}
                     <div>
                         <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                             <CheckCircle2 className="text-purple-400" /> Fillings & Crowns
                         </h3>
                         <p className="leading-relaxed">
                            New innovations offer attractive tooth-colored composite resins for fillings. For extensive decay or malformation in baby teeth, stainless steel crowns are often used to maintain the tooth while regulating decay until the permanent tooth arrives.
                         </p>
                     </div>
                 </div>
            </div>
        </section>

        {/* CTA */}
        <section id="contact" className="py-20 bg-brand-50">
             <div className="max-w-5xl mx-auto px-4 text-center">
                <h2 className="text-3xl font-bold text-slate-900 mb-4">Partner With Us for Your Child's Health</h2>
                <p className="text-slate-600 mb-8 text-lg max-w-2xl mx-auto">
                    A partnership with your child's dentist will keep their teeth healthy and strong. Limit sugary snacks, brush regularly, and schedule routine check-ups.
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