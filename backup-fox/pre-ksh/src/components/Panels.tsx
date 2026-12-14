import { useEffect, useState, type ReactNode } from 'react';
import { HALF_FROM_STEP, MULTIPLIERS, TOTAL_STEPS, type WheelKind } from '../game/config';
import { formatMoney, formatMultiplier } from '../game/format';
import type { Game } from '../game/useGame';
import { WheelArt } from './BonusWheel';
import { GlyphIcon } from './Icons';
import { Lantern, LanternDefs } from './Lantern';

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

const HAZARDS: WheelKind[] = ['blade', 'storm', 'flame', 'frost'];

const PAGES = ['How to play', 'Bonus features', 'Cashing out'] as const;

export function HowToPlay({ onClose }: { onClose: () => void }) {
  const [page, setPage] = useState(0);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="help" role="dialog" aria-modal="true" aria-label={PAGES[page]}>
      <h2 className="help__title">{PAGES[page]}</h2>
      <button className="help__close" onClick={onClose} aria-label="Close" autoFocus>×</button>

      {page === 0 && (
        <div className="help__page">
          <LanternDefs />
          <div className="help__row">
            {[1, 2, 3].map((k) => (
              <Lantern key={k} k={k} kind="plain" passed={k === 1} next={false} falling={false} label={formatMultiplier(MULTIPLIERS[k])} />
            ))}
          </div>
          <p>Place your bet and press <b>LEAP</b>. Every lantern your traveller reaches pays more, up to the golden lantern after {TOTAL_STEPS} leaps.</p>
          <p>One hidden trap waits on the bridge. Hit it and the lantern drops: the bet is lost.</p>
        </div>
      )}

      {page === 1 && (
        <div className="help__page">
          <div className="help__wheel"><WheelArt /></div>
          <p>Ahead are 4 glowing festival lanterns. Each one opens the wheel. Press the centre to spin, again to skip.</p>
          <p><b>BONUS</b> raises the multipliers still to come, and raises the risk with them.</p>
          <div className="help__keys">
            <span><GlyphIcon kind="heart" className="help__icon" /> A heart keeps you playing.</span>
            <span>
              {HAZARDS.map((kind) => <GlyphIcon key={kind} kind={kind} className="help__icon" />)} These four mean you lose.
            </span>
          </div>
        </div>
      )}

      {page === 2 && (
        <div className="help__page">
          <p><b>CASH OUT</b> takes bet × multiplier and ends the round.</p>
          <p><b>CASH OUT HALF</b> unlocks at leap {HALF_FROM_STEP}. It banks half your win once and lets the rest keep going.</p>
          <p><b>DASH</b> bets if needed and leaps by itself to the next festival lantern.</p>
          <p className="fine">Keys: Space or Enter to bet and leap, C to cash out, H for half. Demo with play money only.</p>
        </div>
      )}

      <nav className="help__nav">
        <button className="btn btn--bar" disabled={page === 0} onClick={() => setPage(page - 1)}>Back</button>
        {PAGES.map((name, i) => (
          <button key={name} className={`help__dot${i === page ? ' is-on' : ''}`} onClick={() => setPage(i)} aria-label={name} />
        ))}
        <button className="btn btn--go" onClick={() => (page === PAGES.length - 1 ? onClose() : setPage(page + 1))}>
          {page === PAGES.length - 1 ? 'Play' : 'Next'}
        </button>
      </nav>
    </div>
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
        <button className="btn btn--bar" disabled={g.phase !== 'idle'} onClick={g.resetBalance}>Reset to 10 000</button>
      </div>
    </Modal>
  );
}
