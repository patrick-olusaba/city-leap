import type { Pose } from '../game/useGame';

const INK = '#3b160f';
const SKIN = '#c9855a';

/** A limb: ink outline under a coloured stroke. */
function Limb({ d, color, width }: { d: string; color: string; width: number }) {
  return (
    <>
      <path d={d} stroke={INK} strokeWidth={width + 7} />
      <path d={d} stroke={color} strokeWidth={width} />
    </>
  );
}

function Leg({ side, color }: { side: 'near' | 'far'; color: string }) {
  return (
    <g className={`hero__leg hero__leg--${side}`}>
      <Limb d="M110 144L112 172L108 198" color={color} width={17} />
      <path d="M97 196H118Q132 198 132 208H97Z" fill="#5a2413" stroke={INK} strokeWidth="4" />
    </g>
  );
}

function Arm({ side, color }: { side: 'near' | 'far'; color: string }) {
  return (
    <g className={`hero__arm hero__arm--${side}`}>
      <Limb d="M110 100L108 124L120 142" color={color} width={13} />
      <circle cx="122" cy="145" r="8" fill={SKIN} stroke={INK} strokeWidth="4" />
    </g>
  );
}

/** A lantern-festival traveller, facing right. Poses are animated in scene.css. */
export function Hero({ pose }: { pose: Pose }) {
  const out = pose !== 'idle' && pose !== 'hop' && pose !== 'cheer';
  return (
    <div className={`hero hero--${pose}`}>
      <div className="hero__shadow" />
      <svg className="hero__svg" viewBox="0 0 220 220" aria-hidden="true">
        <g fill="none" strokeLinejoin="round" strokeLinecap="round">
          <Arm side="far" color="#a03a12" />
          <Leg side="far" color="#1d3f63" />
          <Leg side="near" color="#2c5d8f" />
          {/* backpack, coat, belt */}
          <rect x="70" y="98" width="30" height="46" rx="12" fill="#7a4a21" stroke={INK} strokeWidth="4" />
          <path d="M92 98Q112 86 132 98L140 152Q112 164 86 152Z" fill="#f06a1d" stroke={INK} strokeWidth="4" />
          <path d="M89 140Q113 150 138 140" stroke="#ffd54a" strokeWidth="7" />
          {/* head */}
          <circle cx="116" cy="58" r="34" fill={SKIN} stroke={INK} strokeWidth="4" />
          <path d="M84 70C68 36 90 14 118 16C146 16 158 34 152 48C136 36 116 38 104 46C104 60 96 70 84 70Z" fill="#2a100c" stroke={INK} strokeWidth="4" />
          <path d="M86 36Q118 18 152 40" stroke="#3fe0c5" strokeWidth="9" />
          {out ? (
            <path d="M120 54l12 12M132 54l-12 12M139 54l10 10M149 54l-10 10" stroke={INK} strokeWidth="4" />
          ) : (
            <g fill={INK}>
              <ellipse cx="128" cy="60" rx="4.5" ry="6.5" />
              <ellipse cx="145" cy="60" rx="3.5" ry="6" />
            </g>
          )}
          <path d={out ? 'M124 80Q134 72 144 80' : 'M122 75Q134 86 146 73'} stroke={INK} strokeWidth="3.5" />
          {/* scarf */}
          <path d="M94 90Q116 104 138 90L136 102Q116 114 94 102ZM96 98L68 122L84 120L86 132L104 106Z" fill="#14a39a" stroke={INK} strokeWidth="4" />
          <Arm side="near" color="#f06a1d" />
        </g>
      </svg>
    </div>
  );
}
