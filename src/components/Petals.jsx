import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

/**
 * Floating Soft Blush, Ivory & Sage Watercolor Petals Background
 */
export default function Petals() {
  const petals = useMemo(() => {
    const items = [];
    const count = 16;
    for (let i = 0; i < count; i += 1) {
      const left = ((i * 37 + 11) % 96) + 2;
      const size = 10 + (i % 4) * 4;
      const duration = 13 + (i % 6) * 2.5;
      const delay = (i % 7) * 1.6;
      const drift = i % 2 === 0 ? 42 : -42;
      const variant = i % 3; // 0: blush rose, 1: ivory-gold, 2: lavender-mauve
      items.push({ id: i, left, size, duration, delay, drift, variant });
    }
    return items;
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {petals.map((petal) => {
        const fillId =
          petal.variant === 0
            ? 'url(#blushPetalGrad)'
            : petal.variant === 1
            ? 'url(#ivoryGoldPetalGrad)'
            : 'url(#lavenderPetalGrad)';

        return (
          <motion.div
            key={petal.id}
            initial={{
              y: -40,
              x: 0,
              opacity: 0,
              rotate: 0,
            }}
            animate={{
              y: ['0vh', '108vh'],
              x: [0, petal.drift, -petal.drift * 0.5, petal.drift * 0.3],
              opacity: [0, 0.55, 0.45, 0],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: petal.duration,
              delay: petal.delay,
              repeat: Infinity,
              ease: 'linear',
            }}
            style={{
              position: 'absolute',
              left: `${petal.left}%`,
              top: '-5vh',
              width: petal.size,
              height: petal.size * 1.35,
            }}
          >
            <svg viewBox="0 0 24 32" fill="none" className="w-full h-full">
              <path
                d="M12 1C18.5 7 22 15 19.5 23C17.5 28.5 14 31 12 31C10 31 6.5 28.5 4.5 23C2 15 5.5 7 12 1Z"
                fill={fillId}
                fillOpacity="0.72"
              />
              <defs>
                <linearGradient id="blushPetalGrad" x1="4" y1="2" x2="20" y2="30" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#FBE5E3" />
                  <stop offset="1" stopColor="#DCA2A0" />
                </linearGradient>
                <linearGradient id="ivoryGoldPetalGrad" x1="4" y1="2" x2="20" y2="30" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#FFF8EE" />
                  <stop offset="1" stopColor="#D9BC92" />
                </linearGradient>
                <linearGradient id="lavenderPetalGrad" x1="4" y1="2" x2="20" y2="30" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#EFE6F4" />
                  <stop offset="1" stopColor="#B8A3C7" />
                </linearGradient>
              </defs>
            </svg>
          </motion.div>
        );
      })}
    </div>
  );
}
