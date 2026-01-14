import React from 'react';
import { Award, ShieldCheck } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section id="home" className="relative bg-slate-900 pt-20 pb-24 lg:pt-32 lg:pb-40 overflow-hidden min-h-[600px] flex items-center">
      
      {/* Background Video Layer */}
      <div className="absolute inset-0 z-0">
        {/* 
           NOTE: Google Drive 'preview' links do NOT support background autoplay. 
           We have replaced it with a direct MP4 link to a stock dental video to ensure visibility.
           To use your own video, you must provide a direct URL to a raw .mp4 file.
        */}
        <video 
          autoPlay 
          muted 
          loop 
          playsInline
          poster="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=2000"
          className="absolute inset-0 w-full h-full object-cover"
        >
          {/* Using a high-quality royalty-free dental stock video for demonstration */}
          <source src="https://videos.pexels.com/video-files/3844621/3844621-uhd_3840_2160_25fps.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        
        {/* Dark Overlay for Text Readability */}
        <div className="absolute inset-0 bg-slate-900/70"></div>
        
        {/* Gradient for extra depth */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-slate-900/20"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="flex flex-wrap gap-4 mb-6">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-brand-500/90 text-white border border-brand-400/30 backdrop-blur-md shadow-sm">
              <ShieldCheck size={14} className="mr-1.5" />
              NABH Accredited
            </span>
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/90 text-white border border-blue-400/30 backdrop-blur-md shadow-sm">
              <Award size={14} className="mr-1.5" />
              ISO 9001:2008 Certified
            </span>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight drop-shadow-xl">
            Dental Solutions to help you <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-300 to-blue-200">WIN back your SMILE</span>
          </h1>
          
          <p className="text-lg text-slate-100 mb-8 leading-relaxed max-w-xl drop-shadow-md font-medium text-opacity-90">
            Established in 2003. We provide world-class multi-specialty dental care combining advanced technology with compassionate service in Gurgaon.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#contact"
              className="inline-flex justify-center items-center px-8 py-3.5 border border-transparent text-base font-bold rounded-lg text-white bg-brand-600 hover:bg-brand-700 transition-all shadow-lg hover:shadow-brand-500/30 transform hover:-translate-y-0.5"
            >
              Schedule Consultation
            </a>
            <a
              href="#services"
              className="inline-flex justify-center items-center px-8 py-3.5 border border-white/30 bg-white/10 backdrop-blur-sm text-base font-semibold rounded-lg text-white hover:bg-white/20 transition-all"
            >
              Explore Treatments
            </a>
          </div>
        </div>
      </div>

      {/* Attribution */}
      <div className="absolute bottom-4 right-4 z-10 hidden sm:block">
        <span className="text-[10px] text-white/40 uppercase tracking-widest">
          Smile 'n' Shine
        </span>
      </div>
    </section>
  );
};