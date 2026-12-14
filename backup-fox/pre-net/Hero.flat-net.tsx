import type { CSSProperties } from 'react';
import run from '../assets/runner.webp';
import still from '../assets/runner-still.webp';
import type { Pose } from '../game/useGame';

const bits = (n: number) => Array.from({ length: n }, (_, i) => <i key={i} style={{ '--i': i } as CSSProperties} />);

/** What happens to the runner on the trap or a losing wheel slice. All drawn in scene.css. */
function Effect({ pose }: { pose: Pose }) {
  if (pose === 'crush') {
    return (
      <div className="fx fx--net">
        <svg viewBox="0 0 200 200" preserveAspectRatio="none">
          <defs>
            <pattern id="mesh" width="20" height="20" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <path d="M0 0H20M0 0V20" stroke="#f3e2b8" strokeWidth="4" />
            </pattern>
          </defs>
          <path d="M100 8C160 14 184 90 192 196H8C16 90 40 14 100 8Z" fill="url(#mesh)" stroke="#8a6a35" strokeWidth="6" strokeLinejoin="round" />
          {/* weights along the hem, rope from the top */}
          <path d="M100 8V-200" stroke="#8a6a35" strokeWidth="5" />
          {[14, 57, 100, 143, 186].map((x) => <circle key={x} cx={x} cy="194" r="7" fill="#4b5566" stroke="#1b2c55" strokeWidth="3" />)}
        </svg>
      </div>
    );
  }
  if (pose === 'flame') return <div className="fx fx--flame">{bits(9)}<div className="fx__smoke">{bits(5)}</div></div>;
  if (pose === 'frost') return <div className="fx fx--frost"><div className="fx__ice" />{bits(12)}</div>;
  if (pose === 'blade') {
    return (
      <div className="fx fx--blade">
        <svg className="fx__sword" viewBox="0 0 40 160">
          <path d="M20 0L30 22V112H10V22Z" fill="#eef4ff" stroke="#3b4a6b" strokeWidth="3" />
          <path d="M20 8V110" stroke="#9fb4d4" strokeWidth="3" />
          <path d="M0 112H40V122H0Z" fill="#ffc21f" stroke="#7a4d00" strokeWidth="2" />
          <path d="M15 122H25V150H15Z" fill="#5a2413" />
          <circle cx="20" cy="153" r="6" fill="#ffc21f" />
        </svg>
        <div className="fx__slash" />
      </div>
    );
  }
  if (pose === 'storm') {
    return (
      <div className="fx fx--storm">
        <svg viewBox="0 0 60 300" preserveAspectRatio="none">
          <path d="M34 0L8 130H28L14 300L56 108H32L50 0Z" fill="#fff6a8" stroke="#ffd21f" strokeWidth="3" />
        </svg>
      </div>
    );
  }
  return null;
}

/** The runner, facing right: a cut-out video loop. Poses are animated in scene.css. */
export function Hero({ pose }: { pose: Pose }) {
  const running = pose === 'hop' || pose === 'cheer';
  return (
    <div className={`hero hero--${pose}`}>
      <div className="hero__shadow" />
      <img className="hero__img" src={running ? run : still} alt="" />
      {/* the sword cuts her in two: a second copy supplies the other half */}
      {pose === 'blade' && <img className="hero__img hero__img--top" src={still} alt="" />}
      <Effect pose={pose} />
    </div>
  );
}
