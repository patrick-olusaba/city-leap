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
  heart: ['#35c4ff', '#1452c8'],
  bonus: ['#ffe14d', '#f09000'],
  storm: ['#f0506a', '#8e1634'],
  frost: ['#d93d63', '#741033'],
  blade: ['#f0506a', '#8e1634'],
  flame: ['#d93d63', '#741033'],
};

/** One word under each symbol; the BONUS slice is already a word. */
const WORD: Partial<Record<WheelKind, string>> = { heart: 'SAFE', flame: 'FIRE', blade: 'SWORD', frost: 'ICE', storm: 'SHOCK' };

/** Also used, unlabelled and still, as the illustration in How to play. */
export function WheelArt({ rotation = 0, winner }: { rotation?: number; winner?: number }) {
  return (
    <svg viewBox="-116 -130 232 248" role="img" aria-label="Bonus wheel">
      <defs>
        {(Object.keys(FILL) as WheelKind[]).map((k) => (
          <radialGradient key={k} id={`seg-${k}`} gradientUnits="userSpaceOnUse" cx="0" cy="0" r={R}>
            <stop offset=".25" stopColor={FILL[k][1]} />
            <stop offset=".9" stopColor={FILL[k][0]} />
          </radialGradient>
        ))}
        <linearGradient id="rim" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".45" stopColor="#9fb4d4" />
          <stop offset=".6" stopColor="#e8f1ff" />
          <stop offset="1" stopColor="#5b6f96" />
        </linearGradient>
      </defs>
      <circle r="113" fill="#35d4ff" opacity=".35" />
      <circle r="110" fill="#0b1b45" />
      <circle r="107" fill="url(#rim)" />
      <g transform={`rotate(${rotation})`}>
        {WHEEL.map((kind, i) => (
          <g key={i} className={`wheel__seg${winner === undefined ? '' : i === winner ? ' is-win' : ' is-dim'}`}>
            <path d={wedge(i)} fill={`url(#seg-${kind})`} stroke="#e8f1ff" strokeWidth="1.8" />
            <g transform={`rotate(${i * SEG}) translate(0 -70)`}>
              <WheelGlyph kind={kind} />
              {WORD[kind] && (
                <text y="24" textAnchor="middle" fontFamily="var(--font-logo)" fontSize="9" fill="#fff" stroke="#0b1b45" strokeWidth="2.6" paintOrder="stroke">{WORD[kind]}</text>
              )}
            </g>
          </g>
        ))}
      </g>
      <circle r="98.5" fill="none" stroke="#0f2257" strokeWidth="11" />
      {Array.from({ length: 20 }, (_, i) => (
        <path key={i} className={`wheel__bulb${i % 2 ? ' wheel__bulb--odd' : ''}`} d={`M${polar(i * 18, 98.5)}h.01`} strokeLinecap="round" strokeWidth="6.5" />
      ))}
      <circle r="29" fill="url(#rim)" stroke="#0b1b45" strokeWidth="3" />
      <circle r="21" fill="#0f2f8a" stroke="#35d4ff" strokeWidth="2.5" />
      <path d="M-15-126H15L11-106L0-88L-11-106Z" fill="#ffc21f" stroke="#0b1b45" strokeWidth="3.5" strokeLinejoin="round" />
      <circle cy="-113" r="5" fill="#fff" stroke="#0b1b45" strokeWidth="2" />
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
