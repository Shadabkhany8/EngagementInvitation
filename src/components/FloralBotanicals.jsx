import React from 'react';

/**
 * Watercolor-inspired SVG Floral & Botanical Clusters
 * Mirrors the blush roses, cream peonies, lavender sprigs, and sage leaves
 * framing the classical engagement arch invitation.
 */

export function TopLeftFloralCluster({ className = '' }) {
  return (
    <svg
      viewBox="0 0 260 240"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <defs>
        <radialGradient id="creamPeony" cx="45%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#FFFDF9" />
          <stop offset="60%" stopColor="#F5DFD4" />
          <stop offset="100%" stopColor="#D7B2A8" />
        </radialGradient>
        <radialGradient id="blushRoseTL" cx="45%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#FCE9E6" />
          <stop offset="55%" stopColor="#E9B8B3" />
          <stop offset="100%" stopColor="#C48784" />
        </radialGradient>
        <linearGradient id="sageLeafTL" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#9AB2A3" />
          <stop offset="100%" stopColor="#5D7768" />
        </linearGradient>
      </defs>

      {/* Sage & Eucalyptus Foliage */}
      <g opacity="0.92">
        <path d="M125 18 C158 8, 186 24, 198 50 C166 54, 138 42, 125 18 Z" fill="url(#sageLeafTL)" />
        <path d="M162 42 C192 22, 224 28, 240 50 C210 62, 182 58, 162 42 Z" fill="#7D9889" />
        <path d="M18 118 C6 154, 20 188, 48 202 C54 168, 44 138, 18 118 Z" fill="url(#sageLeafTL)" />
        <path d="M52 145 C30 176, 36 208, 60 226 C72 194, 68 166, 52 145 Z" fill="#7C9686" />
        <path d="M92 92 C122 80, 146 96, 152 122 C122 124, 102 110, 92 92 Z" fill="#89A494" opacity="0.8" />
      </g>

      {/* Main Cream-Blush Peony */}
      <g transform="translate(88, 64)">
        <circle cx="0" cy="0" r="52" fill="url(#creamPeony)" />
        <path d="M-40 -12 C-34 -42, 4 -48, 26 -30 C10 -12, -20 -4, -40 -12 Z" fill="#FFF8F3" opacity="0.85" />
        <path d="M-24 26 C-42 6, -30 -26, 2 -28 C26 -24, 34 8, 16 28 C0 38, -14 36, -24 26 Z" fill="#F2CFC6" opacity="0.7" />
        <path d="M-16 8 C-24 -8, -8 -24, 10 -18 C22 -12, 22 10, 8 18 C-4 24, -12 18, -16 8 Z" fill="#FDF6F0" />
        <path d="M-8 0 C-10 -8, 2 -12, 8 -5 C12 2, 4 10, -4 8" stroke="#C5988E" strokeWidth="1.5" fill="none" />
      </g>

      {/* Secondary Dusty Rose */}
      <g transform="translate(26, 86)">
        <circle cx="0" cy="0" r="38" fill="url(#blushRoseTL)" />
        <path d="M-26 -8 C-18 -28, 12 -28, 22 -8 C10 6, -12 8, -26 -8 Z" fill="#FADAD6" opacity="0.85" />
        <path d="M-12 6 C-16 -6, -4 -18, 8 -12 C16 -6, 14 10, 2 14" stroke="#B67672" strokeWidth="1.4" fill="none" />
      </g>

      {/* Small Ivory Bud */}
      <g transform="translate(152, 26)">
        <circle cx="0" cy="0" r="24" fill="url(#blushRoseTL)" />
        <path d="M-12 -2 C-10 -14, 6 -16, 12 -4 C6 6, -6 8, -12 -2 Z" fill="#FFF3EE" opacity="0.85" />
      </g>

      {/* Tiny Blossom Accents */}
      <circle cx="116" cy="128" r="7" fill="#E6B2AE" />
      <circle cx="116" cy="128" r="2.2" fill="#B88D56" />
      <circle cx="76" cy="150" r="5.5" fill="#F2D2CC" />
      <circle cx="76" cy="150" r="1.8" fill="#B88D56" />
    </svg>
  );
}

export function TopRightFloralCluster({ className = '' }) {
  return (
    <svg
      viewBox="0 0 260 250"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <defs>
        <radialGradient id="roseTR" cx="45%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#FDEAE8" />
          <stop offset="55%" stopColor="#E69FA3" />
          <stop offset="100%" stopColor="#BD6E76" />
        </radialGradient>
        <radialGradient id="lavenderBloom" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor="#ECE1F4" />
          <stop offset="100%" stopColor="#9A80B3" />
        </radialGradient>
      </defs>

      {/* Botanical Leaves */}
      <g opacity="0.92">
        <path d="M90 16 C56 8, 32 28, 28 56 C58 56, 80 42, 90 16 Z" fill="#6D8778" />
        <path d="M180 120 C216 124, 242 150, 246 184 C212 182, 188 156, 180 120 Z" fill="#5D7768" />
        <path d="M148 138 C178 154, 194 186, 188 216 C160 198, 146 168, 148 138 Z" fill="#829D8E" />
        <path d="M118 82 C92 78, 72 96, 68 118 C94 118, 112 104, 118 82 Z" fill="#7D9889" />
      </g>

      {/* Main Pink Rose */}
      <g transform="translate(184, 72)">
        <circle cx="0" cy="0" r="46" fill="url(#roseTR)" />
        <path d="M-32 -10 C-22 -36, 16 -38, 32 -12 C14 6, -16 8, -32 -10 Z" fill="#FBD6D5" opacity="0.85" />
        <path d="M-16 12 C-24 -6, -8 -24, 12 -16 C24 -8, 20 14, 4 20 C-8 24, -14 18, -16 12 Z" fill="#F4B7BA" />
        <path d="M-6 2 C-8 -8, 6 -10, 10 -2 C12 6, 0 12, -6 6" stroke="#A65A62" strokeWidth="1.5" fill="none" />
      </g>

      {/* Upper Rose */}
      <g transform="translate(122, 30)">
        <circle cx="0" cy="0" r="34" fill="url(#roseTR)" />
        <path d="M-18 -4 C-12 -22, 12 -22, 18 -4 C8 8, -10 8, -18 -4 Z" fill="#FDE4E3" opacity="0.85" />
      </g>

      {/* Lavender Star Flower */}
      <g transform="translate(174, 134)">
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <ellipse
            key={deg}
            cx="0"
            cy="-16"
            rx="6"
            ry="14"
            transform={`rotate(${deg})`}
            fill="url(#lavenderBloom)"
          />
        ))}
        <circle cx="0" cy="0" r="4.5" fill="#D4AF6A" />
      </g>

      {/* Delicate Pink Blossoms */}
      <g transform="translate(116, 114)">
        <circle cx="0" cy="0" r="9" fill="#E89FA2" />
        <circle cx="0" cy="0" r="2.5" fill="#FFFDF9" />
      </g>
      <g transform="translate(96, 134)">
        <circle cx="0" cy="0" r="6.5" fill="#F1BEBF" />
        <circle cx="0" cy="0" r="2" fill="#FFFDF9" />
      </g>
    </svg>
  );
}

export function BottomLeftFloralCluster({ className = '' }) {
  return (
    <svg
      viewBox="0 0 260 250"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <defs>
        <radialGradient id="ivoryPeonyBL" cx="42%" cy="38%" r="62%">
          <stop offset="0%" stopColor="#FFFDF9" />
          <stop offset="55%" stopColor="#F2E2D5" />
          <stop offset="100%" stopColor="#CBB0A0" />
        </radialGradient>
      </defs>

      {/* Lavender Sprigs Rising Upward */}
      <g stroke="#5D7466" strokeWidth="1.5" strokeLinecap="round">
        <path d="M52 150 Q42 96 34 38" />
        <path d="M74 148 Q72 102 68 56" />
        <path d="M28 164 Q18 122 14 78" />
      </g>
      {[
        [34, 42], [38, 54], [33, 66], [39, 78], [35, 90], [41, 102],
        [68, 60], [72, 72], [67, 84], [73, 96], [69, 108],
        [14, 82], [18, 94], [14, 106], [19, 118],
      ].map(([cx, cy], idx) => (
        <ellipse
          key={idx}
          cx={cx}
          cy={cy}
          rx="4.2"
          ry="6.5"
          fill={idx % 2 === 0 ? '#7D6A96' : '#A492BC'}
          opacity="0.88"
        />
      ))}

      {/* Sage Leaves Behind Peony */}
      <path d="M126 178 C162 174, 186 194, 190 222 C158 224, 134 206, 126 178 Z" fill="#6D8677" />
      <path d="M18 190 C6 218, 22 242, 52 246 C54 220, 42 198, 18 190 Z" fill="#5D7466" />

      {/* Lush Cream-Ivory Peony */}
      <g transform="translate(86, 186)">
        <circle cx="0" cy="0" r="56" fill="url(#ivoryPeonyBL)" />
        <path d="M-44 -10 C-36 -44, 6 -50, 32 -30 C16 -8, -18 -2, -44 -10 Z" fill="#FFFDF8" opacity="0.9" />
        <path d="M-28 30 C-46 6, -34 -28, 4 -30 C32 -26, 40 12, 18 32 C0 42, -16 40, -28 30 Z" fill="#EAD6C8" opacity="0.72" />
        <path d="M-18 10 C-26 -10, -8 -28, 12 -20 C26 -12, 24 14, 8 22 C-6 28, -14 20, -18 10 Z" fill="#FCF6EE" />
        <path d="M-8 0 C-10 -10, 4 -14, 10 -6 C14 4, 4 12, -5 9" stroke="#B79884" strokeWidth="1.6" fill="none" />
      </g>
    </svg>
  );
}

export function BottomRightFloralCluster({ className = '' }) {
  return (
    <svg
      viewBox="0 0 260 250"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <defs>
        <radialGradient id="mauvePeonyBR" cx="45%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#EFE4F2" />
          <stop offset="55%" stopColor="#C8B0CC" />
          <stop offset="100%" stopColor="#94789C" />
        </radialGradient>
      </defs>

      {/* Lavender Sprigs */}
      <g stroke="#5D7466" strokeWidth="1.5" strokeLinecap="round">
        <path d="M188 156 Q180 112 174 68" />
        <path d="M222 146 Q226 104 232 62" />
      </g>
      {[
        [174, 72], [178, 84], [173, 96], [179, 108], [175, 120],
        [232, 66], [228, 78], [233, 90], [228, 102], [232, 114],
      ].map(([cx, cy], idx) => (
        <ellipse
          key={idx}
          cx={cx}
          cy={cy}
          rx="4"
          ry="6"
          fill={idx % 2 === 0 ? '#7D6A96' : '#A996C0'}
          opacity="0.88"
        />
      ))}

      {/* Sage Foliage */}
      <path d="M118 192 C86 192, 64 212, 62 238 C92 238, 112 220, 118 192 Z" fill="#6D8677" />

      {/* Secondary Mauve Peony */}
      <g transform="translate(216, 178)">
        <circle cx="0" cy="0" r="46" fill="url(#mauvePeonyBR)" />
        <path d="M-24 -10 C-18 -34, 14 -34, 24 -10 C12 4, -12 4, -24 -10 Z" fill="#F4ECF6" opacity="0.75" />
      </g>

      {/* Main Lavender-Mauve Peony */}
      <g transform="translate(154, 198)">
        <circle cx="0" cy="0" r="52" fill="url(#mauvePeonyBR)" />
        <path d="M-36 -10 C-28 -40, 10 -44, 30 -24 C14 -6, -16 -2, -36 -10 Z" fill="#F5EEF7" opacity="0.8" />
        <path d="M-16 8 C-22 -8, -6 -24, 12 -16 C22 -10, 20 12, 6 18 C-6 24, -12 16, -16 8 Z" fill="#DECDE2" />
        <path d="M-6 0 C-8 -8, 4 -12, 9 -4 C12 4, 2 10, -4 8" stroke="#85698E" strokeWidth="1.5" fill="none" />
      </g>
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
      <g fill="#E5C8C3" opacity="0.22">
        <circle cx="120" cy="120" r="88" />
        <ellipse cx="120" cy="72" rx="44" ry="30" fill="#F6E5E1" />
        <ellipse cx="78" cy="128" rx="34" ry="44" fill="#EFD4CF" />
        <ellipse cx="162" cy="128" rx="34" ry="44" fill="#EFD4CF" />
        <ellipse cx="120" cy="156" rx="46" ry="30" fill="#E8C7C1" />
        <circle cx="120" cy="116" r="28" fill="#FBF1EE" />
      </g>
    </svg>
  );
}

/**
 * Delicate Editorial Flourish Divider (matches top & bottom filigree in reference image)
 */
export function EditorialFlourish({ className = '' }) {
  return (
    <svg
      viewBox="0 0 180 20"
      fill="none"
      aria-hidden="true"
      className={`mx-auto h-4 w-36 text-ink-soft ${className}`}
    >
      <path d="M8 10 H72 M108 10 H172" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.55" />
      <path
        d="M90 3 C93 7, 98 8, 102 10 C98 12, 93 13, 90 17 C87 13, 82 12, 78 10 C82 8, 87 7, 90 3 Z"
        fill="currentColor"
        fillOpacity="0.65"
      />
      <circle cx="68" cy="10" r="1.6" fill="currentColor" fillOpacity="0.6" />
      <circle cx="112" cy="10" r="1.6" fill="currentColor" fillOpacity="0.6" />
    </svg>
  );
}
