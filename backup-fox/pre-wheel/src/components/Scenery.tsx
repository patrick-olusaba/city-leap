/** Festival-dusk backdrop pieces. */

export function Moon() {
  return (
    <svg viewBox="-60 -60 120 120" aria-hidden="true">
      <circle r="58" fill="#fff0c2" opacity=".12" />
      <circle r="46" fill="#fff0c2" opacity=".2" />
      <circle r="35" fill="#fff6d6" />
      <g fill="#f4dfa6">
        <circle cx="-12" cy="-9" r="8" />
        <circle cx="13" cy="7" r="11" />
        <circle cx="-8" cy="17" r="5" />
      </g>
    </svg>
  );
}

export function Cloud() {
  return (
    <svg viewBox="0 0 200 70" aria-hidden="true">
      <path d="M8 60C4 42 28 36 40 42C42 18 80 10 96 32C108 8 152 14 154 40C178 30 200 44 192 60Z" fill="#ffb6a0" />
    </svg>
  );
}

/** Mountain ridge, stretched to the layer width. */
export function Ridge({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 1200 200" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 200V120L90 60L170 118L280 30L390 124L470 84L560 130L690 44L790 120L880 72L990 128L1090 52L1200 116V200Z" fill={color} />
    </svg>
  );
}

export function House() {
  return (
    <svg viewBox="0 0 160 150" aria-hidden="true">
      <rect x="28" y="66" width="104" height="84" fill="#3c1f52" />
      <path d="M4 74Q48 58 80 18Q112 58 156 74L144 84Q110 74 80 46Q50 74 16 84Z" fill="#59285f" />
      <g fill="#ffcf5c">
        <rect x="42" y="90" width="24" height="26" rx="3" />
        <rect x="94" y="90" width="24" height="26" rx="3" />
      </g>
      <path d="M54 90v26M42 103h24M106 90v26M94 103h24" stroke="#3c1f52" strokeWidth="3" />
    </svg>
  );
}

export function Cabin() {
  return (
    <svg viewBox="0 0 200 250" aria-hidden="true">
      <g stroke="#2d0f12" strokeWidth="4" strokeLinejoin="round">
        <rect x="24" y="108" width="152" height="142" fill="#a8432f" />
        <path d="M24 140H176M24 176H176M24 212H176" stroke="#7c2a20" />
        <path d="M58 250V168Q100 120 142 168V250Z" fill="#2b1028" />
        <path d="M72 250V176Q100 146 128 176V250Z" fill="#ffb74a" opacity=".35" stroke="none" />
        <path d="M0 118Q58 92 100 20Q142 92 200 118L184 136Q136 118 100 66Q64 118 16 136Z" fill="#1f8a86" />
        <path d="M16 136Q64 118 100 66Q136 118 184 136" fill="none" stroke="#ffd54a" />
        <circle cx="100" cy="20" r="9" fill="#ffd54a" />
        <circle cx="100" cy="106" r="17" fill="#ffe08a" />
      </g>
      <path d="M100 89v34M83 106h34" stroke="#2d0f12" strokeWidth="3" />
    </svg>
  );
}

export function Arch() {
  return (
    <svg viewBox="0 0 200 280" aria-hidden="true">
      <g stroke="#3a0d12" strokeWidth="4" strokeLinejoin="round">
        <path d="M38 52H62V280H38ZM138 52H162V280H138Z" fill="#d63a3f" />
        <path d="M4 14Q100 52 196 14L188 46Q100 74 12 46Z" fill="#e8474a" />
        <path d="M22 86H178V104H22Z" fill="#c22f38" />
        <path d="M84 60H116V88H84Z" fill="#ffd54a" />
        <path d="M32 262H68V280H32ZM132 262H168V280H132Z" fill="#2b1028" />
      </g>
    </svg>
  );
}
