import { motion } from 'motion/react';

export function Cake({ onClick, lit = true }: { onClick?: () => void; lit?: boolean }) {
  const candleX = [60, 100, 140, 180, 220];

  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className="cursor-pointer select-none relative inline-block"
      style={{ filter: 'drop-shadow(0 30px 60px rgba(212,175,122,0.18))' }}
    >
      {/* Glow halo */}
      <div className="absolute inset-0 -m-12 rounded-full bg-[radial-gradient(circle,rgba(212,175,122,0.25)_0%,transparent_60%)] blur-2xl pointer-events-none" />

      <svg viewBox="0 0 280 240" className="relative w-[260px] sm:w-[320px] md:w-[380px] h-auto">
        <defs>
          <linearGradient id="tier1" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#2a2030" />
            <stop offset="1" stopColor="#15101c" />
          </linearGradient>
          <linearGradient id="tier2" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#3a2a40" />
            <stop offset="1" stopColor="#1f1726" />
          </linearGradient>
          <linearGradient id="drip" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#d4af7a" />
            <stop offset="1" stopColor="#8a6a3a" />
          </linearGradient>
          <radialGradient id="plate" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#1a1620" />
            <stop offset="1" stopColor="#07080c" />
          </radialGradient>
        </defs>

        {/* Plate */}
        <ellipse cx="140" cy="220" rx="125" ry="10" fill="url(#plate)" />
        <ellipse cx="140" cy="218" rx="115" ry="6" fill="#0d0a12" opacity="0.6" />

        {/* Bottom tier */}
        <rect x="35" y="155" width="210" height="60" rx="6" fill="url(#tier1)" />
        {/* Gold drip */}
        <path d="M35,160 Q60,168 80,162 T125,166 T170,160 T215,164 T245,160 L245,180 L35,180 Z" fill="url(#drip)" opacity="0.92" />
        {/* Decorative dots */}
        {[55, 85, 115, 145, 175, 205, 235].map((x) => (
          <circle key={x} cx={x} cy={200} r="2" fill="#d4af7a" opacity="0.7" />
        ))}

        {/* Top tier */}
        <rect x="70" y="100" width="140" height="60" rx="6" fill="url(#tier2)" />
        <path d="M70,108 Q90,116 110,110 T155,112 T200,108 T210,110 L210,128 L70,128 Z" fill="url(#drip)" opacity="0.85" />
        {[85, 110, 135, 160, 185].map((x) => (
          <circle key={x} cx={x} cy={148} r="1.6" fill="#d4af7a" opacity="0.6" />
        ))}

        {/* Candles */}
        {candleX.map((x) => (
          <g key={x}>
            <rect x={x - 4} y={70} width="8" height="32" rx="1.5" fill="#efe7d8" />
            <rect x={x - 4} y={70} width="8" height="32" rx="1.5" fill="url(#tier2)" opacity="0.25" />
            <line x1={x} y1={70} x2={x} y2={62} stroke="#3a2a18" strokeWidth="1" />
          </g>
        ))}

        {/* Flames */}
        {lit && candleX.map((x, i) => (
          <g key={`f${x}`} className="flame" style={{ animationDelay: `${i * 0.15}s`, transformBox: 'fill-box', transformOrigin: `${x}px 62px` }}>
            <ellipse cx={x} cy={56} rx="5" ry="9" fill="#ffd27a" opacity="0.95" />
            <ellipse cx={x} cy={58} rx="3" ry="6" fill="#ff9a3c" />
            <ellipse cx={x} cy={60} rx="1.5" ry="3" fill="#fff3d6" />
          </g>
        ))}
      </svg>

      <p className="mt-6 text-center text-[11px] uppercase tracking-[0.35em] text-[#9a9281]" style={{ fontFamily: 'var(--font-sans)' }}>
        tap the cake
      </p>
    </motion.div>
  );
}
