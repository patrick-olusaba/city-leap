import { useEffect, useState, type ReactNode } from 'react';
import { HALF_FROM_STEP, MULTIPLIERS, TOTAL_STEPS, type WheelKind } from '../game/config';
import { formatMoney, formatMultiplier } from '../game/format';
import type { Game } from '../game/useGame';
import { WheelArt } from './BonusWheel';
import { DashGlyph, GlyphIcon } from './Icons';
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

const PAGES = ['How to play', 'Bonus wheel', 'Cashing out', 'Golden lantern'] as const;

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
          <span className="btn btn--go btn--wide">LEAP</span>
          <p>Place your bet, then press <b>LEAP</b> or Space to move one lantern forward. Every lantern pays more.</p>
          <span className="btn btn--go">
            <span className="dash-label">DASH<small>AUTO</small></span>
            <DashGlyph />
          </span>
          <p>In a hurry? <b>DASH</b> leaps by itself to the next festival lantern. Every leap carries the same risk as doing it yourself.</p>
          <p>One hidden trap waits on the road. Hit it and the bet is lost.</p>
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
          <span className="btn btn--bar btn--cash"><small>CASH OUT</small><strong>100%</strong></span>
          <p>After any leap, press <b>CASH OUT</b> to take your bet × the multiplier. The round ends.</p>
          <span className="btn btn--bar btn--cash"><small>CASH OUT HALF</small><strong>50%</strong></span>
          <p>From leap {HALF_FROM_STEP}, <b>CASH OUT HALF</b> banks half your win once. The other half keeps going.</p>
          <p className="fine">Keys: Space or Enter to bet and leap, C to cash out, H for half.</p>
        </div>
      )}

      {page === 3 && (
        <div className="help__page">
          <LanternDefs />
          <div className="help__row help__row--gold">
            <Lantern k={1} kind="golden" passed={false} next={false} falling={false} label={formatMultiplier(MULTIPLIERS[TOTAL_STEPS])} />
          </div>
          <p>Make all {TOTAL_STEPS} leaps to reach the <b>golden lantern</b> and win the top prize: {formatMultiplier(MULTIPLIERS[TOTAL_STEPS])} your bet, or more after a BONUS.</p>
        </div>
      )}

      <nav className="help__nav">
        <button className="btn btn--bar" disabled={page === 0} onClick={() => setPage(page - 1)}>Back</button>
        {PAGES.map((name, i) => (
          <button key={name} className={`help__dot${i === page ? ' is-on' : ''}`} onClick={() => setPage(i)} aria-label={name} />
        ))}
        <button className="btn btn--go btn--wide" onClick={() => (page === PAGES.length - 1 ? onClose() : setPage(page + 1))}>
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
        <span>Balance: KSh {formatMoney(g.balance, true)}</span>
        <button className="btn btn--bar" disabled={g.phase !== 'idle'} onClick={g.resetBalance}>Reset to KSh 1 000</button>
      </div>
    </Modal>
  );
}
