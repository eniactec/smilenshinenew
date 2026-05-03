
import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { LandingPage } from './components/LandingPage';
import { Dashboard } from './components/Dashboard';
import { AllServices } from './components/AllServices';
import { DentalImplants } from './components/DentalImplants';
import { ChildDentistry } from './components/ChildDentistry';
import { TeethScaling } from './components/TeethScaling';
import { Orthodontics } from './components/Orthodontics';
import { SurgicalDentistry } from './components/SurgicalDentistry';
import { RootCanal } from './components/RootCanal';
import { CrownsBridges } from './components/CrownsBridges';
import { TeethWhitening } from './components/TeethWhitening';
import { DentalXRays } from './components/DentalXRays';
import { Dentures } from './components/Dentures';
import { GumSurgeries } from './components/GumSurgeries';
import { LaminatesVeneers } from './components/LaminatesVeneers';
import { PreventiveCare } from './components/PreventiveCare';
import { LaserDentistry } from './components/LaserDentistry';
import { AboutUs } from './components/AboutUs';
import { DentalTourism } from './components/DentalTourism';
import { ContactUs } from './components/ContactUs';
import { InfectionControl } from './components/InfectionControl';
import { Login, GuestLogin, Register } from './components/Auth';
import { supabase } from './lib/supabase';

const App: React.FC = () => {
  
  // Global Settings Fetch for Title/Favicon
  useEffect(() => {
    const fetchGlobalSettings = async () => {
      try {
        const { data } = await supabase.from('site_settings').select('*').eq('id', 1).single();
        if (data) {
          if (data.site_title) document.title = data.site_title;
          
          if (data.favicon_url) {
            let link = document.querySelector("link[rel~='icon']") as HTMLLinkElement;
            if (!link) {
              link = document.createElement('link');
              link.rel = 'icon';
              document.getElementsByTagName('head')[0].appendChild(link);
            }
            link.href = data.favicon_url;
          }
        }
      } catch (e) {
        console.error("Failed to load site settings", e);
      }
    };
    fetchGlobalSettings();
  }, []);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/dental-tourism" element={<DentalTourism />} />
        <Route path="/infection-control" element={<InfectionControl />} />
        <Route path="/contact-us" element={<ContactUs />} />
        
        {/* Auth Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/patient-access" element={<GuestLogin />} />
        
        {/* Central Dashboard for all roles */}
        <Route path="/dashboard" element={<Dashboard />} />
        
        {/* Service Detail Routes */}
        <Route path="/services" element={<AllServices />} />
        <Route path="/laser-dentistry" element={<LaserDentistry />} />
        <Route path="/dental-implants" element={<DentalImplants />} />
        <Route path="/child-dentistry" element={<ChildDentistry />} />
        <Route path="/teeth-scaling" element={<TeethScaling />} />
        <Route path="/orthodontics" element={<Orthodontics />} />
        <Route path="/oral-surgery" element={<SurgicalDentistry />} />
        <Route path="/root-canal" element={<RootCanal />} />
        <Route path="/crowns-bridges" element={<CrownsBridges />} />
        <Route path="/teeth-whitening" element={<TeethWhitening />} />
        <Route path="/digital-xrays" element={<DentalXRays />} />
        <Route path="/dentures" element={<Dentures />} />
        <Route path="/gum-surgeries" element={<GumSurgeries />} />
        <Route path="/laminates-veneers" element={<LaminatesVeneers />} />
        <Route path="/preventive-care" element={<PreventiveCare />} />
        
        {/* Redirects */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
};

export default App;
