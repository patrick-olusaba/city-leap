import run from '../assets/runner.webp';
import still from '../assets/runner-still.webp';
import type { Pose } from '../game/useGame';

/** The runner, facing right: a cut-out video loop. Poses are animated in scene.css. */
export function Hero({ pose }: { pose: Pose }) {
  const running = pose === 'hop' || pose === 'cheer';
  return (
    <div className={`hero hero--${pose}`}>
      <div className="hero__shadow" />
      <img className="hero__img" src={running ? run : still} alt="" />
    </div>
  );
}
