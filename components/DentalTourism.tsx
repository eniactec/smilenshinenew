import React, { useEffect } from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { Plane, Globe, DollarSign, Clock, MapPin, Briefcase, Hotel, Car, Phone, Mail, CheckCircle2, UserCheck } from 'lucide-react';

export const DentalTourism: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-slate-900 pt-32 pb-24 px-4 sm:px-6 lg:px-8 text-center relative overflow-hidden">
             <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-sky-500 rounded-full opacity-20 blur-3xl"></div>
             <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 bg-brand-400 rounded-full opacity-20 blur-3xl"></div>
             
             <div className="relative z-10 max-w-4xl mx-auto">
                 <span className="inline-flex items-center gap-2 py-1 px-3 rounded-full bg-white/10 border border-white/20 text-sky-200 text-sm font-semibold mb-6">
                    <Plane size={16} /> Medical Travel India
                 </span>
                 <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-8 tracking-tight leading-tight">
                     World-Class Dental Care <br/>
                     <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 to-white">At A Fraction of The Cost</span>
                 </h1>
                 <p className="text-slate-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-10">
                     Combine your vacation with affordable, high-quality dental treatment in New Delhi. Just 10km from the International Airport.
                 </p>
                 <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <a href="#contact-liaison" className="inline-flex items-center justify-center px-8 py-3.5 bg-sky-600 text-white rounded-xl font-bold hover:bg-sky-700 transition-colors shadow-lg hover:shadow-sky-500/30">
                        Contact Patient Services
                    </a>
                 </div>
             </div>
        </section>

        {/* Locations & Intro */}
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 className="text-3xl font-bold text-slate-900 mb-6">Foremost in Affordable Dental Care</h2>
                        <div className="space-y-4 text-slate-600 text-lg leading-relaxed">
                            <p>
                                We at Smile 'n' Shine dental care centre are foremost in facilitating all kinds of affordable dental treatments in India from highly qualified and experienced dental specialists under the most hygienic clinical conditions (infection control).
                            </p>
                            <p>
                                Located in the capital city region, we are only <strong>10 kms from the International Airport</strong>. We operate out of two prime locations for your convenience:
                            </p>
                            
                            <div className="mt-6 space-y-3">
                                <div className="flex items-start gap-3 p-4 bg-slate-50 rounded-lg border border-slate-100">
                                    <MapPin className="text-brand-600 shrink-0 mt-1" size={20} />
                                    <div>
                                        <h5 className="font-bold text-slate-900">Main Centre</h5>
                                        <p className="text-sm text-slate-600">44 Madhya Marg, DLF Phase-II, Gurgaon, Haryana-122002</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3 p-4 bg-slate-50 rounded-lg border border-slate-100">
                                    <MapPin className="text-brand-600 shrink-0 mt-1" size={20} />
                                    <div>
                                        <h5 className="font-bold text-slate-900">Aravali Clinic</h5>
                                        <p className="text-sm text-slate-600">4408, DLF City-4, Gurgaon</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="relative">
                        <div className="absolute inset-0 bg-sky-100 rounded-2xl transform rotate-3 opacity-50"></div>
                        <img 
                            src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=1000" 
                            alt="Travel and Dental" 
                            className="relative rounded-2xl shadow-xl w-full h-auto object-cover"
                        />
                    </div>
                </div>
            </div>
        </section>

        {/* Cost Comparison */}
        <section className="py-20 bg-slate-50 border-y border-slate-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-sky-600 font-bold uppercase tracking-wide text-sm mb-2">Unbeatable Value</h2>
                    <h3 className="text-3xl font-bold text-slate-900">Treatment Costs</h3>
                    <p className="mt-4 text-slate-600">
                        Dentists can charge significantly higher prices in the West. Experience the same quality for a fraction of the price here.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="bg-white p-8 rounded-2xl shadow-md border-l-8 border-red-500">
                        <div className="flex justify-between items-center mb-4">
                            <h4 className="text-xl font-bold text-slate-900">USA & Europe</h4>
                            <Globe className="text-slate-300" size={24} />
                        </div>
                        <div className="space-y-4">
                            <div className="flex justify-between border-b border-slate-100 pb-2">
                                <span className="text-slate-600">Dental Filling</span>
                                <span className="font-bold text-red-600">$300 - $400</span>
                            </div>
                            <div className="flex justify-between border-b border-slate-100 pb-2">
                                <span className="text-slate-600">Root Canal Treatment</span>
                                <span className="font-bold text-red-600">$3,000+</span>
                            </div>
                            <div className="flex justify-between pb-2">
                                <span className="text-slate-600">Consultation</span>
                                <span className="font-bold text-red-600">$50 - $100</span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-8 rounded-2xl shadow-xl border-l-8 border-emerald-500 transform md:-translate-y-2">
                        <div className="flex justify-between items-center mb-4">
                            <h4 className="text-xl font-bold text-slate-900">Smile 'n' Shine (India)</h4>
                            <div className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-bold">You Save ~90%</div>
                        </div>
                        <div className="space-y-4">
                            <div className="flex justify-between border-b border-slate-100 pb-2">
                                <span className="text-slate-600">Dental Filling</span>
                                <span className="font-bold text-emerald-600">$20 - $40</span>
                            </div>
                            <div className="flex justify-between border-b border-slate-100 pb-2">
                                <span className="text-slate-600">Root Canal Treatment</span>
                                <span className="font-bold text-emerald-600">$100 - $200</span>
                            </div>
                            <div className="flex justify-between pb-2">
                                <span className="text-slate-600">Initial Consultation</span>
                                <span className="font-bold text-emerald-600">FREE</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/* Time Scale Guide */}
        <section className="py-20 bg-white">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">Treatment Time Scale</h2>
                
                <div className="space-y-4">
                    {[
                        { title: "Teeth Whitening", time: "< 1 Hour", details: "Done by power bleach machine in a single sitting." },
                        { title: "Dental Fillings", time: "20-35 Minutes", details: "Done on the spot as an outpatient procedure." },
                        { title: "Root Canal", time: "2 Visits", details: "Two visits of approx 30 minutes each." },
                        { title: "Crowns & Bridges", time: "3-5 Days", details: "Requires 2 visits with a gap of 3 days for lab work." },
                        { title: "Veneers (Ceramic/Porcelain)", time: "7 Days", details: "Minimum stay. 1st visit (1 hr) and 2nd visit (30 mins)." },
                        { title: "Implants", time: "2 Trips", details: "Trip 1: 5 days. Trip 2 (after 3-4 months): 1 week." },
                    ].map((item, idx) => (
                        <div key={idx} className="flex flex-col md:flex-row md:items-center gap-4 p-6 bg-slate-50 rounded-xl border border-slate-100 hover:border-sky-200 transition-colors">
                            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-sky-600 shadow-sm shrink-0 font-bold">
                                {idx + 1}
                            </div>
                            <div className="flex-grow">
                                <h4 className="font-bold text-slate-900 text-lg">{item.title}</h4>
                                <p className="text-slate-600 text-sm">{item.details}</p>
                            </div>
                            <div className="shrink-0 flex items-center gap-2 px-4 py-2 bg-white rounded-lg border border-slate-200 text-slate-700 font-semibold min-w-[140px] justify-center">
                                <Clock size={16} className="text-sky-500" /> {item.time}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        {/* Concierge & Logistics */}
        <section className="py-20 bg-slate-900 text-white">
             <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-3xl font-bold mb-6">Concierge Services</h2>
                        <p className="text-slate-300 leading-relaxed mb-8">
                            We don't just treat your teeth; we help manage your trip. Our bouquet of services includes budget hotel booking and travel arrangements.
                        </p>
                        
                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-sky-400 shrink-0">
                                    <Hotel size={24} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-lg text-white mb-1">Hotel Booking</h4>
                                    <p className="text-slate-400 text-sm">We can arrange stays at budget hotels just 500 meters from the clinic, starting from $50/night.</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-sky-400 shrink-0">
                                    <Car size={24} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-lg text-white mb-1">Travel Arrangements</h4>
                                    <p className="text-slate-400 text-sm">Car rentals and travel arrangements within India for your sightseeing needs.</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-sky-400 shrink-0">
                                    <Briefcase size={24} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-lg text-white mb-1">Quality Assurance</h4>
                                    <p className="text-slate-400 text-sm">Strict adherence to international quality control for equipment, materials, and sterilization.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    {/* Contact Card */}
                    <div id="contact-liaison" className="bg-white text-slate-900 p-8 rounded-3xl shadow-2xl">
                        <div className="text-center mb-8">
                            <div className="w-20 h-20 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-4 text-brand-600 font-bold text-2xl">
                                <UserCheck size={40} />
                            </div>
                            <h3 className="text-2xl font-bold">International Patients<br/>Can Contact</h3>
                            <p className="text-slate-500 mt-2">For hotel reservations, car rentals & all travel related queries.</p>
                        </div>

                        <div className="space-y-4">
                            <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl border border-slate-100">
                                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-brand-600 shadow-sm">
                                    <Phone size={20} />
                                </div>
                                <div>
                                    <p className="text-xs text-slate-500 uppercase font-bold">Call Shruti</p>
                                    <p className="text-lg font-bold text-slate-900">+91-9871233881</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl border border-slate-100">
                                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-brand-600 shadow-sm">
                                    <Mail size={20} />
                                </div>
                                <div>
                                    <p className="text-xs text-slate-500 uppercase font-bold">Email Us</p>
                                    <p className="text-lg font-bold text-slate-900">shruti@mysmilenshine.com</p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-8 text-center bg-sky-50 p-4 rounded-lg border border-sky-100">
                            <p className="text-sm text-sky-800 font-medium italic">
                                "Quality is First & Foremost"
                            </p>
                        </div>
                    </div>
                </div>
             </div>
        </section>

      </main>
      <Footer />
    </div>
  );
};