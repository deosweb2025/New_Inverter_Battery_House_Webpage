import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Zap, BatteryCharging, Sun, Droplets } from 'lucide-react';

const ICON_TYPES = [Zap, BatteryCharging, Sun, Droplets] as const;

const RAIN_DROPS = [
  { id: 1, left: '5%', duration: 14, delay: 0, size: 18, iconIdx: 0, color: 'text-amber-400/20' },
  { id: 2, left: '12%', duration: 18, delay: 2.5, size: 20, iconIdx: 1, color: 'text-sky-500/20' },
  { id: 3, left: '19%', duration: 15, delay: 5, size: 16, iconIdx: 2, color: 'text-amber-500/18' },
  { id: 4, left: '26%', duration: 20, delay: 1.2, size: 18, iconIdx: 3, color: 'text-sky-400/20' },
  { id: 5, left: '34%', duration: 16, delay: 4, size: 22, iconIdx: 0, color: 'text-amber-400/18' },
  { id: 6, left: '42%', duration: 19, delay: 0.8, size: 17, iconIdx: 1, color: 'text-sky-500/18' },
  { id: 7, left: '49%', duration: 15, delay: 6, size: 19, iconIdx: 2, color: 'text-amber-500/20' },
  { id: 8, left: '57%', duration: 17, delay: 2, size: 16, iconIdx: 3, color: 'text-sky-400/20' },
  { id: 9, left: '64%', duration: 21, delay: 3.5, size: 20, iconIdx: 0, color: 'text-amber-400/20' },
  { id: 10, left: '72%', duration: 14.5, delay: 1, size: 18, iconIdx: 1, color: 'text-sky-500/18' },
  { id: 11, left: '79%', duration: 18.5, delay: 4.8, size: 20, iconIdx: 2, color: 'text-amber-500/18' },
  { id: 12, left: '86%', duration: 16.5, delay: 2.2, size: 17, iconIdx: 3, color: 'text-sky-400/20' },
  { id: 13, left: '93%', duration: 19.5, delay: 0.4, size: 19, iconIdx: 0, color: 'text-amber-400/20' },
  { id: 14, left: '15%', duration: 22, delay: 7, size: 16, iconIdx: 2, color: 'text-amber-500/15' },
  { id: 15, left: '53%', duration: 20.5, delay: 8.5, size: 18, iconIdx: 1, color: 'text-sky-500/15' },
  { id: 16, left: '83%', duration: 17.5, delay: 6.5, size: 16, iconIdx: 3, color: 'text-sky-400/15' },
];

export const FallingIconsRain: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-10 pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      {RAIN_DROPS.map((drop) => {
        const Icon = ICON_TYPES[drop.iconIdx];
        return (
          <motion.div
            key={drop.id}
            style={{ left: drop.left }}
            initial={{ y: '-10vh', opacity: 0, rotate: -10 }}
            animate={{
              y: '110vh',
              opacity: [0, 1, 1, 0],
              x: [0, 12, -10, 0],
              rotate: [-10, 12, -8, 10],
            }}
            transition={{
              duration: drop.duration,
              delay: drop.delay,
              repeat: Infinity,
              ease: 'linear',
            }}
            className={`absolute top-0 ${drop.color}`}
          >
            <Icon style={{ width: drop.size, height: drop.size }} />
          </motion.div>
        );
      })}
    </div>
  );
};
