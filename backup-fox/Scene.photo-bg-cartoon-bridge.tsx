import type { CSSProperties, ReactNode } from 'react';
import { TOTAL_STEPS, lanternKind } from '../game/config';
import { formatMultiplier } from '../game/format';
import type { Pose } from '../game/useGame';
import { Hero } from './Hero';
import { Lantern, LanternDefs } from './Lantern';
import { Arch, Cabin } from './Scenery';

interface SceneProps {
  step: number; // hops made
  pose: Pose;
  multiplier: (k: number) => number; // in hundredths
  children?: ReactNode; // overlays: header, banner, wheel
}

const STEPS = Array.from({ length: TOTAL_STEPS }, (_, i) => i + 1);
const FLIES = Array.from({ length: 18 }, (_, i) => i);

export function Scene({ step, pose, multiplier, children }: SceneProps) {
  // The traveller leaves the cabin once, then the camera follows them along the bridge.
  const style = { '--step': Math.max(step - 1, 0), '--slot': Math.min(step, 1) } as CSSProperties;

  return (
    <div className="scene" style={style}>
      <LanternDefs />
      <div className="water" aria-hidden="true" />

      <div className="track">
        <div className="rope" aria-hidden="true" />
        <div className="posts" aria-hidden="true" />
        <div className="rail" aria-hidden="true" />
        <div className="bridge" aria-hidden="true" />
        <div className="cabin" aria-hidden="true"><Cabin /></div>
        {STEPS.map((k) => (
          <Lantern
            key={k}
            k={k}
            kind={lanternKind(k)}
            passed={k < step}
            next={k === step + 1}
            falling={pose === 'crush' && k === step}
            label={formatMultiplier(multiplier(k))}
          />
        ))}
        <div className="arch" aria-hidden="true"><Arch /></div>
      </div>

      <Hero pose={pose} />
      <div className="flies" aria-hidden="true">
        {FLIES.map((i) => (
          <i key={i} style={{ left: `${(i * 57) % 100}%`, top: `${30 + ((i * 31) % 55)}%`, animationDelay: `${-i * 0.7}s` }} />
        ))}
      </div>
      {children}
    </div>
  );
}
