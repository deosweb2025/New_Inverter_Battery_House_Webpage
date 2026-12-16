import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import businessCardImg from '../../assets/business-card.jpg';
import { siteData } from '../../data/siteData';

export const IntroSplash: React.FC = () => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
    }, 1100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] bg-[#0A1628] flex items-center justify-center p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="relative max-w-md w-full rounded-2xl overflow-hidden shadow-2xl shadow-black/60 border border-amber-400/40 bg-white p-2"
          >
            <img
              src={businessCardImg}
              alt={`${siteData.businessName} Business Card`}
              className="w-full h-auto rounded-xl object-contain -rotate-90 scale-95"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
