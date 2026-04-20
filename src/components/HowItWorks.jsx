import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    number: '01',
    title: 'Create a Group',
    description: 'Start by creating a group with your friends or family members.',
  },
  {
    number: '02',
    title: 'Add Expenses',
    description: 'Log every expense and who paid for it. It\'s that simple.',
  },
  {
    number: '03',
    title: 'Track Balances',
    description: 'See exactly who owes whom at a glance with our clear breakdown.',
  },
  {
    number: '04',
    title: 'Settle Up',
    description: 'Pay back your friends directly or through the app. No more awkward conversations.',
  },
];

export default function HowItWorks() {
  const stepsRef = useRef([]);

  useEffect(() => {
    stepsRef.current.forEach((step, index) => {
      gsap.from(step, {
        scrollTrigger: {
          trigger: step,
          start: 'top 80%',
        },
        x: index % 2 === 0 ? -100 : 100,
        opacity: 0,
        duration: 0.8,
        delay: index * 0.2,
        ease: 'power3.out',
      });
    });
  }, []);

  return (
    <section
      id="how"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-950 to-slate-900"
    >
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          How It Works
        </h2>
        <p className="text-center text-slate-400 mb-16 text-lg">
          Four simple steps to stress-free expense splitting
        </p>

        <div className="grid md:grid-cols-2 gap-12">
          {steps.map((step, index) => (
            <div
              key={index}
              ref={(el) => (stepsRef.current[index] = el)}
              className="flex gap-6 items-start"
            >
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-400 text-slate-950 font-bold text-xl">
                  {step.number}
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold mb-2">{step.title}</h3>
                <p className="text-slate-400 text-lg">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
