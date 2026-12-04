import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

/**
 * Floating Golden & Rose-Gold Petals Background
 * Renders lightweight animated SVG petals drifting gently down the viewport.
 */
export default function Petals() {
  const petals = useMemo(() => {
    const items = [];
    const count = 18;
    for (let i = 0; i < count; i += 1) {
      const left = ((i * 37 + 11) % 96) + 2;
      const size = 10 + (i % 4) * 4;
      const duration = 12 + (i % 6) * 2.5;
      const delay = (i % 7) * 1.6;
      const drift = i % 2 === 0 ? 45 : -45;
      const isRoseGold = i % 3 === 0;
      items.push({ id: i, left, size, duration, delay, drift, isRoseGold });
    }
    return items;
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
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
          <svg
            viewBox="0 0 24 32"
            fill="none"
            className="w-full h-full drop-shadow-[0_0_6px_rgba(223,193,123,0.35)]"
          >
            <path
              d="M12 1C18.5 7 22 15 19.5 23C17.5 28.5 14 31 12 31C10 31 6.5 28.5 4.5 23C2 15 5.5 7 12 1Z"
              fill={petal.isRoseGold ? 'url(#rosePetalGrad)' : 'url(#goldPetalGrad)'}
              fillOpacity="0.65"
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
                <stop stopColor="#F6E9C9" />
                <stop offset="1" stopColor="#DFC17B" />
              </linearGradient>
              <linearGradient
                id="rosePetalGrad"
                x1="4"
                y1="2"
                x2="20"
                y2="30"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#F2DCD7" />
                <stop offset="1" stopColor="#D9A79C" />
              </linearGradient>
            </defs>
          </svg>
        </motion.div>
      ))}
    </div>
  );
}
