import { useEffect, useRef, useState } from 'react';
import { WHEEL, type WheelKind } from '../game/config';
import type { WheelSpin } from '../game/useCrazyCock';
import { FastForwardIcon, WheelGlyph } from './Icons';

const SEG = 360 / WHEEL.length;
const R = 88;

const polar = (deg: number, r: number) => {
  const a = (deg * Math.PI) / 180;
  return [r * Math.sin(a), -r * Math.cos(a)] as const;
};

function wedge(i: number): string {
  const [x0, y0] = polar(i * SEG - SEG / 2, R);
  const [x1, y1] = polar(i * SEG + SEG / 2, R);
  return `M0 0L${x0.toFixed(2)} ${y0.toFixed(2)}A${R} ${R} 0 0 1 ${x1.toFixed(2)} ${y1.toFixed(2)}Z`;
}

const FILL: Record<WheelKind, [string, string]> = {
  heart: ['#b5161f', '#9d111a'],
  lightning: ['#f28a1b', '#f28a1b'],
  snowflake: ['#2f8fd8', '#2f8fd8'],
  sword: ['#1fb3a3', '#1fb3a3'],
  redo: ['#f6a51e', '#f6a51e'],
  bonus: ['#f7c51f', '#f7c51f'],
};

const norm = (d: number) => ((d % 360) + 360) % 360;

interface Props {
  spin: WheelSpin;
  note: string | null;
  durationMs: number;
  onLanded: (key: number, index: number) => void;
}

export function BonusWheel({ spin, note, durationMs, onLanded }: Props) {
  const [rotation, setRotation] = useState(0);
  const [landed, setLanded] = useState(false);
  const rotRef = useRef(0);
  const finishRef = useRef<() => void>(() => undefined);

  useEffect(() => {
    let raf = 0;
    let done = false;
    const start = norm(rotRef.current);
    const jitter = (Math.random() - 0.5) * 20; // lands slightly off-centre, like a real wheel
    const end = start + 360 * 5 + norm(-spin.target * SEG + jitter - start);
    const t0 = performance.now();
    setLanded(false);

    const finish = () => {
      if (done) return;
      done = true;
      cancelAnimationFrame(raf);
      rotRef.current = end;
      setRotation(end);
      setLanded(true);
      onLanded(spin.key, spin.target);
    };
    finishRef.current = finish;

    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / durationMs);
      const eased = 1 - Math.pow(1 - p, 3);
      const r = start + (end - start) * eased;
      rotRef.current = r;
      setRotation(r);
      if (p < 1) raf = requestAnimationFrame(tick);
      else finish();
    };
    raf = requestAnimationFrame(tick);
    return () => {
      done = true;
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [spin.key]);

  return (
    <div className="wheel-overlay">
      <div className="wheel">
        <svg viewBox="-112 -126 224 238" role="img" aria-label="Bonus wheel">
          <defs>
            <radialGradient id="hub" cx=".4" cy=".35" r=".8">
              <stop offset="0" stopColor="#9a5a24" />
              <stop offset="1" stopColor="#4a2610" />
            </radialGradient>
          </defs>
          <circle r="104" fill="#5b3210" />
          <g transform={`rotate(${rotation})`}>
            {WHEEL.map((s, i) => {
              const [a, b] = FILL[s.kind];
              const win = landed && i === spin.target;
              return (
                <g key={i} className={`wheel__seg${win ? ' is-win' : ''}${landed && !win ? ' is-dim' : ''}`}>
                  <path d={wedge(i)} fill={i % 2 ? a : b} stroke="#6b3a14" strokeWidth="1.2" />
                  <g transform={`rotate(${i * SEG}) translate(0 -60)`}>
                    {s.kind === 'bonus' ? (
                      <text
                        transform="rotate(90)"
                        textAnchor="middle"
                        dominantBaseline="central"
                        fontFamily="'Lilita One', Impact, sans-serif"
                        fontSize="17"
                        fill="#fff"
                        stroke="#a45f00"
                        strokeWidth="3"
                        paintOrder="stroke"
                      >
                        BONUS
                      </text>
                    ) : (
                      <WheelGlyph kind={s.kind} />
                    )}
                  </g>
                </g>
              );
            })}
            <circle r="97" fill="none" stroke="#a8641f" strokeWidth="12" />
            <circle r="97" fill="none" stroke="#d9923a" strokeWidth="2" strokeDasharray="1 0" opacity=".7" />
            {WHEEL.map((_, i) => {
              const [x, y] = polar(i * SEG + SEG / 2, 97);
              return <circle key={i} cx={x} cy={y} r="3.4" fill="#f5d27a" stroke="#7a5310" strokeWidth="1" />;
            })}
          </g>
          <circle r="25" fill="url(#hub)" stroke="#c98a3a" strokeWidth="3" />
          <path d="M-13-118H13V-104L0-88L-13-104Z" fill="#c07a22" stroke="#5b3210" strokeWidth="3" strokeLinejoin="round" />
          <circle cy="-110" r="3.4" fill="#f5d27a" />
        </svg>
        {!landed && (
          <button className="wheel__skip" onClick={() => finishRef.current()} aria-label="Skip the spin">
            <FastForwardIcon />
          </button>
        )}
        {note && <div className="wheel__note" role="status">{note}</div>}
      </div>
    </div>
  );
}
