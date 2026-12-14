import { useEffect, useState } from 'react';
import { BonusWheel } from './components/BonusWheel';
import { Controls } from './components/Controls';
import { Header } from './components/Header';
import { HowToPlay, SettingsPanel } from './components/Panels';
import { Scene } from './components/Scene';
import { MULTIPLIERS } from './game/config';
import { multiplierAt } from './game/engine';
import { formatMoney } from './game/format';
import { useGame } from './game/useGame';

type Panel = 'none' | 'settings' | 'help';

export default function App() {
  const g = useGame();
  const [panel, setPanel] = useState<Panel>('none');

  // Keyboard: Space/Enter = BET or GO, C = cash out, H = cash out half.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (panel !== 'none' || t instanceof HTMLInputElement || t instanceof HTMLButtonElement) return;
      if (e.code === 'Space' || e.code === 'Enter') {
        e.preventDefault();
        if (g.phase === 'idle') g.placeBet();
        else g.go();
      } else if (e.code === 'KeyC') g.cashOut();
      else if (e.code === 'KeyH') g.cashOutHalf();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    <div className="app">
      <main className="stage">
        <Scene step={g.core?.step ?? 0} pose={g.pose} multiplier={(k) => (g.core ? multiplierAt(g.core, k) : MULTIPLIERS[k])}>
          <Header onSettings={() => setPanel('settings')} onHelp={() => setPanel('help')} />
          {g.banner && (
            <div key={g.banner.id} className={`banner banner--${g.banner.tone}`}>{g.banner.text}</div>
          )}
          {g.phase === 'wheel' && g.wheel && (
            <BonusWheel key={g.wheel.key} spin={g.wheel} note={g.wheelNote} durationMs={g.wheelDurationMs} onSpin={g.spinWheel} onLanded={g.onWheelLanded} />
          )}
        </Scene>
        <div className="sr-only" aria-live="polite">{g.banner?.text}</div>
      </main>

      <Controls g={g} />

      <footer className="status">
        <span>Balance <b>KSh {formatMoney(g.balance, true)}</b></span>
        <span>Bet <b>KSh {formatMoney(g.stake)}</b></span>
      </footer>

      {panel === 'help' && <HowToPlay onClose={() => setPanel('none')} />}
      {panel === 'settings' && <SettingsPanel g={g} onClose={() => setPanel('none')} />}
    </div>
  );
}
