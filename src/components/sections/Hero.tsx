import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ArrowRight, Phone, ShieldCheck } from 'lucide-react';
import { siteData } from '../../data/siteData';

import heroImg1 from '../../assets/images/hero-1.jpg';
import heroImg2 from '../../assets/images/hero-2.jpg';
import heroImg3 from '../../assets/images/hero-3.jpg';

const HERO_IMAGES = [
  {
    src: heroImg1,
    alt: 'New Inverter Battery House — Sine-Wave Inverter & Tubular Battery Setup',
  },
  {
    src: heroImg2,
    alt: 'New Inverter Battery House — Car & Bike Automotive Batteries',
  },
  {
    src: heroImg3,
    alt: 'New Inverter Battery House — Solar Rooftop & Clean Energy Solutions',
  },
];

export const Hero: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const contentRef = useRef<HTMLDivElement>(null);

  // Cycle 3 hero images every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // GSAP premium masked word-by-word & staggered entrance animation
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      tl.from('.hero-badge', {
        y: 20,
        opacity: 0,
        duration: 0.65,
      })
        .from(
          '.hero-word',
          {
            yPercent: 115,
            opacity: 0,
            rotateX: -35,
            duration: 0.85,
            stagger: 0.06,
            clearProps: 'transform',
          },
          '-=0.35'
        )
        .from(
          '.hero-stagger',
          {
            y: 24,
            opacity: 0,
            duration: 0.75,
            stagger: 0.12,
            clearProps: 'transform',
          },
          '-=0.45'
        );
    }, contentRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 bg-[#0A1628]"
    >
      {/* 3-Image Auto-Cycling Background (every 3 seconds) */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="sync">
          <motion.img
            key={currentIndex}
            src={HERO_IMAGES[currentIndex].src}
            alt={HERO_IMAGES[currentIndex].alt}
            initial={{ opacity: 0, scale: 1.07 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.1, ease: 'easeInOut' }}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </AnimatePresence>

        {/* Balanced Midnight Navy Vignette — Keeps Hero Images Clear & Text Readable */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A1628]/85 via-[#0A1628]/52 to-[#0A1628]/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628]/80 via-transparent to-[#0A1628]/35" />
        <div className="absolute -bottom-24 -left-24 w-[32rem] h-[32rem] rounded-full bg-sky-500/12 blur-3xl pointer-events-none" />
        <div className="absolute top-1/4 right-1/4 w-80 h-80 rounded-full bg-amber-400/8 blur-3xl pointer-events-none" />
      </div>

      {/* Content (Same Clean Editorial Layout, No Indicator Dots) */}
      <div
        ref={contentRef}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 w-full"
      >
        <div className="max-w-3xl">
          <div className="hero-badge inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/8 border border-amber-400/35 text-amber-300 text-xs sm:text-sm font-semibold tracking-wide mb-7 backdrop-blur-md shadow-lg shadow-black/20">
            <ShieldCheck className="w-4 h-4 text-amber-400" />
            <span>{siteData.hero.badge}</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.12] mb-6 drop-shadow-sm">
            {[
              'Uninterrupted',
              'Power',
              '&',
              'Modern',
              'Home',
              'Essentials',
            ].map((word) => (
              <span key={word} className="inline-block overflow-hidden mr-[0.28em] align-bottom">
                <span className="hero-word inline-block animated-power-text">
                  {word}
                </span>
              </span>
            ))}
          </h1>

          <p className="hero-stagger text-base sm:text-lg text-slate-200/95 leading-relaxed mb-10 max-w-2xl">
            {siteData.hero.subheadline}
          </p>

          <div className="hero-stagger flex flex-wrap items-center gap-4">
            <a
              href="#services"
              className="group inline-flex items-center gap-2.5 px-8 py-4 rounded-full animated-gradient-btn font-bold text-sm sm:text-base shadow-xl shadow-amber-500/25 transition-all duration-300 hover:-translate-y-0.5"
            >
              <span>{siteData.hero.ctaPrimary}</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>

            <a
              href={siteData.phoneHref}
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-white/10 hover:bg-white/18 border border-white/25 text-white font-semibold text-sm sm:text-base backdrop-blur-md shadow-lg shadow-black/20 transition-all duration-300 hover:-translate-y-0.5"
            >
              <Phone className="w-4 h-4 text-amber-400" />
              <span>{siteData.hero.ctaSecondary}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
