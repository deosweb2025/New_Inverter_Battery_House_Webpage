import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CheckCircle2 } from 'lucide-react';
import { siteData } from '../../data/siteData';
import aboutShowroomImg from '../../assets/about-showroom.jpg';
import { InteractiveDotsBg } from '../common/InteractiveDotsBg';

gsap.registerPlugin(ScrollTrigger);

export const About: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-reveal', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
        },
        y: 28,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 sm:py-32 overflow-hidden bg-[#F8FAFC]"
    >
      {/* Interactive Cursor-Repulsion Dots Background */}
      <InteractiveDotsBg />
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{
            x: [0, 60, -30, 0],
            y: [0, -40, 30, 0],
            scale: [1, 1.2, 0.95, 1],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-32 -left-32 w-[30rem] h-[30rem] rounded-full bg-sky-400/15 blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, -55, 35, 0],
            y: [0, 45, -30, 0],
            scale: [1, 0.9, 1.18, 1],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -bottom-32 -right-32 w-[32rem] h-[32rem] rounded-full bg-amber-400/15 blur-3xl"
        />
        <motion.div
          animate={{
            opacity: [0.25, 0.55, 0.25],
            scale: [0.95, 1.08, 0.95],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[38rem] h-[20rem] rounded-full bg-sky-300/10 blur-3xl"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-6">
            <span className="about-reveal inline-block text-xs font-bold tracking-[0.2em] uppercase text-sky-600">
              {siteData.about.eyebrow}
            </span>
            <h2 className="about-reveal font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight">
              {siteData.about.title}
            </h2>
            <p className="about-reveal text-slate-600 text-base sm:text-lg leading-relaxed">
              {siteData.about.description}
            </p>

            <ul className="about-reveal space-y-3.5 pt-2">
              {siteData.about.highlights.map((item) => (
                <li key={item} className="flex items-start gap-3 text-slate-800">
                  <CheckCircle2 className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
                  <span className="text-sm sm:text-base font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: Custom Showroom Image */}
          <div className="lg:col-span-5 about-reveal">
            <div className="animated-border-card">
              <div className="animated-border-card-inner p-3 bg-white">
                <img
                  src={aboutShowroomImg}
                  alt={`${siteData.businessName} — Inverter, Battery & Solar Showroom`}
                  className="w-full h-auto rounded-xl object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
