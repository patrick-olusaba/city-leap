import type { LanternKind } from '../game/config';

interface Props {
  k: number; // 1-based position
  kind: LanternKind;
  passed: boolean;
  next: boolean; // the one the traveller hops to next
  falling: boolean; // the trap: it drops on the traveller
  label: string;
}

const BODY = 'M50 26C82 26 96 50 96 74S82 122 50 122S4 98 4 74S18 26 50 26Z';
type Tone = LanternKind | 'passed';
/** [centre glow, mid, rim] */
const TONES: Record<Tone, [string, string, string]> = {
  plain: ['#ffe9a8', '#e8611f', '#6d0f0a'],
  festival: ['#d6fff6', '#14a89a', '#0b2f55'],
  golden: ['#fff6c2', '#e9a814', '#6e3b00'],
  passed: ['#6d6a72', '#3c3a44', '#18171d'],
};

/** Gradients shared by every lantern; render once. */
export function LanternDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <defs>
        {(Object.keys(TONES) as Tone[]).map((t) => (
          <radialGradient key={t} id={`lantern-${t}`} cx=".42" cy=".5" r=".62">
            <stop offset="0" stopColor={TONES[t][0]} />
            <stop offset=".55" stopColor={TONES[t][1]} />
            <stop offset="1" stopColor={TONES[t][2]} />
          </radialGradient>
        ))}
        <linearGradient id="lantern-cap" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#0d0a09" />
          <stop offset=".4" stopColor="#57463c" />
          <stop offset="1" stopColor="#0a0807" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function Lantern({ k, kind, passed, next, falling, label }: Props) {
  const tone: Tone = passed ? 'passed' : kind;
  return (
    <div
      className={`lantern lantern--${tone}${next ? ' lantern--next' : ''}${falling ? ' lantern--falling' : ''}`}
      style={{ ['--k' as string]: k }}
    >
      <svg className="lantern__svg" viewBox="0 0 100 162" aria-hidden="true">
        <path d="M50 0V18" stroke="#2a120d" strokeWidth="4" />
        <path d={BODY} fill={`url(#lantern-${tone})`} stroke="#2a0805" strokeOpacity=".5" strokeWidth="1" />
        <g fill="none" stroke="#2a0500" strokeOpacity=".3" strokeWidth="1.2">
          <path d="M50 27C24 46 24 102 50 121M50 27C76 46 76 102 50 121M50 27V121" />
          <path d="M17 40Q50 48 83 40M9 52Q50 63 91 52M5 66Q50 78 95 66M5 82Q50 94 95 82M9 97Q50 108 91 97M17 108Q50 116 83 108" />
        </g>
        <path d="M18 66C18 50 28 39 40 35" fill="none" stroke="#fff" strokeOpacity=".3" strokeWidth="4" strokeLinecap="round" />
        <g fill="url(#lantern-cap)" stroke="#000" strokeWidth="1">
          <rect x="24" y="16" width="52" height="15" rx="6" />
          <rect x="26" y="116" width="48" height="14" rx="6" />
        </g>
        <path d="M28 23H72M30 123H70" stroke="#ffd76a" strokeWidth="2.5" strokeLinecap="round" />
        <g className="lantern__tassel">
          <circle cx="50" cy="137" r="7" fill="#ffd54a" stroke="#7a4a00" strokeWidth="1" />
          <path d="M45 143L40 160M50 144V161M55 143L60 160" stroke={passed ? '#6b6f9c' : '#e2364f'} strokeWidth="4" strokeLinecap="round" />
        </g>
        {passed && <path d="M32 76L45 90L70 60" fill="none" stroke="#c7cbf0" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />}
      </svg>
      {!passed && <span className="lantern__label">{label}</span>}
    </div>
  );
}
