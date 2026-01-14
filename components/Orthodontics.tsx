import React, { useEffect } from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { Link } from 'react-router-dom';
import { Smile, CheckCircle2, Clock, Calendar, UserCheck, Phone, ArrowRight, HelpCircle, GraduationCap } from 'lucide-react';

export const Orthodontics: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-slate-900 pt-32 pb-24 px-4 sm:px-6 lg:px-8 text-center relative overflow-hidden">
             <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-purple-600 rounded-full opacity-20 blur-3xl"></div>
             <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 bg-blue-600 rounded-full opacity-20 blur-3xl"></div>
             
             <div className="relative z-10 max-w-4xl mx-auto">
                 <span className="inline-block py-1 px-3 rounded-full bg-white/10 border border-white/20 text-purple-200 text-sm font-semibold mb-6">
                    Braces & Aligners
                 </span>
                 <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-8 tracking-tight leading-tight">
                     Perfect Alignment for a <br/>
                     <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-white">Flawless Smile</span>
                 </h1>
                 <p className="text-slate-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-10">
                     From traditional braces to invisible aligners, we offer comprehensive orthodontic solutions for children and adults to correct irregular teeth and jaws.
                 </p>
                 <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <a href="#contact" className="inline-flex items-center justify-center px-8 py-3.5 bg-purple-600 text-white rounded-xl font-bold hover:bg-purple-700 transition-colors shadow-lg hover:shadow-purple-500/30">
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
                        <h2 className="text-3xl font-bold text-slate-900 mb-6">What is Orthodontics?</h2>
                        <div className="space-y-4 text-slate-600 text-lg leading-relaxed">
                            <p>
                                Orthodontics is the branch of dentistry dealing with the study and treatment of malocclusions (improper bites), which result from irregular teeth, disproportionate jaw relationships, or both.
                            </p>
                            <div className="bg-purple-50 border-l-4 border-purple-500 p-4 rounded-r-lg my-4">
                                <p className="text-purple-900 font-medium">
                                    The term comes from the Greek words <em>ortho</em> (straight) and <em>odons</em> (tooth).
                                </p>
                            </div>
                            <p>
                                At <strong>Smile 'n' Shine Dental Care Centre</strong>, we provide the best possible orthodontic care under the expertise of <span className="font-bold text-slate-900">Dr. Varun Grover</span>. We are a one-stop solution for all kinds of orthodontic treatments, including adult orthodontics, invisible braces, and ClearPath aligners.
                            </p>
                        </div>
                    </div>
                    <div className="relative">
                        <div className="absolute inset-0 bg-purple-100 rounded-2xl transform rotate-3 opacity-50"></div>
                        <img 
                            src="https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=1000" 
                            alt="Orthodontic Treatment" 
                            className="relative rounded-2xl shadow-xl w-full h-auto object-cover"
                        />
                    </div>
                </div>
            </div>
        </section>

        {/* What is it useful for? */}
        <section className="py-20 bg-slate-50 border-y border-slate-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-purple-600 font-bold uppercase tracking-wide text-sm mb-2">Scope of Treatment</h2>
                    <h3 className="text-3xl font-bold text-slate-900">How Orthodontics Helps</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[
                        { title: "Straighten Teeth", desc: "Correction of crooked and irregular teeth using metallic or tooth-colored braces." },
                        { title: "Jaw Correction", desc: "Modifying jaw growth in growing children to fix disproportionate upper or lower jaws." },
                        { title: "Habit Control", desc: "Regulation of harmful habits like thumb sucking, nail biting, or tongue thrusting." },
                        { title: "Eruption Guidance", desc: "Ensuring milk teeth fall off on time and helping permanent teeth take proper positions." }
                    ].map((item, idx) => (
                        <div key={idx} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:border-purple-200 transition-colors hover:-translate-y-1 duration-300">
                            <div className="w-10 h-10 bg-purple-50 rounded-full flex items-center justify-center text-purple-600 mb-4">
                                <CheckCircle2 size={20} />
                            </div>
                            <h4 className="font-bold text-slate-900 mb-2">{item.title}</h4>
                            <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        {/* Do I need treatment? */}
        <section className="py-20 bg-white">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">Do I Need Orthodontic Treatment?</h2>
                
                <div className="bg-slate-50 rounded-3xl p-8 md:p-12 border border-slate-100">
                    <p className="text-lg text-slate-600 mb-6 font-medium text-center">You may need treatment if you experience any of the following:</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                        {[
                            "Irregularly placed or crooked teeth",
                            "Visible gaps between teeth",
                            "Prominent or disproportionate jaws",
                            "Unpleasing smile due to alignment",
                            "Thumb sucking or tongue thrusting habits",
                            "Forwardly placed teeth (fullness around lips)"
                        ].map((item, idx) => (
                            <div key={idx} className="flex items-center gap-3">
                                <div className="w-6 h-6 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 shrink-0">
                                    <span className="text-xs font-bold">{idx + 1}</span>
                                </div>
                                <span className="text-slate-700">{item}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>

        {/* The Procedure Journey */}
        <section className="py-20 bg-slate-900 text-white">
             <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl font-bold mb-16 text-center">Your Treatment Journey</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
                    {/* Connecting Line (Desktop) */}
                    <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-slate-700 -z-10 transform scale-x-75"></div>

                    {/* Step 1 */}
                    <div className="relative flex flex-col items-center text-center">
                        <div className="w-24 h-24 bg-slate-800 rounded-full border-4 border-purple-500 flex items-center justify-center mb-6 shadow-lg shadow-purple-500/20">
                            <UserCheck size={32} className="text-purple-400" />
                        </div>
                        <h4 className="text-xl font-bold text-white mb-3">1. Consultation</h4>
                        <p className="text-slate-400 leading-relaxed px-4">
                            Dr. Varun Grover will perform a thorough clinical examination to decide if treatment is required and discuss all possible options with you.
                        </p>
                    </div>

                    {/* Step 2 */}
                    <div className="relative flex flex-col items-center text-center">
                        <div className="w-24 h-24 bg-slate-800 rounded-full border-4 border-blue-500 flex items-center justify-center mb-6 shadow-lg shadow-blue-500/20">
                            <GraduationCap size={32} className="text-blue-400" />
                        </div>
                        <h4 className="text-xl font-bold text-white mb-3">2. Records & Analysis</h4>
                        <p className="text-slate-400 leading-relaxed px-4">
                            We collect your history, photographs, teeth impressions, and radiographs (X-rays). These are studied to plan the precise treatment procedure.
                        </p>
                    </div>

                    {/* Step 3 */}
                    <div className="relative flex flex-col items-center text-center">
                        <div className="w-24 h-24 bg-slate-800 rounded-full border-4 border-emerald-500 flex items-center justify-center mb-6 shadow-lg shadow-emerald-500/20">
                            <Calendar size={32} className="text-emerald-400" />
                        </div>
                        <h4 className="text-xl font-bold text-white mb-3">3. Treatment Phase</h4>
                        <p className="text-slate-400 leading-relaxed px-4">
                            Treatment begins! Duration typically varies from <strong>14-20 months</strong>. You will visit the clinic at least once a month for adjustments.
                        </p>
                    </div>
                </div>
             </div>
        </section>

        {/* Adult Orthodontics & FAQ */}
        <section className="py-20 bg-purple-50">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                 <div className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-purple-100">
                     <div className="flex items-start gap-6">
                         <div className="hidden md:flex w-16 h-16 bg-purple-100 rounded-2xl items-center justify-center text-purple-600 shrink-0">
                             <HelpCircle size={32} />
                         </div>
                         <div>
                             <h3 className="text-2xl font-bold text-slate-900 mb-4">Can Adults Get Braces?</h3>
                             <p className="text-lg text-slate-700 leading-relaxed mb-6">
                                 <strong>Certainly!</strong> Orthodontic treatment can be carried out on anybody irrespective of age.
                             </p>
                             <p className="text-slate-600 leading-relaxed mb-6">
                                 It is a common misconception that adults cannot be treated. Today, more and more adults successfully straighten their teeth to improve their smile and oral health. Orthodontics provides a beautiful smile at any age!
                             </p>
                             <div className="flex items-center gap-2 text-purple-700 font-semibold">
                                 <Smile size={20} />
                                 <span>Taking care of your smile is part of taking care of yourself.</span>
                             </div>
                         </div>
                     </div>
                 </div>
            </div>
        </section>

        {/* CTA */}
        <section id="contact" className="py-20 bg-slate-50 border-t border-slate-100">
             <div className="max-w-5xl mx-auto px-4 text-center">
                <h2 className="text-3xl font-bold text-slate-900 mb-4">Start Your Journey to a Perfect Smile</h2>
                <p className="text-slate-600 mb-8 text-lg max-w-2xl mx-auto">
                    Whether you are a child, teen, or adult, it's never too late to get the smile you deserve.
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