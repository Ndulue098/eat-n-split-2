import React, { useEffect } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import Navigation from '../components/Navigation';
import Hero from '../components/Hero';
import Features from '../components/Features';
import HowItWorks from '../components/HowItWorks';
import CTA from '../components/CTA';

gsap.registerPlugin(ScrollTrigger);

export default function Landing() {
  useEffect(() => {
    ScrollTrigger.refresh();
  }, []);

  return (
    <div className="bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white overflow-hidden">
      <Navigation />
      <Hero />
      <Features />
      <HowItWorks />
      <CTA />
      
      {/* Footer */}
      <footer className="border-t border-slate-800 py-8 px-4 text-center text-slate-400">
        <p>© 2025 Eat & Split. Splitting meals, building friendships.</p>
      </footer>
    </div>
  );
}
</dappitArtifact>

<dappitArtifact id="landing-components" title="Landing Page Components">
<dappitAction type="file" filePath="src/components/Navigation.jsx" contentType="jsx">
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Navigation() {
  const navRef = useRef(null);

  useEffect(() => {
    gsap.from(navRef.current, {
      duration: 0.8,
      y: -100,
      opacity: 0,
      ease: 'power3.out',
    });
  }, []);

  return (
    <nav
      ref={navRef}
      className="fixed top-0 w-full z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800/50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-cyan-400 rounded-lg flex items-center justify-center font-bold text-slate-950">
            E&S
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
            Eat & Split
          </span>
        </div>
        <div className="hidden md:flex gap-8">
          <a href="#features" className="hover:text-emerald-400 transition-colors">Features</a>
          <a href="#how" className="hover:text-emerald-400 transition-colors">How It Works</a>
          <a href="#cta" className="hover:text-emerald-400 transition-colors">Get Started</a>
        </div>
        <button className="px-6 py-2 bg-gradient-to-r from-emerald-400 to-cyan-400 text-slate-950 rounded-lg font-semibold hover:shadow-lg hover:shadow-emerald-400/50 transition-all">
          Launch App
        </button>
      </div>
    </nav>
  );
}
