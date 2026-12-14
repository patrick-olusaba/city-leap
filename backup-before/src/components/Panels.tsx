import { useEffect, type ReactNode } from 'react';
import { MAX_LIVES, TOTAL_EGGS, WHEEL, type WheelKind } from '../game/config';
import { formatMoney } from '../game/format';
import type { Game } from '../game/useCrazyCock';
import { GlyphIcon } from './Icons';

function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="modal" role="presentation" onClick={onClose}>
      <div className="modal__panel" role="dialog" aria-modal="true" aria-label={title} onClick={(e) => e.stopPropagation()}>
        <div className="modal__head">
          <h2>{title}</h2>
          <button className="modal__close" onClick={onClose} aria-label="Close">×</button>
        </div>
        <div className="modal__body">{children}</div>
      </div>
    </div>
  );
}

const UNIQUE_KINDS: WheelKind[] = ['heart', 'lightning', 'snowflake', 'sword', 'redo', 'bonus'];

export function HowToPlay({ onClose }: { onClose: () => void }) {
  return (
    <Modal title="How to play" onClose={onClose}>
      <ol className="rules">
        <li>Choose your bet and press <b>BET</b>. The rooster waits at the hut.</li>
        <li>Press <b>GO</b> to hop onto the next egg. Each egg pays more than the last, up to the golden egg at the end of the road ({TOTAL_EGGS} eggs).</li>
        <li>A hidden trap sits somewhere on the road. If the rooster lands on it, the bet is lost. <b>Cash Out</b> any time to keep bet × multiplier.</li>
        <li><b>Cash Out Half</b> banks half of your current win once per round; the rest of the bet keeps running.</li>
        <li><b>Fast Go</b> places the bet if needed and hops automatically until a rainbow egg, the trap or the golden egg.</li>
        <li>Rainbow eggs open the bonus wheel:</li>
      </ol>
      <ul className="wheel-legend">
        {UNIQUE_KINDS.map((kind) => {
          const s = WHEEL.find((w) => w.kind === kind);
          return (
            <li key={kind}>
              {kind === 'bonus' ? <span className="wheel-legend__bonus">BONUS</span> : <GlyphIcon kind={kind} className="wheel-legend__icon" />}
              <span><b>{s?.title}.</b> {s?.text}</span>
            </li>
          );
        })}
      </ul>
      <p className="fine">You can hold up to {MAX_LIVES} hearts. Every multiplier is 98% divided by the chance of surviving that far, so the long-run return is 98%. This is a demo with play money only.</p>
    </Modal>
  );
}

export function SettingsPanel({ g, onClose }: { g: Game; onClose: () => void }) {
  return (
    <Modal title="Settings" onClose={onClose}>
      <label className="setting">
        <span>Sound</span>
        <input type="checkbox" role="switch" checked={g.settings.sound} onChange={g.toggleSound} />
      </label>
      <label className="setting">
        <span>Quick animations</span>
        <input type="checkbox" role="switch" checked={g.settings.quick} onChange={g.toggleQuick} />
      </label>
      <div className="setting">
        <span>Balance: {formatMoney(g.balance, true)} $</span>
        <button className="btn btn--bar" disabled={g.phase !== 'idle'} onClick={g.resetBalance}>Reset to 10 000 000</button>
      </div>
    </Modal>
  );
}
