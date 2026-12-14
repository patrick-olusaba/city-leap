import type { WheelKind } from '../game/config';

/** Glyphs drawn around (0,0) in a 28x28 box. Used on the wheel and in the HUD. */
export function WheelGlyph({ kind }: { kind: WheelKind }) {
  switch (kind) {
    case 'heart':
      return (
        <path
          d="M0 9.5C-14 -1 -10 -12 -4.5 -10.5C-2 -9.8 -0.5 -8 0 -6.5C0.5 -8 2 -9.8 4.5 -10.5C10 -12 14 -1 0 9.5Z"
          fill="#ff8f8f"
          stroke="#7a0f16"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      );
    case 'lightning':
      return (
        <polygon
          points="2.5,-12.5 -7.5,1 -1.5,1 -3.5,12.5 7.5,-2.5 1.5,-2.5"
          fill="#fff3a0"
          stroke="#8a4b00"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      );
    case 'snowflake':
      return (
        <g stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" fill="none">
          <path d="M0 -11V11M-9.5 -5.5L9.5 5.5M-9.5 5.5L9.5 -5.5" />
          <path d="M-3 -9L0 -6L3 -9M-3 9L0 6L3 9" strokeWidth="1.6" />
        </g>
      );
    case 'sword':
      return (
        <g strokeLinejoin="round">
          <path d="M0 -13L3.2 -9.5V5H-3.2V-9.5Z" fill="#e9f6f8" stroke="#0b5d57" strokeWidth="1.2" />
          <rect x="-8" y="5" width="16" height="3.2" rx="1.2" fill="#f5d27a" stroke="#7a5a10" strokeWidth="1" />
          <rect x="-1.6" y="8.2" width="3.2" height="5" fill="#7a3a12" />
        </g>
      );
    case 'redo':
      return (
        <g fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round">
          <path d="M7.5 -5A9 9 0 1 0 9 2" />
          <polygon points="10,-11 10,-1.5 1.5,-4.5" fill="#ffffff" stroke="none" />
        </g>
      );
    case 'bonus':
      return null; // BONUS is drawn as text on the wheel
  }
}

export function GlyphIcon({ kind, className }: { kind: WheelKind; className?: string }) {
  return (
    <svg className={className} viewBox="-14 -14 28 28" aria-hidden="true">
      <WheelGlyph kind={kind} />
    </svg>
  );
}

export function SlidersIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M5 4v16M12 4v16M19 4v16" opacity=".55" />
      <circle cx="5" cy="14" r="2.6" fill="currentColor" />
      <circle cx="12" cy="8" r="2.6" fill="currentColor" />
      <circle cx="19" cy="15" r="2.6" fill="currentColor" />
    </svg>
  );
}

export function InfoIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <circle cx="12" cy="12" r="9.5" />
      <path d="M12 11v6" />
      <circle cx="12" cy="7.4" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function FastForwardIcon() {
  return (
    <svg viewBox="0 0 36 20" width="32" height="18" aria-hidden="true" fill="#f5d27a">
      <polygon points="2,2 12,10 2,18" />
      <polygon points="13,2 23,10 13,18" />
      <polygon points="24,2 34,10 24,18" />
    </svg>
  );
}

/** Small rainbow egg + arrow used on the FAST GO button. */
export function FastGoGlyph() {
  return (
    <svg viewBox="0 0 54 26" width="48" height="24" aria-hidden="true">
      <defs>
        <linearGradient id="fg-egg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e8344a" />
          <stop offset=".35" stopColor="#f5a21a" />
          <stop offset=".65" stopColor="#f4e03a" />
          <stop offset="1" stopColor="#4cc04e" />
        </linearGradient>
      </defs>
      <path d="M2 13H24M17 6L25 13L17 20" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M40 2C47 2 52 11 52 17C52 22 47 25 40 25C33 25 28 22 28 17C28 11 33 2 40 2Z" fill="url(#fg-egg)" stroke="#fff" strokeWidth="1.5" />
    </svg>
  );
}
