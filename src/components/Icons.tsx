import type { WheelKind } from '../game/config';

/** Glyphs drawn around (0,0) in a 28x28 box, used on the wheel and in the help panel. */
export function WheelGlyph({ kind }: { kind: WheelKind }) {
  const edge = { stroke: '#3b0f14', strokeWidth: 1.6, strokeLinejoin: 'round', strokeLinecap: 'round' } as const;
  switch (kind) {
    case 'heart':
      return <path d="M0 11C-16-1-11-13-4-11C-2-10.5-.5-9 0-7C.5-9 2-10.5 4-11C11-13 16-1 0 11Z" fill="#ff4d5e" {...edge} />;
    case 'bonus':
      return (
        <text transform="rotate(90)" textAnchor="middle" dominantBaseline="central" fontFamily="'Lilita One', Impact, sans-serif" fontSize="12" fill="#fff" stroke="#8a4b00" strokeWidth="3" paintOrder="stroke">
          BONUS
        </text>
      );
    case 'storm':
      return <polygon points="3,-13 -8,2 -1,2 -4,13 8,-3 1,-3" fill="#fff06a" {...edge} />;
    case 'frost':
      return (
        <path d="M0-12V12M-10.5-6L10.5 6M-10.5 6L10.5-6M-3.5-10L0-6.5L3.5-10M-3.5 10L0 6.5L3.5 10" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
      );
    case 'blade':
      return (
        <g {...edge}>
          <path d="M0-14L3.5-10V4H-3.5V-10Z" fill="#e8fbff" />
          <path d="M-9 4H9V8H-9Z" fill="#ffd54a" />
          <path d="M-2 8H2V13H-2Z" fill="#8a3a1a" />
        </g>
      );
    case 'flame':
      return (
        <g {...edge}>
          <path d="M1-14C3-5 11-3 10 4C9 15-9 15-10 4C-10-1-7-5-5-7C-4-2-2 0 0 0C3-4-1-8 1-14Z" fill="#ff7a1f" />
          <path d="M0 2C5 6 4 11 0 11C-4 11-5 6 0 2Z" fill="#ffe14a" stroke="none" />
        </g>
      );
  }
}

export function GlyphIcon({ kind, className }: { kind: WheelKind; className?: string }) {
  return (
    <svg className={className} viewBox="-14 -14 28 28" aria-hidden="true">
      <WheelGlyph kind={kind} />
    </svg>
  );
}

const stroked = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

export const SlidersIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" {...stroked}>
    <path d="M5 4v16M12 4v16M19 4v16M3 14h4M10 8h4M17 15h4" />
  </svg>
);

export const InfoIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" {...stroked}>
    <circle cx="12" cy="12" r="9.5" />
    <path d="M12 11v6M12 7.4h.01" />
  </svg>
);

export const SpinIcon = () => (
  <svg viewBox="0 0 24 24" width="55%" height="55%" aria-hidden="true" {...stroked} stroke="#f5d27a" strokeWidth={2.6}>
    <path d="M20 9A8.5 8.5 0 0 0 4.5 9M4 4v5h5M4 15a8.5 8.5 0 0 0 15.500 0M20 20v-5h-5" />
  </svg>
);

export const FastForwardIcon = () => (
  <svg viewBox="0 0 36 20" width="60%" height="40%" aria-hidden="true" fill="#f5d27a">
    <path d="M2 2L12 10L2 18ZM13 2L23 10L13 18ZM24 2L34 10L24 18Z" />
  </svg>
);

/** Arrow to a festival lantern, used on the DASH button. */
export const DashGlyph = () => (
  <svg viewBox="0 0 50 26" width="44" height="23" aria-hidden="true">
    <path d="M2 13H22M15 6L23 13L15 20" {...stroked} stroke="#fff" strokeWidth={3} />
    <path d="M36 4H42C48 8 48 18 42 22H36C30 18 30 8 36 4Z" fill="#8b5cf6" stroke="#fff" strokeWidth="1.5" />
  </svg>
);
