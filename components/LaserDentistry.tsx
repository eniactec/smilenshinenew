
import React, { useEffect } from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight, Phone, Zap, ShieldCheck, Activity, Sparkles, Smile } from 'lucide-react';

export const LaserDentistry: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const benefits = [
    { title: "Minimal / No Pain", desc: "Advanced laser technology ensures a much more comfortable experience compared to traditional methods." },
    { title: "No Bleeding, No Stitches", desc: "Lasers promote blood clotting and minimize tissue trauma, often eliminating the need for sutures." },
    { title: "Faster Healing", desc: "The sterilized environment and precision of the laser lead to significantly quicker recovery times." },
    { title: "High Precision", desc: "Lasers allow our specialists to target only the affected area, preserving healthy tissue." },
    { title: "Safer, Sterilized Treatment", desc: "The high-energy beam sterilizes the area as it works, reducing the risk of bacterial infection." }
  ];

  const treatments = [
    { title: "Gum Treatment (No Surgery)", desc: "Treat periodontal disease effectively without the need for invasive surgical procedures.", icon: Activity },
    { title: "Laser Teeth Whitening", desc: "Achieve a brighter, whiter smile in a fraction of the time with minimal clinical sensitivity.", icon: Sparkles },
    { title: "Ulcer Relief", desc: "Instant relief from painful mouth ulcers and cold sores with quick laser healing.", icon: ShieldCheck },
    { title: "Smile Design / Gum Contouring", desc: "Reshape your gum line for a more aesthetic and balanced smile.", icon: Smile },
    { title: "Root Canal Disinfection", desc: "Advanced laser sterilization for superior cleaning of root canals.", icon: Zap }
  ];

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
                    Cutting-Edge Precision
                 </span>
                 <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-8 tracking-tight leading-tight uppercase">
                     Laser Dental <br/> & Teeth Whitening
                 </h1>
                 <p className="text-slate-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-10">
                    At Smile 'n' Shine Dental Care Centre, we provide the future of dental care with NABH accredited laser technology since 2003.
                 </p>
                 <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <a href="#contact" className="inline-flex items-center justify-center px-8 py-3.5 bg-brand-600 text-white rounded-xl font-bold hover:bg-brand-700 transition-colors shadow-lg hover:shadow-brand-500/30">
                        Book Laser Consultation
                    </a>
                 </div>
             </div>
        </section>

        {/* Benefits Section */}
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div className="relative">
                        <div className="absolute -inset-4 bg-brand-100 rounded-2xl transform -rotate-2"></div>
                        <div className="relative rounded-2xl shadow-2xl overflow-hidden border-4 border-white bg-white">
                            <img 
                                src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=1000" 
                                alt="Modern Laser Dental Treatment" 
                                className="w-full h-auto object-cover"
                            />
                            <div className="p-8 bg-gradient-to-br from-brand-600 to-brand-800 text-white">
                                <h4 className="text-2xl font-bold mb-4">Advanced Laser Care</h4>
                                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                                    <li className="flex items-center gap-2"><CheckCircle2 size={16} /> Minimal / No Pain</li>
                                    <li className="flex items-center gap-2"><CheckCircle2 size={16} /> High Precision</li>
                                    <li className="flex items-center gap-2"><CheckCircle2 size={16} /> No Bleeding, No Stitches</li>
                                    <li className="flex items-center gap-2"><CheckCircle2 size={16} /> Faster Healing</li>
                                </ul>
                            </div>
                        </div>
                        <div className="absolute top-6 right-6 bg-brand-500 text-white py-1 px-4 rounded-full text-xs font-bold uppercase tracking-widest shadow-lg">
                             NABH Accredited Since 2003
                        </div>
                    </div>
                    <div>
                        <h2 className="text-brand-600 font-bold uppercase tracking-wide text-sm mb-2">Why Laser?</h2>
                        <h3 className="text-4xl font-bold text-slate-900 mb-8 italic">Benefits of Laser Dentistry</h3>
                        <div className="space-y-6">
                            {benefits.map((benefit, idx) => (
                                <div key={idx} className="flex gap-4">
                                    <div className="mt-1 w-6 h-6 bg-brand-50 rounded-full flex items-center justify-center text-brand-600 shrink-0">
                                        <CheckCircle2 size={16} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-900 mb-1">{benefit.title}</h4>
                                        <p className="text-slate-600">{benefit.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/* Treatments Offered */}
        <section className="py-20 bg-slate-50 border-y border-slate-100 italic">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-brand-600 font-bold uppercase tracking-wide text-sm mb-2 italic">Laser Treatments We Offer</h2>
                    <h3 className="text-3xl font-bold text-slate-900 italic">Advanced Solutions for Modern Needs</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {treatments.map((treatment, idx) => (
                        <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:border-brand-200 hover:-translate-y-1 transition-all duration-300">
                            <div className="w-14 h-14 bg-brand-50 rounded-xl flex items-center justify-center text-brand-600 mb-6">
                                <treatment.icon size={28} />
                            </div>
                            <h4 className="text-xl font-bold text-slate-900 mb-3">{treatment.title}</h4>
                            <p className="text-slate-600 leading-relaxed">
                                {treatment.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        {/* Why Choose Smile 'n' Shine Section */}
        <section className="py-20 bg-brand-600 text-white italic">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 className="text-white/80 font-bold uppercase tracking-wide text-sm mb-2 italic">Excellence in Care</h2>
                        <h3 className="text-4xl font-bold mb-8 italic">Why Choose Us for Laser Care?</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 italic">
                            {[
                                "NABH Accredited Clinic",
                                "Advanced Laser Technology",
                                "Experienced Team",
                                "International Sterilization Protocols",
                                "Patient-Centric Care",
                                "Gurgaon's Trusted Center since 2003"
                            ].map((item, idx) => (
                                <div key={idx} className="flex items-center gap-3 italic">
                                    <CheckCircle2 size={20} className="text-brand-300 italic" />
                                    <span className="font-medium italic">{item}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm p-10 rounded-3xl border border-white/20 italic">
                         <h4 className="text-2xl font-bold mb-4 italic">Experience the Difference</h4>
                         <p className="text-brand-100 text-lg mb-8 italic leading-relaxed">
                            Traditional dentistry often involves drills and scalpels which can be intimidating. Our laser treatments offer a quiet, vibration-free, and largely pain-free alternative that patients love.
                         </p>
                         <Link to="/contact-us" className="inline-flex items-center text-white font-bold hover:underline italic">
                            Get a free consultation today <ArrowRight size={20} className="ml-2" />
                         </Link>
                    </div>
                </div>
            </div>
        </section>

        {/* CTA */}
        <section id="contact" className="py-20 bg-white">
             <div className="max-w-5xl mx-auto px-4 text-center">
                <h2 className="text-3xl font-bold text-slate-900 mb-4 italic">Ready for a Painless Dental Experience?</h2>
                <p className="text-slate-600 mb-8 text-lg max-w-2xl mx-auto italic">
                    Consult with our laser dentistry specialists today and see if our advanced treatments are right for you.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link to="/contact-us" className="inline-flex items-center justify-center px-8 py-4 bg-brand-600 text-white rounded-xl font-bold hover:bg-brand-700 transition-colors shadow-lg shadow-brand-500/20 italic">
                        <Phone size={20} className="mr-2" /> Book Appointment
                    </Link>
                    <Link to="/services" className="inline-flex items-center justify-center px-8 py-4 bg-white text-slate-700 rounded-xl font-bold hover:bg-slate-50 transition-colors border border-slate-200 italic">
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
