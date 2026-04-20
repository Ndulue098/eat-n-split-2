import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    icon: '💰',
    title: 'Smart Splitting',
    description: 'Automatically calculate who owes what with our intelligent algorithm.',
    image: 'https://images.pexels.com/photos/3962287/pexels-photo-3962287.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    icon: '📊',
    title: 'Real-time Tracking',
    description: 'Keep track of all expenses in real-time with detailed breakdowns.',
    image: 'https://images.pexels.com/photos/3962288/pexels-photo-3962288.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    icon: '🔔',
    title: 'Smart Notifications',
    description: 'Get notified when payments are due or when friends settle up.',
    image: 'https://images.pexels.com/photos/3962289/pexels-photo-3962289.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
];

export default function Features() {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    cardsRef.current.forEach((card, index) => {
      gsap.from(card, {
        scrollTrigger: {
          trigger: card,
          start: 'top 80%',
          end: 'top 20%',
          scrub: 1,
        },
        y: 100,
        opacity: 0,
        duration: 1,
      });

      gsap.to(card, {
        scrollTrigger: {
          trigger: card,
          start: 'top 80%',
        },
        y: 0,
        opacity: 1,
        duration: 1,
      });
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      id="features"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-900 to-slate-950"
    >
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          Powerful Features
        </h2>
        <p className="text-center text-slate-400 mb-16 text-lg">
          Everything you need to manage shared expenses effortlessly
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              ref={(el) => (cardsRef.current[index] = el)}
              className="group bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-slate-700/50 rounded-2xl p-8 hover:border-emerald-400/50 transition-all duration-300 hover:shadow-xl hover:shadow-emerald-400/10"
            >
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
              <p className="text-slate-400 mb-6">{feature.description}</p>
              <img
                src={feature.image}
                alt={feature.title}
                className="rounded-lg w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
