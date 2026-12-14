import type { LanternKind } from '../game/config';

interface Props {
  k: number; // 1-based position
  kind: LanternKind;
  passed: boolean;
  next: boolean; // the one the traveller hops to next
  falling: boolean; // the trap: it drops on the traveller
  label: string;
}

type Tone = LanternKind | 'passed';
/** [neon rim, glass centre] */
const TONES: Record<Tone, [string, string]> = {
  plain: ['#35d4ff', '#1767d8'],
  festival: ['#ff6ff0', '#7a2bd1'],
  golden: ['#ffe566', '#d98200'],
  passed: ['#9aa6bd', '#46506a'],
};

/** Gradients shared by every lantern; render once. */
export function LanternDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <defs>
        {(Object.keys(TONES) as Tone[]).map((t) => (
          <linearGradient key={t} id={`lantern-${t}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={TONES[t][1]} />
            <stop offset="1" stopColor="#081a4a" />
          </linearGradient>
        ))}
        <linearGradient id="lantern-cap" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#4b5566" />
          <stop offset=".45" stopColor="#e9f1fa" />
          <stop offset="1" stopColor="#3a4252" />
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
        <path d="M50 0V20" stroke="#dfe7f2" strokeWidth="3" />
        {/* chrome frame with chamfered corners, like the barrier in the backdrop */}
        <path d="M24 24H76L97 45V105L76 126H24L3 105V45Z" fill="url(#lantern-cap)" stroke="#1b2c55" strokeWidth="2" />
        <path d="M28 32H72L89 49V101L72 118H28L11 101V49Z" fill={`url(#lantern-${tone})`} stroke="#0b1b45" strokeWidth="2" />
        <path d="M29 37H71L80 46H20Z" fill="#fff" fillOpacity=".3" />
        <rect x="24" y="106" width="52" height="6" rx="3" fill={TONES[tone][0]} />
        <g fill={passed ? '#8a93a8' : '#ffc21f'} stroke="#7a4d00" strokeWidth="1">
          <path d="M3 45L24 24H34L3 55Z" />
          <path d="M97 105L76 126H66L97 95Z" />
        </g>
        <rect x="34" y="14" width="32" height="11" rx="3" fill="url(#lantern-cap)" stroke="#1b2c55" strokeWidth="1.5" />
        <rect x="30" y="131" width="40" height="5" rx="2.5" fill={TONES[tone][0]} />
        {passed && <path d="M32 76L45 90L70 60" fill="none" stroke="#c7d2ea" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />}
      </svg>
      {!passed && <span className="lantern__label">{label}</span>}
    </div>
  );
}
