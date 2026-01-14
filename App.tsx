
import React from 'react';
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
import { AboutUs } from './components/AboutUs';
import { DentalTourism } from './components/DentalTourism';
import { ContactUs } from './components/ContactUs';
import { InfectionControl } from './components/InfectionControl';
import { Login, GuestLogin, Register } from './components/Auth';

const App: React.FC = () => {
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
