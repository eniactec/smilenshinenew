
import React from 'react';
import { Navbar } from './Navbar';
import { Hero } from './Hero';
import { About } from './About';
import { Team } from './Team';
import { Services } from './Services';
import { Awards } from './Awards';
import { Trust } from './Trust';
import { Testimonials } from './Testimonials';
import { FAQ } from './FAQ';
import { Contact } from './Contact';
import { Footer } from './Footer';

export const LandingPage: React.FC = () => {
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
