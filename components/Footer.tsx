import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-1">
            <h5 className="text-white font-bold text-lg mb-4">Smile 'n' Shine</h5>
            <p className="text-sm leading-relaxed mb-4">
              Restoring smiles since 2003 with advanced technology and compassionate care.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-slate-400 hover:text-white transition-colors"><Facebook size={20} /></a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors"><Twitter size={20} /></a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors"><Instagram size={20} /></a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors"><Linkedin size={20} /></a>
            </div>
          </div>

          <div>
            <h5 className="text-white font-bold text-lg mb-4">Treatments</h5>
            <ul className="space-y-2 text-sm">
              <li><a href="/#services" className="hover:text-brand-400 transition-colors">Dental Implants</a></li>
              <li><a href="/#services" className="hover:text-brand-400 transition-colors">Root Canal Therapy</a></li>
              <li><a href="/#services" className="hover:text-brand-400 transition-colors">Orthodontics</a></li>
              <li><a href="/#services" className="hover:text-brand-400 transition-colors">Cosmetic Dentistry</a></li>
              <li><a href="/#services" className="hover:text-brand-400 transition-colors">Child Dentistry</a></li>
            </ul>
          </div>

          <div>
            <h5 className="text-white font-bold text-lg mb-4">Quick Links</h5>
            <ul className="space-y-2 text-sm">
              <li><a href="/#about" className="hover:text-brand-400 transition-colors">About Us</a></li>
              <li><a href="/#services" className="hover:text-brand-400 transition-colors">Technology</a></li>
              <li><a href="/#contact" className="hover:text-brand-400 transition-colors">Contact</a></li>
              <li><Link to="/dashboard" className="hover:text-brand-400 transition-colors flex items-center gap-1"><Lock size={12} /> Admin Login</Link></li>
            </ul>
          </div>

          <div>
            <h5 className="text-white font-bold text-lg mb-4">Accreditation</h5>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                    <span className="text-xs font-bold text-slate-900">NABH</span>
                </div>
                <span className="text-sm">Accredited Dental Clinic</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                    <span className="text-xs font-bold text-slate-900">ISO</span>
                </div>
                <span className="text-sm">9001:2008 Certified</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm">© {new Date().getFullYear()} Smile 'n' Shine Dental Care Centre. All rights reserved.</p>
          <p className="text-xs text-slate-500">Maintained by Eniac Technology</p>
        </div>
      </div>
    </footer>
  );
};