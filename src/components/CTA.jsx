import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function CTA() {
  const ctaRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    gsap.from(contentRef.current, {
      scrollTrigger: {
        trigger: ctaRef.current,
        start: 'top 80%',
      },
      y: 50,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
    });

    // Animated background gradient
    gsap.to(ctaRef.current, {
      backgroundPosition: '200% center',
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    });
  }, []);

  return (
    <section
      id="cta"
      className="py-20 px-4 sm:px-6 lg:px-8"
    >
      <div
        ref={ctaRef}
        className="max-w-4xl mx-auto bg-gradient-to-r from-emerald-400/20 via-cyan-400/20 to-blue-400/20 border border-emerald-400/30 rounded-3xl p-12 md:p-16 text-center backdrop-blur-sm"
      >
        <div ref={contentRef}>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Split Smarter?
          </h2>
          <p className="text-xl text-slate-300 mb-8">
            Join thousands of friends who've ditched the spreadsheets and embraced the future of expense splitting.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-gradient-to-r from-emerald-400 to-cyan-400 text-slate-950 rounded-lg font-bold text-lg hover:shadow-2xl hover:shadow-emerald-400/50 transition-all hover:scale-105">
              Start Free Today
            </button>
            <button className="px-8 py-4 border-2 border-emerald-400 text-emerald-400 rounded-lg font-bold text-lg hover:bg-emerald-400/10 transition-all">
              Schedule Demo
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
