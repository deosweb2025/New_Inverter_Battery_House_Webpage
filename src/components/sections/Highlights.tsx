import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Wrench, Clock, Award } from 'lucide-react';
import { InteractiveDotsBg } from '../common/InteractiveDotsBg';

const HIGHLIGHTS = [
  {
    icon: ShieldCheck,
    title: 'Genuine Products',
    description: 'Authentic inverters, batteries, solar & home appliances with warranty support.',
  },
  {
    icon: Wrench,
    title: 'Complete Sale & Service',
    description: 'Expert installation, battery health checkups, and prompt maintenance.',
  },
  {
    icon: Clock,
    title: 'Fast Local Support',
    description: 'Quick assistance across Michel Nagar, Kolkata & North 24 Parganas.',
  },
  {
    icon: Award,
    title: 'Right-Sized Solutions',
    description: 'Honest guidance to match your exact home, shop, or vehicle power needs.',
  },
];

export const Highlights: React.FC = () => {
  return (
    <section className="relative z-20 -mt-10 pt-10 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#F8FAFC]">
      <InteractiveDotsBg />
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {HIGHLIGHTS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="animated-border-card"
              >
                <div className="animated-border-card-inner p-6 flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-sky-50 border border-sky-200/80 flex items-center justify-center text-sky-600 shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-base text-slate-900 mb-1">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
