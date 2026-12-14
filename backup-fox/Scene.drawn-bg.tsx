import type { CSSProperties, ReactNode } from 'react';
import { TOTAL_STEPS, lanternKind } from '../game/config';
import { formatMultiplier } from '../game/format';
import type { Pose } from '../game/useGame';
import { Hero } from './Hero';
import { Lantern, LanternDefs } from './Lantern';
import { Arch, Cabin, Cloud, House, Moon, Ridge } from './Scenery';

interface SceneProps {
  step: number; // hops made
  pose: Pose;
  multiplier: (k: number) => number; // in hundredths
  children?: ReactNode; // overlays: header, banner, wheel
}

const STEPS = Array.from({ length: TOTAL_STEPS }, (_, i) => i + 1);
const CLOUDS = [1, 6.5, 12, 17.5];
const HOUSES = [2.4, 5, 8.8, 11.2, 15, 18.4, 21];
const FLIES = Array.from({ length: 18 }, (_, i) => i);

export function Scene({ step, pose, multiplier, children }: SceneProps) {
  // The traveller leaves the cabin once, then the camera follows them along the bridge.
  const style = { '--step': Math.max(step - 1, 0), '--slot': Math.min(step, 1) } as CSSProperties;

  return (
    <div className="scene" style={style}>
      <LanternDefs />
      <div className="sky" aria-hidden="true">
        <div className="sky__moon"><Moon /></div>
        <div className="layer layer--clouds">
          {CLOUDS.map((x) => (
            <div key={x} className="cloud" style={{ left: `calc(var(--pitch) * ${x})`, top: `${14 + (x % 4) * 6}%` }}>
              <Cloud />
            </div>
          ))}
        </div>
        <div className="layer layer--far"><Ridge color="#8d3f86" /></div>
        <div className="layer layer--mid"><Ridge color="#552a70" /></div>
        <div className="layer layer--town">
          {HOUSES.map((x, i) => (
            <div key={x} className={`house house--${i % 2}`} style={{ left: `calc(var(--pitch) * ${x})` }}>
              <House />
            </div>
          ))}
        </div>
      </div>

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
