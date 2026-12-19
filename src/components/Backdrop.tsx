// Original hero artwork: a football pitch in perspective, a hex mesh and a lightning slash.
export function Backdrop() {
  return (
    <svg className="hero-art" viewBox="0 0 1440 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="hg" cx="62%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#2a6bff" stopOpacity="0.34" />
          <stop offset="55%" stopColor="#3ad0ff" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#050b1e" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hb" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#ff7a14" stopOpacity="0" />
          <stop offset="40%" stopColor="#ffae2e" stopOpacity="0.2" />
          <stop offset="65%" stopColor="#ffd34d" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#3ad0ff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="hp" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3ad0ff" stopOpacity="0.02" />
          <stop offset="50%" stopColor="#3ad0ff" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#2a6bff" stopOpacity="0.03" />
        </linearGradient>
        <pattern id="hx" width="48" height="83.14" patternUnits="userSpaceOnUse">
          <path d="M24 0L48 13.86V41.57L24 55.43L0 41.57V13.86Z M24 55.43V83.14" fill="none" stroke="#8ec8ff" strokeOpacity="0.06" />
        </pattern>
      </defs>
      <rect width="1440" height="700" fill="url(#hx)" />
      <ellipse cx="900" cy="300" rx="760" ry="360" fill="url(#hg)" />
      <g stroke="url(#hp)" strokeWidth="1.4" fill="none">
        <polygon points="160,690 360,280 1080,280 1280,690" />
        <line x1="262" y1="480" x2="1178" y2="480" />
        <ellipse cx="720" cy="480" rx="170" ry="62" />
        <path d="M480 280 L446 362 L994 362 L960 280" />
        <path d="M350 690 L398 590 L1042 590 L1090 690" />
      </g>
      <polygon points="1060,40 1310,0 1040,270 1165,270 800,600 960,345 850,345" fill="url(#hb)" />
      <polyline points="1230,30 985,276 1095,276 860,505" fill="none" stroke="#ffd34d" strokeOpacity="0.32" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <polyline points="190,580 410,330 330,330 520,130" fill="none" stroke="#3ad0ff" strokeOpacity="0.2" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
