import type { CSSProperties, ReactNode } from 'react';
import { MULTIPLIERS, TOTAL_EGGS, eggKind } from '../game/config';
import { formatMultiplier } from '../game/format';
import type { Phase, Pose } from '../game/useCrazyCock';
import { Egg, type EggState } from './Egg';
import { Rooster } from './Rooster';
import { Cloud, Gate, Hut, Palm, Sun, Swirl, WagonWheel } from './Scenery';

interface SceneProps {
  step: number; // eggs passed
  pose: Pose;
  phase: Phase;
  trap: number | null; // revealed trap slot after a round, else null
  children?: ReactNode; // overlays: header, banner, wheel
}

const EGGS = Array.from({ length: TOTAL_EGGS }, (_, i) => i + 1);
const PALMS = [0.4, 4.6, 9, 13.6, 18, 22.5];
const CLOUDS = [2.5, 8.5, 15, 21];
const WHEELS = [4, 12, 20];

export function Scene({ step, pose, phase, trap, children }: SceneProps) {
  // The rooster hops off the hut once, then the camera follows him along the road.
  const style = {
    '--step': Math.max(step - 1, 0),
    '--slot': Math.min(step, 1),
  } as CSSProperties;
  const busted = phase === 'over' && pose === 'hurt';

  return (
    <div className="scene" style={style}>
      <div className="sky" aria-hidden="true">
        <div className="sky__sun"><Sun /></div>
        <div className="sky__swirl"><Swirl /></div>
        <div className="parallax parallax--far">
          {CLOUDS.map((x) => (
            <div key={x} className="cloud" style={{ left: `calc(var(--pitch) * ${x})`, top: `${8 + (x % 3) * 7}%` }}>
              <Cloud />
            </div>
          ))}
        </div>
        <div className="parallax parallax--near">
          {PALMS.map((x, i) => (
            <div key={x} className={`palm palm--${i % 2}`} style={{ left: `calc(var(--pitch) * ${x})` }}>
              <Palm />
            </div>
          ))}
        </div>
      </div>

      <div className="grass" aria-hidden="true" />

      <div className="track">
        <div className="fence" aria-hidden="true" />
        <div className="hut" aria-hidden="true"><Hut /></div>
        {WHEELS.map((k) => (
          <div key={k} className="wagon" style={{ left: `calc(var(--pitch) * ${k + 0.7})` }} aria-hidden="true">
            <WagonWheel />
          </div>
        ))}
        {EGGS.map((k) => {
          const state: EggState = k < step ? 'passed' : k === step ? 'current' : 'ahead';
          return (
            <Egg
              key={k}
              k={k}
              kind={eggKind(k)}
              state={state}
              label={formatMultiplier(MULTIPLIERS[k])}
              cracked={busted && k === step}
              trap={trap === k && !(busted && k === step)}
            />
          );
        })}
        <div className="gate" aria-hidden="true"><Gate /></div>
      </div>

      <Rooster pose={pose} />
      {children}
    </div>
  );
}
