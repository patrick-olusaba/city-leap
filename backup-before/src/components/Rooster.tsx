import type { Pose } from '../game/useCrazyCock';

/** The rooster, drawn facing right. Pose is animated with CSS (see scene.css). */
export function Rooster({ pose }: { pose: Pose }) {
  const hurt = pose === 'hurt';
  return (
    <div className={`rooster rooster--${pose}`}>
      <svg className="rooster__svg" viewBox="0 0 170 200" aria-hidden="true">
        {/* tail plume */}
        <g transform="translate(50 120)">
          <path d="M0 0C-16-24-16-62 0-94C16-62 16-24 0 0Z" fill="#1d9a8c" transform="rotate(-68)" />
          <path d="M0 0C-16-24-16-62 0-94C16-62 16-24 0 0Z" fill="#2c6cb3" transform="rotate(-48)" />
          <path d="M0 0C-16-24-16-62 0-94C16-62 16-24 0 0Z" fill="#46b04c" transform="rotate(-28)" />
          <path d="M0 0C-16-24-16-62 0-94C16-62 16-24 0 0Z" fill="#f08c1f" transform="rotate(-8)" />
          <path d="M0 -12C-4-34-4-56 0-74" stroke="#ffffff55" strokeWidth="3" fill="none" transform="rotate(-48)" />
        </g>
        {/* legs */}
        <g stroke="#f2a516" strokeWidth="6" strokeLinecap="round" fill="none">
          <path d="M80 152V186M100 152V186" />
          <path d="M80 186l-12 6M80 186v8M80 186l12 6M100 186l-12 6M100 186v8M100 186l12 6" strokeWidth="4.5" />
        </g>
        {/* body */}
        <ellipse cx="90" cy="120" rx="42" ry="44" fill="#e0501a" />
        <path d="M98 82C130 92 134 132 106 160C86 152 80 112 98 82Z" fill="#f5a623" />
        <path d="M58 110C62 82 98 80 108 102C102 130 78 142 60 130Z" fill="#c43b12" />
        <path d="M64 114C72 98 94 94 102 106" stroke="#f3c06a" strokeWidth="5" strokeLinecap="round" fill="none" />
        {/* neck + head */}
        <path d="M94 88C94 62 110 48 126 48C134 62 130 86 120 102Z" fill="#f0a020" />
        <circle cx="124" cy="50" r="22" fill="#f4a31f" />
        {/* comb, beak, wattle */}
        <g fill="#d7263d">
          <circle cx="112" cy="27" r="8" />
          <circle cx="123" cy="22" r="9" />
          <circle cx="134" cy="27" r="8" />
          <ellipse cx="140" cy="70" rx="6" ry="10" />
        </g>
        <polygon points="142,44 164,52 143,60" fill="#ff9a1f" stroke="#c4660d" strokeWidth="1.5" strokeLinejoin="round" />
        {/* eye */}
        <circle cx="131" cy="43" r="7" fill="#fff" />
        {hurt ? (
          <path d="M127 39l8 8M135 39l-8 8" stroke="#1a1a1a" strokeWidth="2.6" strokeLinecap="round" />
        ) : (
          <>
            <circle cx="133" cy="43" r="3.6" fill="#1a1a1a" />
            <circle cx="134.2" cy="41.8" r="1.1" fill="#fff" />
          </>
        )}
        <path d="M123 34L139 38" stroke="#3a1a0a" strokeWidth="3" strokeLinecap="round" />
      </svg>
    </div>
  );
}
