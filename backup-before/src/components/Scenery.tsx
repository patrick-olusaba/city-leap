/** Decorative SVG pieces: sun, palms, clouds, hut, wagon wheel and the finish gate. */

export function Sun() {
  return (
    <svg viewBox="-50 -50 100 100" aria-hidden="true">
      <g fill="#f7a640">
        <circle r="22" />
        {Array.from({ length: 14 }, (_, i) => (
          <polygon key={i} points="-4.5,-30 4.5,-30 0,-43" transform={`rotate(${i * (360 / 14)})`} />
        ))}
      </g>
    </svg>
  );
}

export function Swirl() {
  return (
    <svg viewBox="-50 -50 100 100" aria-hidden="true" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round">
      <path d="M0 0C4-2 6 2 3 5C-2 9-9 4-7-3C-4-12 8-12 12-4C17 5 9 16-1 16" />
      <circle r="38" strokeWidth="2" strokeDasharray="4 7" />
    </svg>
  );
}

const FROND_ANGLES = [-85, -55, -25, 5, 35, 65, 95, 125];

export function Palm() {
  return (
    <svg viewBox="0 0 220 280" aria-hidden="true">
      <path d="M100 280C104 210 106 140 124 84" stroke="#3a78a8" strokeWidth="10" fill="none" strokeLinecap="round" />
      <g transform="translate(124 84)" fill="#3a78a8">
        {FROND_ANGLES.map((a) => (
          <path key={a} d="M0 0C22-28 66-32 98-4C66-18 30-10 0 0Z" transform={`rotate(${a})`} />
        ))}
      </g>
    </svg>
  );
}

export function Cloud() {
  return (
    <svg viewBox="0 0 130 70" aria-hidden="true">
      <path d="M20 58a18 18 0 0 1-2-34a22 22 0 0 1 40-8a26 26 0 0 1 48 8a17 17 0 0 1 6 34Z" fill="#ffffff" />
    </svg>
  );
}

export function Hut() {
  return (
    <svg viewBox="0 0 130 180" aria-hidden="true">
      <polygon points="0,74 65,0 130,74 130,90 0,90" fill="#c9964a" stroke="#7a5320" strokeWidth="3" strokeLinejoin="round" />
      <g stroke="#9a6a28" strokeWidth="2.4" strokeLinecap="round">
        <path d="M18 70L60 16M40 78L74 22M62 80L92 34M84 80L106 48M104 82L118 62" />
      </g>
      <rect x="12" y="90" width="106" height="90" fill="#8a4524" />
      <path d="M42 180V128a23 23 0 0 1 46 0V180Z" fill="#3a1c0c" />
      <rect x="92" y="108" width="18" height="18" rx="2" fill="#2d1608" />
    </svg>
  );
}

export function WagonWheel() {
  return (
    <svg viewBox="-50 -50 100 100" aria-hidden="true" fill="none" stroke="#b9741f" strokeLinecap="round">
      <circle r="44" strokeWidth="7" stroke="#6a3410" />
      <circle r="44" strokeWidth="3" />
      <circle r="9" fill="#6a3410" strokeWidth="0" />
      {Array.from({ length: 8 }, (_, i) => (
        <path key={i} d="M0 -9V-42" strokeWidth="5" transform={`rotate(${i * 45})`} />
      ))}
    </svg>
  );
}

export function Gate() {
  return (
    <svg viewBox="0 0 150 230" aria-hidden="true">
      <rect x="0" y="86" width="100" height="144" fill="#f08a1c" />
      <g fill="none" stroke="#c8610f" strokeWidth="5" strokeLinecap="round">
        <circle cx="50" cy="158" r="14" />
        <circle cx="50" cy="158" r="28" />
        <circle cx="50" cy="158" r="42" />
      </g>
      <g fill="#2f8a2c">
        <path d="M96 230C96 160 108 100 146 62C140 110 128 170 116 230Z" />
        <path d="M100 230C100 180 90 140 70 112C96 130 116 170 120 230Z" fill="#3fa63a" />
      </g>
    </svg>
  );
}
