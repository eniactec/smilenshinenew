
import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Loader2, Send } from 'lucide-react';
import { sendEmail } from '../lib/brevo';
import { supabase } from '../lib/supabase';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    service: 'General Consultation',
    message: ''
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const fullName = `${formData.firstName} ${formData.lastName}`;
    const sourcePage = window.location.pathname || '/';

    try {
        // 1. Save to Database
        const { error: dbError } = await supabase.from('enquiries').insert([{
            name: fullName,
            phone: formData.phone,
            message: `Service Interest: ${formData.service}\n\n${formData.message}`,
            source_page: sourcePage,
            status: 'new',
            user_agent: navigator.userAgent
        }]);

        if (dbError) console.error('DB Insert Error:', dbError);

        // 2. Send Email Notification
        const subject = `New Website Inquiry: ${formData.service}`;
        const htmlContent = `
          <h3>New Contact Request</h3>
          <p><strong>Name:</strong> ${fullName}</p>
          <p><strong>Phone:</strong> ${formData.phone}</p>
          <p><strong>Service Interest:</strong> ${formData.service}</p>
          <p><strong>Source Page:</strong> ${sourcePage}</p>
          <p><strong>Message:</strong></p>
          <p>${formData.message || 'No message provided.'}</p>
        `;

        const emailSuccess = await sendEmail(
            [{ email: 'info@mysmilenshine.com', name: 'Smile n Shine Admin' }], 
            subject, 
            htmlContent
        );

        if (emailSuccess || !dbError) {
            alert('Thank you! Your message has been sent. We will contact you shortly.');
            setFormData({ firstName: '', lastName: '', phone: '', service: 'General Consultation', message: '' });
        } else {
            alert('Something went wrong. Please try calling us directly.');
        }

    } catch (error) {
        console.error('Submission error:', error);
        alert('Something went wrong. Please try calling us directly.');
    } finally {
        setLoading(false);
    }
  };

  return (
    <section id="contact" className="relative py-20 lg:py-32 scroll-mt-24 min-h-[800px] flex items-center">
      
      {/* Background Map */}
      <div className="absolute inset-0 z-0">
         <iframe 
            src="https://maps.google.com/maps?q=Smile%20'n'%20Shine%20Dental%20Care%20Centre%2C%2044%2C%20Madhya%20Marg%2C%20DLF%20City%20II%2C%20Gurgaon&t=&z=15&ie=UTF8&iwloc=&output=embed"
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen={true} 
            loading="lazy" 
            title="Smile 'n' Shine Location"
            className="w-full h-full grayscale-[10%]"
        ></iframe>
        <div className="absolute inset-0 bg-slate-900/10 pointer-events-none"></div>
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pointer-events-none">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">
          
          {/* Contact Info Card */}
          <div className="bg-white/95 backdrop-blur-md p-8 md:p-10 rounded-2xl shadow-2xl border border-white/50 pointer-events-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Visit Our Centre</h2>
            <p className="text-slate-600 mb-10">
              Experience the best in dental care. We accept all major Credit & Debit Cards.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-brand-100 rounded-full flex items-center justify-center text-brand-700 flex-shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-lg">Address</h4>
                  <p className="text-slate-600">
                    44, Madhya Marg, DLF City II<br/>
                    Gurgaon 122002, India
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-brand-100 rounded-full flex items-center justify-center text-brand-700 flex-shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-lg">Phone</h4>
                  <p className="text-slate-600">+91-124-4013186</p>
                  <p className="text-slate-600">+91-9818201234, 9871233881</p>
                  <p className="text-slate-600">+91-7065891234</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-brand-100 rounded-full flex items-center justify-center text-brand-700 flex-shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-lg">Email</h4>
                  <p className="text-slate-600">info@mysmilenshine.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-brand-100 rounded-full flex items-center justify-center text-brand-700 flex-shrink-0">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-lg">Opening Hours</h4>
                  <ul className="text-slate-600 space-y-1">
                    <li className="flex justify-between w-48"><span>Mon - Sat:</span> <span>10:00 AM - 7:00 PM</span></li>
                    <li className="flex justify-between w-48"><span>Sunday:</span> <span>11:30 AM - 3:00 PM</span></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Form Card */}
          <div className="bg-white/95 backdrop-blur-md p-8 md:p-10 rounded-2xl shadow-2xl border border-white/50 pointer-events-auto">
            <h3 className="text-2xl font-bold text-slate-900 mb-6">Book an Appointment</h3>
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">First Name</label>
                  <input 
                    type="text" 
                    name="firstName" 
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all bg-white/50" 
                    placeholder="John" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Last Name</label>
                  <input 
                    type="text" 
                    name="lastName" 
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all bg-white/50" 
                    placeholder="Doe" 
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Phone Number</label>
                <input 
                    type="tel" 
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all bg-white/50" 
                    placeholder="+91 98765 43210" 
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Service of Interest</label>
                <select 
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all bg-white/50"
                >
                  <option>General Consultation</option>
                  <option>Dental Implants</option>
                  <option>Root Canal</option>
                  <option>Braces / Orthodontics</option>
                  <option>Teeth Whitening</option>
                  <option>Kids Dentistry</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Message (Optional)</label>
                <textarea 
                    rows={4} 
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all bg-white/50" 
                    placeholder="Tell us about your concern..."
                ></textarea>
              </div>

              <button 
                type="submit" 
                disabled={loading}
                className="w-full bg-brand-600 text-white font-bold py-4 rounded-lg hover:bg-brand-700 transition-colors shadow-lg hover:shadow-brand-500/20 flex items-center justify-center gap-2"
              >
                {loading ? <Loader2 className="animate-spin" size={20} /> : <><Send size={18} /> Confirm Booking</>}
              </button>
              <p className="text-xs text-center text-slate-500 mt-4">
                By booking, you agree to our privacy policy.
              </p>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};
