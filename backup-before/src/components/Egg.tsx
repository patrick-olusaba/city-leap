import { useId } from 'react';
import type { EggKind } from '../game/config';

export type EggState = 'passed' | 'current' | 'ahead';

const EGG_PATH = 'M40 4C58 4 74 38 74 64C74 84 58 96 40 96C22 96 6 84 6 64C6 38 22 4 40 4Z';

interface EggProps {
  k: number; // 1-based position on the road
  kind: EggKind;
  state: EggState;
  label: string;
  cracked: boolean; // the rooster just hit the trap here
  trap: boolean; // trap revealed at the end of the round
}

export function Egg({ k, kind, state, label, cracked, trap }: EggProps) {
  const uid = useId().replace(/:/g, '');
  const clip = `clip-${uid}`;
  const grad = `grad-${uid}`;
  const passed = state === 'passed';

  const stops: Record<EggKind | 'passed' | 'trap', [string, string][]> = {
    plain: [['0', '#ffffff'], ['1', '#e9e6df']],
    rainbow: [['0', '#e8344a'], ['.34', '#f5a21a'], ['.62', '#f2e23a'], ['1', '#46c04e']],
    golden: [['0', '#fff08a'], ['.5', '#ffd23a'], ['1', '#f0a000']],
    passed: [['0', '#d9e8f0'], ['1', '#a9c3d4']],
    trap: [['0', '#9bd17a'], ['1', '#5a8f3a']],
  };
  const fill = trap ? 'trap' : passed ? 'passed' : kind;

  return (
    <div
      className={`egg egg--${kind} egg--${state}${cracked ? ' egg--cracked' : ''}${trap ? ' egg--trap' : ''}`}
      style={{ ['--k' as string]: k }}
    >
      <svg className="egg__svg" viewBox="0 0 80 108" aria-hidden="true">
        <defs>
          <clipPath id={clip}>
            <path d={EGG_PATH} />
          </clipPath>
          <linearGradient id={grad} x1="0" y1="0" x2="0" y2="1">
            {stops[fill].map(([offset, color]) => (
              <stop key={offset} offset={offset} stopColor={color} />
            ))}
          </linearGradient>
        </defs>
        {/* straw nest */}
        <ellipse cx="40" cy="98" rx="38" ry="9" fill="#d9a441" />
        <path d="M4 98l8-4M16 102l8-6M30 104l6-8M46 104l-4-8M60 102l-8-6M74 98l-8-4" stroke="#a8761f" strokeWidth="2" strokeLinecap="round" />
        <path d={EGG_PATH} fill={`url(#${grad})`} stroke={passed ? '#8fb0c6' : '#d4cfc3'} strokeWidth="1.5" />
        {(kind === 'plain' || kind === 'golden') && !passed && !trap && (
          <g clipPath={`url(#${clip})`}>
            <path
              d="M0 24L10 38L20 24L30 38L40 24L50 38L60 24L70 38L80 24V12H0Z"
              fill={kind === 'golden' ? '#fff6c0' : '#f4a428'}
            />
          </g>
        )}
        {passed && (
          <path d="M24 60L36 72L58 46" stroke="#f4fbff" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        )}
        {trap && (
          <path d="M26 42L54 74M54 42L26 74" stroke="#2a4a16" strokeWidth="7" strokeLinecap="round" />
        )}
        {cracked && (
          <path d="M20 34L32 46L26 56L40 66L34 78L48 86" stroke="#3a1a0a" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        )}
        {kind === 'golden' && !passed && (
          <g fill="#fff" opacity=".9">
            <path d="M12 20l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" />
            <path d="M66 12l1.5 3.5 3.5 1.5-3.5 1.5-1.5 3.5-1.5-3.5-3.5-1.5 3.5-1.5z" />
          </g>
        )}
      </svg>
      {!passed && !trap && <span className="egg__label">{label}</span>}
    </div>
  );
}
