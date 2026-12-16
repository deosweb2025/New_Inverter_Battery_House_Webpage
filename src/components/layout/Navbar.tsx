import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { siteData } from '../../data/siteData';
import { BrandLogo } from '../common/BrandLogo';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const sections = siteData.navLinks.map((link) => link.href.slice(1));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140) {
            setActiveSection(`#${sections[i]}`);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const targetId = href.slice(1);
    setTimeout(() => {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 150);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'pt-3 px-4 sm:px-6' : 'pt-0 px-0'
      }`}
    >
      <div
        className={`mx-auto transition-all duration-300 ${
          scrolled
            ? 'max-w-7xl rounded-2xl bg-[#0A1628]/90 backdrop-blur-2xl border border-white/12 shadow-2xl shadow-black/35 px-4 sm:px-6'
            : 'max-w-7xl bg-transparent px-4 sm:px-6 lg:px-8'
        }`}
      >
        <div className="flex items-center justify-between h-20">
          {/* Brand */}
          <a href="#home" className="flex items-center gap-3 group">
            <BrandLogo className="h-11 w-11 transition-transform duration-300 group-hover:scale-105 drop-shadow-md" />
            <div className="flex flex-col">
              <span className="font-display font-bold text-sm sm:text-base tracking-wide text-white leading-tight">
                {siteData.businessName}
              </span>
              <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-amber-400">
                {siteData.ownerName}
              </span>
            </div>
          </a>

          {/* Desktop Navigation (Exact 5 Links) */}
          <nav
            className="hidden md:flex items-center gap-1 p-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md"
            aria-label="Primary Navigation"
          >
            {siteData.navLinks.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`relative px-4 py-2 text-sm font-medium rounded-full transition-colors duration-200 ${
                    isActive
                      ? 'text-[#0A1628] font-semibold'
                      : 'text-slate-200 hover:text-white'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-amber-300 to-amber-400 shadow-md shadow-amber-500/25 -z-10"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Desktop Quick Call CTA */}
          <div className="hidden lg:flex items-center">
            <a
              href={siteData.phoneHref}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-sky-500/15 hover:bg-sky-500/25 border border-sky-400/35 text-sky-200 hover:text-white text-xs font-semibold tracking-wide transition-all duration-200"
            >
              <Phone className="w-3.5 h-3.5 text-amber-400" />
              <span>{siteData.phone}</span>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center p-2.5 rounded-xl bg-white/10 border border-white/15 text-slate-100 hover:text-amber-400 transition-colors"
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden mx-4 mt-2 rounded-2xl bg-[#0A1628]/98 backdrop-blur-2xl border border-white/12 shadow-2xl overflow-hidden"
          >
            <nav className="px-4 py-4 flex flex-col gap-1" aria-label="Mobile Navigation">
              {siteData.navLinks.map((link) => {
                const isActive = activeSection === link.href;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className={`px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-amber-400 text-[#0A1628] font-semibold'
                        : 'text-slate-200 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
