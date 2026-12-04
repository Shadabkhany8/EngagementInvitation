import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

/**
 * Floating Champagne-Gold & Blush Rose-Gold Petals Background
 */
export default function Petals() {
  const petals = useMemo(() => {
    const items = [];
    const count = 16;
    for (let i = 0; i < count; i += 1) {
      const left = ((i * 41 + 9) % 94) + 3;
      const size = 9 + (i % 4) * 3.5;
      const duration = 14 + (i % 6) * 2.8;
      const delay = (i % 7) * 1.8;
      const drift = i % 2 === 0 ? 40 : -40;
      const isRoseGold = i % 3 === 0;
      items.push({ id: i, left, size, duration, delay, drift, isRoseGold });
    }
    return items;
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-20 overflow-hidden"
      aria-hidden="true"
    >
      {petals.map((petal) => (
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
            x: [0, petal.drift, -petal.drift * 0.5, petal.drift * 0.25],
            opacity: [0, 0.45, 0.35, 0],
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
          <svg
            viewBox="0 0 24 32"
            fill="none"
            className="w-full h-full drop-shadow-[0_0_5px_rgba(201,162,77,0.3)]"
          >
            <path
              d="M12 1C18.5 7 22 15 19.5 23C17.5 28.5 14 31 12 31C10 31 6.5 28.5 4.5 23C2 15 5.5 7 12 1Z"
              fill={petal.isRoseGold ? 'url(#rosePetalGrad)' : 'url(#goldPetalGrad)'}
              fillOpacity="0.6"
            />
            <defs>
              <linearGradient
                id="goldPetalGrad"
                x1="4"
                y1="2"
                x2="20"
                y2="30"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#F7E8BD" />
                <stop offset="1" stopColor="#C9A24D" />
              </linearGradient>
              <linearGradient
                id="rosePetalGrad"
                x1="4"
                y1="2"
                x2="20"
                y2="30"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#EED5D0" />
                <stop offset="1" stopColor="#D8A7A1" />
              </linearGradient>
            </defs>
          </svg>
        </motion.div>
      ))}
    </div>
  );
}
