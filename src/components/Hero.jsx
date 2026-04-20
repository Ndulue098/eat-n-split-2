import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Hero() {
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const ctaRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline();

    tl.from(titleRef.current, {
      duration: 1,
      y: 50,
      opacity: 0,
      ease: 'power3.out',
    })
      .from(
        subtitleRef.current,
        {
          duration: 1,
          y: 50,
          opacity: 0,
          ease: 'power3.out',
        },
        '-=0.7'
      )
      .from(
        ctaRef.current,
        {
          duration: 1,
          y: 50,
          opacity: 0,
          ease: 'power3.out',
        },
        '-=0.7'
      )
      .from(
        imageRef.current,
        {
          duration: 1.2,
          scale: 0.8,
          opacity: 0,
          ease: 'power3.out',
        },
        '-=0.8'
      );

    // Floating animation for image
    gsap.to(imageRef.current, {
      y: -20,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    });
  }, []);

  return (
    <section className="min-h-screen pt-32 pb-20 px-4 sm:px-6 lg:px-8 flex items-center">
      <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h1
            ref={titleRef}
            className="text-5xl md:text-6xl font-bold mb-6 leading-tight"
          >
            Split Bills,{' '}
            <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Not Friendships
            </span>
          </h1>
          <p
            ref={subtitleRef}
            className="text-xl text-slate-300 mb-8 leading-relaxed"
          >
            Eat & Split makes splitting expenses effortless. Track who owes what, settle debts instantly, and enjoy meals without the awkward money talk.
          </p>
          <div ref={ctaRef} className="flex gap-4">
            <button className="px-8 py-4 bg-gradient-to-r from-emerald-400 to-cyan-400 text-slate-950 rounded-lg font-bold text-lg hover:shadow-2xl hover:shadow-emerald-400/50 transition-all hover:scale-105">
              Get Started Free
            </button>
            <button className="px-8 py-4 border-2 border-slate-600 rounded-lg font-bold text-lg hover:border-emerald-400 hover:text-emerald-400 transition-all">
              Watch Demo
            </button>
          </div>
        </div>
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-400/20 to-cyan-400/20 rounded-2xl blur-3xl"></div>
          <img
            ref={imageRef}
            src="https://images.pexels.com/photos/3962286/pexels-photo-3962286.jpeg?auto=compress&cs=tinysrgb&w=600"
            alt="Friends sharing a meal"
            className="relative rounded-2xl shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
}
