import { BET_PRESETS, MIN_BET } from '../game/config';
import { formatMoney } from '../game/format';
import type { Game } from '../game/useGame';
import { DashGlyph } from './Icons';

export function Controls({ g }: { g: Game }) {
  const betting = g.phase === 'idle';

  if (betting) {
    return (
      <div className="controls controls--bet">
        <div className="bet-group">
          <button className="btn btn--bar" onClick={g.minBet}>MIN</button>
          <button className="btn btn--bar btn--square" onClick={() => g.nudgeBet(-1)} aria-label="Lower bet">−</button>
          <input
            className="bet-input"
            inputMode="numeric"
            aria-label="Bet amount"
            value={formatMoney(g.bet)}
            onChange={(e) => g.setBet(Number(e.target.value.replace(/\D/g, '') || 0))}
            onBlur={() => g.setBet(Math.max(g.bet, MIN_BET))}
            onKeyDown={(e) => {
              if (e.key === 'Enter') g.placeBet();
            }}
          />
          <button className="btn btn--bar btn--square" onClick={() => g.nudgeBet(1)} aria-label="Raise bet">+</button>
          <button className="btn btn--bar" onClick={g.maxBet}>MAX</button>
        </div>
        <div className="bet-group bet-group--presets">
          {BET_PRESETS.map((v) => (
            <button key={v} className="btn btn--bar" onClick={() => g.setBet(v)}>{formatMoney(v)}</button>
          ))}
        </div>
        <div className="bet-group">
          <button className="btn btn--go" onClick={g.dash}>
            <span className="dash-label">DASH<small>AUTO</small></span>
            <DashGlyph />
          </button>
          <button className="btn btn--go btn--wide" onClick={g.placeBet}>BET {formatMoney(g.bet)}</button>
        </div>
      </div>
    );
  }

  return (
    <div className="controls controls--run">
      <div className="bet-group">
        <button className="btn btn--bar btn--cash" disabled={!g.canHalf} onClick={g.cashOutHalf}>
          <small>CASH OUT HALF</small>
          <strong>KSh {formatMoney(g.halfAmount)}</strong>
        </button>
        <button className="btn btn--bar btn--cash" disabled={!g.canCash} onClick={g.cashOut}>
          <small>CASH OUT</small>
          <strong>KSh {formatMoney(g.cashOutAmount)}</strong>
        </button>
      </div>
      <div className="bet-group">
        <button className="btn btn--go" disabled={!g.canGo} onClick={g.dash}>
          <span className="dash-label">DASH<small>AUTO</small></span>
          <DashGlyph />
        </button>
        <button className="btn btn--go btn--wide" disabled={!g.canGo} onClick={g.go}>LEAP</button>
      </div>
    </div>
  );
}
