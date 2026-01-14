import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Team } from './components/Team';
import { Services } from './components/Services';
import { Awards } from './components/Awards';
import { Trust } from './components/Trust';
import { Testimonials } from './components/Testimonials';
import { FAQ } from './components/FAQ';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <About />
        <Awards />
        <Services />
        <Team />
        <Testimonials />
        <Trust />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;