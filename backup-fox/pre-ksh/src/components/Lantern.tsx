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
  plain: ['#ffc45c', '#7a4a12'],
  festival: ['#4df3ff', '#14607a'],
  golden: ['#ffe566', '#c98a00'],
  passed: ['#6d7890', '#242b3b'],
};

/** Gradients shared by every lantern; render once. */
export function LanternDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <defs>
        {(Object.keys(TONES) as Tone[]).map((t) => (
          <radialGradient key={t} id={`lantern-${t}`} cx=".5" cy=".5" r=".65">
            <stop offset="0" stopColor={TONES[t][1]} />
            <stop offset="1" stopColor="#0a1122" stopOpacity=".92" />
          </radialGradient>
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
        <path d="M50 0V20" stroke="#c3ccd6" strokeWidth="2" />
        <rect x="5" y="28" width="90" height="94" rx="30" fill={`url(#lantern-${tone})`} stroke={TONES[tone][0]} strokeWidth="4" />
        <rect x="12" y="35" width="76" height="80" rx="24" fill="none" stroke="#fff" strokeOpacity=".18" strokeWidth="1.5" />
        <path d="M17 62Q17 40 42 38" fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="4" strokeLinecap="round" />
        <g fill="url(#lantern-cap)">
          <rect x="31" y="18" width="38" height="12" rx="4" />
          <rect x="34" y="120" width="32" height="8" rx="4" />
        </g>
        <rect x="38" y="131" width="24" height="4" rx="2" fill={TONES[tone][0]} />
        {passed && <path d="M32 76L45 90L70 60" fill="none" stroke="#c7d2ea" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />}
      </svg>
      {!passed && <span className="lantern__label">{label}</span>}
    </div>
  );
}
