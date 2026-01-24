
import React, { useEffect, useState } from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { DOCTOR } from '../constants';
import { Awards } from './Awards';
import { Trust } from './Trust';
import { Testimonials } from './Testimonials';
import { ShieldCheck, Award, Clock, MapPin, CheckCircle2, Stethoscope, Users, Building, Microscope, Scan, Loader2 } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { DB_Dentist } from '../types';

export const AboutUs: React.FC = () => {
  const [team, setTeam] = useState<DB_Dentist[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    const fetchTeam = async () => {
        try {
            const { data } = await supabase
                .from('dentists')
                .select('*')
                .eq('is_visible', true)
                .order('created_at', { ascending: true });
            
            if (data) setTeam(data);
        } catch (e) {
            console.error('Err', e);
        } finally {
            setLoading(false);
        }
    };
    fetchTeam();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-slate-900 pt-32 pb-20 px-4 sm:px-6 lg:px-8 text-center relative overflow-hidden">
             <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-brand-600 rounded-full opacity-20 blur-3xl"></div>
             <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 bg-blue-600 rounded-full opacity-20 blur-3xl"></div>
             
             <div className="relative z-10 max-w-4xl mx-auto">
                 <span className="inline-block py-1 px-3 rounded-full bg-white/10 border border-white/20 text-brand-200 text-sm font-semibold mb-6">
                    Since 2003
                 </span>
                 <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight leading-tight">
                     A Legacy of <br/>
                     <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-300 to-white">Creating Beautiful Smiles</span>
                 </h1>
                 <p className="text-slate-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
                     Smile 'n' Shine Dental Care Centre is an NABH accredited, multi-specialty clinic in Gurgaon dedicated to providing world-class dental care with compassion and precision.
                 </p>
             </div>
        </section>

        {/* Mission & Vision / Stats */}
        <section className="py-12 -mt-10 relative z-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100 flex flex-col items-center text-center">
                        <div className="w-12 h-12 bg-brand-50 rounded-full flex items-center justify-center text-brand-600 mb-4">
                            <Clock size={24} />
                        </div>
                        <h3 className="text-3xl font-bold text-slate-900 mb-1">20+</h3>
                        <p className="text-slate-600 font-medium">Years of Experience</p>
                    </div>
                    <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100 flex flex-col items-center text-center">
                        <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 mb-4">
                            <Users size={24} />
                        </div>
                        <h3 className="text-3xl font-bold text-slate-900 mb-1">50,000+</h3>
                        <p className="text-slate-600 font-medium">Happy Patients</p>
                    </div>
                    <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100 flex flex-col items-center text-center">
                        <div className="w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-600 mb-4">
                            <ShieldCheck size={24} />
                        </div>
                        <h3 className="text-3xl font-bold text-slate-900 mb-1">NABH</h3>
                        <p className="text-slate-600 font-medium">Accredited Quality</p>
                    </div>
                </div>
            </div>
        </section>

        {/* The Founder Story */}
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row gap-16 items-start">
                    <div className="lg:w-1/3 relative">
                        <div className="absolute inset-0 bg-brand-100 rounded-2xl transform rotate-3"></div>
                        <img 
                            src={DOCTOR.image} 
                            alt={DOCTOR.name} 
                            className="relative rounded-2xl shadow-lg w-full object-cover aspect-[3/4]"
                        />
                        <div className="mt-6 text-center">
                            <h3 className="text-xl font-bold text-slate-900">{DOCTOR.name}</h3>
                            <p className="text-brand-600 font-medium mb-2">{DOCTOR.role}</p>
                            <div className="flex flex-wrap justify-center gap-2">
                                {DOCTOR.credentials.map((cred, i) => (
                                    <span key={i} className="px-2 py-1 bg-slate-100 text-xs font-semibold text-slate-600 rounded">{cred}</span>
                                ))}
                            </div>
                        </div>
                    </div>
                    <div className="lg:w-2/3">
                        <h2 className="text-brand-600 font-bold uppercase tracking-wide text-sm mb-2">Meet The Founder</h2>
                        <h3 className="text-3xl font-bold text-slate-900 mb-6">A Vision for Excellence</h3>
                        <div className="space-y-6 text-slate-600 text-lg leading-relaxed">
                            <p>
                                Dr. Rajat Sethi established Smile 'n' Shine in 2003 with a singular vision: to bring international standards of dental care to Gurgaon. With over two decades of clinical experience, he has treated thousands of patients, specializing in Oral Implantology and Aesthetic Dentistry.
                            </p>
                            <p>
                                He is a Fellow of the prestigious <strong>Academy of General Education (FAGE)</strong> and holds a Post Graduate Certificate in Implantology. Under his leadership, the clinic has consistently been recognized for its service quality, winning the "Best Dental Clinic in Gurgaon" award multiple times (2013, 2014, 2017).
                            </p>
                            <p>
                                Dr. Sethi believes in a patient-first approach, ensuring that every treatment plan is tailored to individual needs, focusing on long-term oral health rather than temporary fixes.
                            </p>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                                <div className="p-4 bg-slate-50 rounded-lg border-l-4 border-brand-500">
                                    <h5 className="font-bold text-slate-900">Patient Centric</h5>
                                    <p className="text-sm text-slate-500">Treatments designed around comfort and longevity.</p>
                                </div>
                                <div className="p-4 bg-slate-50 rounded-lg border-l-4 border-brand-500">
                                    <h5 className="font-bold text-slate-900">Technology Driven</h5>
                                    <p className="text-sm text-slate-500">Adopting the latest advancements in dental science.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/* Technology Infrastructure */}
        <section className="py-20 bg-slate-50 border-y border-slate-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-brand-600 font-bold uppercase tracking-wide text-sm mb-2">Our Facility</h2>
                    <h3 className="text-3xl font-bold text-slate-900">State-of-the-Art Infrastructure</h3>
                    <p className="text-slate-600 mt-4">
                        We invest in the best technology to ensure precise diagnosis, painless treatments, and absolute safety for our patients.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:-translate-y-1 transition-transform">
                        <div className="w-12 h-12 bg-indigo-50 rounded-lg flex items-center justify-center text-indigo-600 mb-4">
                            <Scan size={24} />
                        </div>
                        <h4 className="font-bold text-slate-900 mb-2">Digital OPG</h4>
                        <p className="text-sm text-slate-600">Full mouth panoramic X-rays for comprehensive diagnosis of jaw and teeth issues.</p>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:-translate-y-1 transition-transform">
                        <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600 mb-4">
                            <ShieldCheck size={24} />
                        </div>
                        <h4 className="font-bold text-slate-900 mb-2">Class B Autoclave</h4>
                        <p className="text-sm text-slate-600">Highest standard of sterilization ensuring 100% infection-free instruments.</p>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:-translate-y-1 transition-transform">
                        <div className="w-12 h-12 bg-purple-50 rounded-lg flex items-center justify-center text-purple-600 mb-4">
                            <Microscope size={24} />
                        </div>
                        <h4 className="font-bold text-slate-900 mb-2">3D Dental Scanner</h4>
                        <p className="text-sm text-slate-600">Digital impressions for crowns and aligners, eliminating messy traditional moulds.</p>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:-translate-y-1 transition-transform">
                        <div className="w-12 h-12 bg-brand-50 rounded-lg flex items-center justify-center text-brand-600 mb-4">
                            <Building size={24} />
                        </div>
                        <h4 className="font-bold text-slate-900 mb-2">Modern Operatories</h4>
                        <p className="text-sm text-slate-600">Ergonomic chairs and soothing ambience to make your visit comfortable.</p>
                    </div>
                </div>
            </div>
        </section>

        {/* The Full Team Grid */}
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-brand-600 font-bold uppercase tracking-wide text-sm mb-2">Our Specialists</h2>
                    <h3 className="text-3xl font-bold text-slate-900">Meet the Experts</h3>
                    <p className="text-slate-600 mt-4">
                        A multi-disciplinary team of specialists ensuring you get the best expert for your specific dental need.
                    </p>
                </div>

                {loading ? (
                    <div className="flex justify-center"><Loader2 className="animate-spin text-brand-600" /></div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                        {team.map((member, idx) => (
                            <div key={member.id || idx} className="bg-slate-50 rounded-xl overflow-hidden border border-slate-100 hover:shadow-lg transition-all group flex flex-col">
                                <div className="aspect-square overflow-hidden relative bg-slate-200">
                                    {member.image_url ? (
                                        <img 
                                            src={member.image_url} 
                                            alt={member.name} 
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-slate-400 font-bold bg-slate-200 text-3xl">
                                            {member.name.charAt(0)}
                                        </div>
                                    )}
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                                        <p className="text-white text-xs leading-relaxed line-clamp-4">{member.bio}</p>
                                    </div>
                                </div>
                                <div className="p-5 flex flex-col flex-grow">
                                    <h4 className="font-bold text-slate-900 mb-1">{member.name}</h4>
                                    <p className="text-brand-600 text-xs font-bold uppercase tracking-wide mb-3">{member.specialization}</p>
                                    <div className="flex flex-wrap gap-1 mt-auto">
                                        {member.credentials?.map((cred, i) => (
                                            <span key={i} className="text-[10px] px-2 py-0.5 bg-white border border-slate-200 rounded text-slate-500">{cred}</span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </section>

        {/* Existing Components Integrated */}
        <Awards />
        <Trust />
        <Testimonials />

      </main>
      <Footer />
    </div>
  );
};
