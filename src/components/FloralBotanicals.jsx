import React from 'react';

/**
 * Refined Fine-Art Botanical Corner Flourishes & Faint Rose Watermark
 * Delicate stems, translucent layered petals, and sage eucalyptus leaves
 * designed to frame the arch cleanly without obscuring text.
 */

export function BotanicalCornerFlourish({ className = '', flipX = false, flipY = false }) {
  const scaleX = flipX ? -1 : 1;
  const scaleY = flipY ? -1 : 1;

  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      aria-hidden="true"
      style={{ transform: `scale(${scaleX}, ${scaleY})` }}
      className={`pointer-events-none select-none ${className}`}
    >
      <defs>
        <linearGradient id="botanicalStem" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#6D8778" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#B48D86" stopOpacity="0.55" />
        </linearGradient>
        <linearGradient id="petalSoftRose" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F9E8E5" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#CFA19A" stopOpacity="0.72" />
        </linearGradient>
        <linearGradient id="leafSageFine" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#9DB3A6" stopOpacity="0.75" />
          <stop offset="100%" stopColor="#5C7567" stopOpacity="0.6" />
        </linearGradient>
      </defs>

      {/* Graceful Curved Botanical Branch */}
      <path
        d="M16 146 C24 88, 56 44, 148 18"
        stroke="url(#botanicalStem)"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <path
        d="M28 118 C46 102, 68 92, 92 92"
        stroke="url(#botanicalStem)"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M52 72 C56 48, 70 30, 88 20"
        stroke="url(#botanicalStem)"
        strokeWidth="1"
        strokeLinecap="round"
      />

      {/* Fine Eucalyptus Leaves */}
      <path d="M98 30 C116 18, 136 20, 144 32 C126 38, 108 38, 98 30 Z" fill="url(#leafSageFine)" />
      <path d="M74 44 C64 26, 72 10, 86 6 C92 22, 86 36, 74 44 Z" fill="url(#leafSageFine)" />
      <path d="M40 94 C22 86, 12 70, 18 54 C34 62, 42 78, 40 94 Z" fill="url(#leafSageFine)" />
      <path d="M58 98 C72 84, 90 84, 100 94 C84 104, 68 104, 58 98 Z" fill="url(#leafSageFine)" />
      <path d="M24 128 C10 122, 4 106, 10 92 C22 100, 28 114, 24 128 Z" fill="url(#leafSageFine)" />

      {/* Delicate 5-Petal Watercolor Blossom */}
      <g transform="translate(56, 56)">
        {[0, 72, 144, 216, 288].map((deg) => (
          <path
            key={deg}
            d="M0 0 C-10 -12, -10 -28, 0 -30 C10 -28, 10 -12, 0 0 Z"
            transform={`rotate(${deg})`}
            fill="url(#petalSoftRose)"
            stroke="#B48D86"
            strokeWidth="0.6"
            strokeOpacity="0.45"
          />
        ))}
        <circle cx="0" cy="0" r="5" fill="#DFC39D" />
        <circle cx="0" cy="0" r="2.2" fill="#9E7944" />
      </g>

      {/* Secondary Small Lavender-Blush Flower */}
      <g transform="translate(108, 28) scale(0.65)">
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <path
            key={deg}
            d="M0 0 C-8 -10, -8 -24, 0 -26 C8 -24, 8 -10, 0 0 Z"
            transform={`rotate(${deg})`}
            fill="#EAE0F0"
            stroke="#9E8AA8"
            strokeWidth="0.7"
            strokeOpacity="0.55"
          />
        ))}
        <circle cx="0" cy="0" r="4.5" fill="#D5B17E" />
      </g>

      {/* Tiny Gold Foil Buds */}
      <circle cx="136" cy="22" r="3" fill="#C4A068" fillOpacity="0.75" />
      <circle cx="22" cy="140" r="2.5" fill="#C4A068" fillOpacity="0.75" />
      <circle cx="88" cy="70" r="2" fill="#B48D86" fillOpacity="0.7" />
    </svg>
  );
}

/**
 * Faint Translucent Rose Watermark for the Center of the Arch Card
 */
export function CenterRoseWatermark({ className = '' }) {
  return (
    <svg
      viewBox="0 0 240 240"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <g opacity="0.16">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
          <ellipse
            key={deg}
            cx="120"
            cy="78"
            rx="28"
            ry="44"
            transform={`rotate(${deg} 120 120)`}
            fill="#DFC0B9"
          />
        ))}
        <circle cx="120" cy="120" r="32" fill="#F2DFDB" />
      </g>
    </svg>
  );
}

/**
 * Delicate Editorial Flourish Divider
 */
export function EditorialFlourish({ className = '' }) {
  return (
    <svg
      viewBox="0 0 180 20"
      fill="none"
      aria-hidden="true"
      className={`mx-auto h-4 w-36 text-mauve-deep ${className}`}
    >
      <path d="M8 10 H72 M108 10 H172" stroke="currentColor" strokeWidth="0.85" strokeOpacity="0.55" />
      <path
        d="M90 3 C93 7, 98 8, 102 10 C98 12, 93 13, 90 17 C87 13, 82 12, 78 10 C82 8, 87 7, 90 3 Z"
        fill="currentColor"
        fillOpacity="0.7"
      />
      <circle cx="68" cy="10" r="1.5" fill="currentColor" fillOpacity="0.6" />
      <circle cx="112" cy="10" r="1.5" fill="currentColor" fillOpacity="0.6" />
    </svg>
  );
}
