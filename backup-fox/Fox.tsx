import type { Pose } from '../game/useGame';

const INK = '#3b160f';

/** The fox, facing right, in a festival scarf. Poses are animated in scene.css. */
export function Fox({ pose }: { pose: Pose }) {
  const out = pose !== 'idle' && pose !== 'hop' && pose !== 'cheer';
  return (
    <div className={`fox fox--${pose}`}>
      <div className="fox__shadow" />
      <svg className="fox__svg" viewBox="0 0 220 220" aria-hidden="true">
        <defs>
          <linearGradient id="fur" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffa23c" />
            <stop offset=".6" stopColor="#f06a1d" />
            <stop offset="1" stopColor="#c4430f" />
          </linearGradient>
          <linearGradient id="cream" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fffdf6" />
            <stop offset="1" stopColor="#ffdcae" />
          </linearGradient>
          <linearGradient id="scarf" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#3fe0c5" />
            <stop offset="1" stopColor="#0e7f86" />
          </linearGradient>
        </defs>
        <g stroke={INK} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
          <g className="fox__tail">
            <path d="M84 162C40 196 2 168 4 122C6 90 22 76 18 46C44 56 64 80 58 108C54 128 66 138 92 132Z" fill="url(#fur)" />
            <path d="M18 46C44 56 64 80 58 108C52 98 46 104 42 92C36 100 28 92 22 100C12 90 26 72 18 46Z" fill="url(#cream)" />
            <path d="M18 128C24 150 44 164 66 160" fill="none" stroke="#ffc06a" strokeWidth="5" />
          </g>
          {/* far legs */}
          <path d="M92 164L86 200H102L108 170ZM142 162L146 198H162L158 158Z" fill="#8f3410" />
          {/* body */}
          <path d="M72 150C72 120 100 108 132 112C164 112 180 136 170 162C160 184 130 188 104 184C82 180 72 170 72 150Z" fill="url(#fur)" />
          <path d="M140 126C170 136 172 170 144 182C128 168 126 140 140 126Z" fill="url(#cream)" />
          {/* near legs and paws */}
          <path d="M80 160C74 178 76 190 78 204H100C98 190 104 178 108 170ZM132 172L134 204H156C152 190 154 178 160 162Z" fill="url(#fur)" />
          <path d="M76 196C72 212 92 214 104 208C104 200 98 196 90 196ZM132 196C128 212 150 214 162 208C160 200 154 196 146 196Z" fill="#5a2413" />
          {/* ears */}
          <path d="M112 66L104 8C128 16 144 36 146 56ZM170 54L200 8C208 34 204 58 194 76Z" fill="url(#fur)" />
          <path d="M117 56L113 24C127 32 135 42 137 54ZM178 54L194 28C196 44 194 56 189 66Z" fill="#6b1f28" />
          {/* head */}
          <path d="M104 88C104 56 130 42 156 46C186 48 202 70 204 90L218 100C206 108 202 122 186 130C160 148 120 140 108 120L94 118C104 108 104 98 104 88Z" fill="url(#fur)" />
          <path d="M108 120L94 118C106 106 130 100 148 110C160 116 184 108 204 90L218 100C206 108 202 122 186 130C160 148 120 140 108 120Z" fill="url(#cream)" />
          <ellipse cx="216" cy="99" rx="8" ry="6.5" fill="#2a100c" />
          {/* scarf */}
          <path d="M106 122C126 144 164 148 186 130L184 146C164 166 126 162 104 138Z" fill="url(#scarf)" />
          <path d="M114 142L84 176L102 172L106 190L134 154Z" fill="url(#scarf)" />
          <circle cx="126" cy="150" r="9" fill="#ffd54a" />
        </g>
        {/* face */}
        {out ? (
          <path d="M142 74l18 18M160 74l-18 18M174 76l14 14M188 76l-14 14" stroke={INK} strokeWidth="5" strokeLinecap="round" />
        ) : (
          <g>
            <ellipse cx="151" cy="82" rx="14" ry="17" fill="#fff" stroke={INK} strokeWidth="3.5" />
            <ellipse cx="180" cy="82" rx="11" ry="15" fill="#fff" stroke={INK} strokeWidth="3.5" />
            <g fill="#2a100c">
              <ellipse cx="155" cy="85" rx="8" ry="10.5" />
              <ellipse cx="183" cy="85" rx="6.5" ry="9.5" />
            </g>
            <g fill="#fff">
              <circle cx="158" cy="80" r="3.4" />
              <circle cx="185.5" cy="80.5" r="2.8" />
            </g>
          </g>
        )}
        <path d="M136 62Q150 54 164 64M174 62Q184 57 192 66" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />
        <path d="M168 122Q186 124 200 110" fill="none" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
        <ellipse cx="140" cy="108" rx="10" ry="6" fill="#ff5d5d" opacity=".4" />
      </svg>
    </div>
  );
}
