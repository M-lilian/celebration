export function Balloons() {
  const list = [
    { left: '6%', delay: '0s', color: '#d4af7a', size: 70 },
    { left: '18%', delay: '1.2s', color: '#7a6b9c', size: 56 },
    { left: '82%', delay: '0.4s', color: '#d4af7a', size: 64 },
    { left: '92%', delay: '2s', color: '#5a4a72', size: 48 },
  ];
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {list.map((b, i) => (
        <div
          key={i}
          className="absolute float-y"
          style={{ left: b.left, top: `${20 + (i % 2) * 20}%`, animationDelay: b.delay }}
        >
          <svg width={b.size} height={b.size * 1.4} viewBox="0 0 60 84">
            <defs>
              <radialGradient id={`bg${i}`} cx="0.35" cy="0.35" r="0.7">
                <stop offset="0" stopColor="#fff" stopOpacity="0.3" />
                <stop offset="0.4" stopColor={b.color} stopOpacity="0.95" />
                <stop offset="1" stopColor="#000" stopOpacity="0.6" />
              </radialGradient>
            </defs>
            <ellipse cx="30" cy="32" rx="24" ry="28" fill={`url(#bg${i})`} />
            <path d="M28,60 L32,60 L31,64 L29,64 Z" fill={b.color} opacity="0.8" />
            <path d="M30,64 Q26,72 30,80 Q34,72 30,64" stroke="#d4af7a" strokeWidth="0.6" fill="none" opacity="0.5" />
          </svg>
        </div>
      ))}
    </div>
  );
}
