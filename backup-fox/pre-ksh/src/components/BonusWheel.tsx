import { useEffect, useRef, useState } from 'react';
import { WHEEL, type WheelKind } from '../game/config';
import type { WheelSpin } from '../game/useGame';
import { FastForwardIcon, SpinIcon, WheelGlyph } from './Icons';

const SEG = 360 / WHEEL.length;
const R = 92;

const polar = (deg: number, r: number) => {
  const a = (deg * Math.PI) / 180;
  return `${(r * Math.sin(a)).toFixed(2)} ${(-r * Math.cos(a)).toFixed(2)}`;
};
const wedge = (i: number) => `M0 0L${polar(i * SEG - SEG / 2, R)}A${R} ${R} 0 0 1 ${polar(i * SEG + SEG / 2, R)}Z`;

const FILL: Record<WheelKind, [string, string]> = {
  heart: ['#4a2a9a', '#2a1668'],
  bonus: ['#ffd23a', '#e88a00'],
  storm: ['#ff9a2a', '#d65c00'],
  frost: ['#3ab4ee', '#1768b8'],
  blade: ['#2cd0b4', '#0c8577'],
  flame: ['#ff5468', '#b81e3e'],
};

/** Also used, unlabelled and still, as the illustration in How to play. */
export function WheelArt({ rotation = 0, winner }: { rotation?: number; winner?: number }) {
  return (
    <svg viewBox="-116 -130 232 248" role="img" aria-label="Lantern wheel">
      <defs>
        {(Object.keys(FILL) as WheelKind[]).map((k) => (
          <radialGradient key={k} id={`seg-${k}`} gradientUnits="userSpaceOnUse" cx="0" cy="0" r={R}>
            <stop offset=".25" stopColor={FILL[k][1]} />
            <stop offset=".9" stopColor={FILL[k][0]} />
          </radialGradient>
        ))}
        <linearGradient id="rim" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffe9a0" />
          <stop offset=".5" stopColor="#d98a1f" />
          <stop offset="1" stopColor="#8a4a08" />
        </linearGradient>
      </defs>
      <circle r="111" fill="#2a0f3d" />
      <circle r="107" fill="url(#rim)" />
      <g transform={`rotate(${rotation})`}>
        {WHEEL.map((kind, i) => (
          <g key={i} className={`wheel__seg${winner === undefined ? '' : i === winner ? ' is-win' : ' is-dim'}`}>
            <path d={wedge(i)} fill={`url(#seg-${kind})`} stroke="#ffd76a" strokeWidth="1.6" />
            <g transform={`rotate(${i * SEG}) translate(0 -66)`}>
              <WheelGlyph kind={kind} />
            </g>
          </g>
        ))}
      </g>
      <circle r="98.5" fill="none" stroke="#5a1f4a" strokeWidth="11" />
      {Array.from({ length: 20 }, (_, i) => (
        <path key={i} className={`wheel__bulb${i % 2 ? ' wheel__bulb--odd' : ''}`} d={`M${polar(i * 18, 98.5)}h.01`} strokeLinecap="round" strokeWidth="6.5" />
      ))}
      <circle r="28" fill="url(#rim)" stroke="#2a0f3d" strokeWidth="3" />
      <circle r="21" fill="#3a1558" />
      <path d="M-15-126H15L11-106L0-88L-11-106Z" fill="url(#rim)" stroke="#2a0f3d" strokeWidth="3.5" strokeLinejoin="round" />
      <circle cy="-113" r="5" fill="#ff4d5e" stroke="#2a0f3d" strokeWidth="2" />
    </svg>
  );
}

interface Props {
  spin: WheelSpin;
  note: string | null;
  durationMs: number;
  onSpin: () => void;
  onLanded: (key: number) => void;
}

export function BonusWheel({ spin, note, durationMs, onSpin, onLanded }: Props) {
  const [rotation, setRotation] = useState(0);
  const [landed, setLanded] = useState(false);
  const skipRef = useRef<() => void>(() => undefined);

  useEffect(() => {
    if (!spin.spinning) return;
    let raf = 0;
    const jitter = (Math.random() - 0.5) * 20; // lands slightly off-centre, like a real wheel
    const end = 360 * 6 - spin.target * SEG + jitter;
    const t0 = performance.now();

    const finish = () => {
      cancelAnimationFrame(raf);
      skipRef.current = () => undefined;
      setRotation(end);
      setLanded(true);
      onLanded(spin.key);
    };
    skipRef.current = finish;

    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / durationMs);
      setRotation(end * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(tick);
      else finish();
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [spin.key, spin.spinning]);

  return (
    <div className="wheel-overlay">
      <div className="wheel">
        <WheelArt rotation={rotation} winner={landed ? spin.target : undefined} />
        {!landed && (
          <button
            className="wheel__hub"
            autoFocus
            onClick={() => (spin.spinning ? skipRef.current() : onSpin())}
            aria-label={spin.spinning ? 'Skip the spin' : 'Spin the wheel'}
          >
            {spin.spinning ? <FastForwardIcon /> : <SpinIcon />}
          </button>
        )}
        {note && <div className="wheel__note" role="status">{note}</div>}
      </div>
    </div>
  );
}
