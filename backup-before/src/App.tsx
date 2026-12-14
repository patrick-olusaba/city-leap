import { useEffect, useState } from 'react';
import { BonusWheel } from './components/BonusWheel';
import { Controls } from './components/Controls';
import { Header } from './components/Header';
import { GlyphIcon } from './components/Icons';
import { HowToPlay, SettingsPanel } from './components/Panels';
import { Scene } from './components/Scene';
import { formatMoney } from './game/format';
import { useCrazyCock } from './game/useCrazyCock';

type Panel = 'none' | 'settings' | 'help';

export default function App() {
  const g = useCrazyCock();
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
        <Scene step={g.core?.step ?? 0} pose={g.pose} phase={g.phase} trap={g.revealedTrap}>
          <Header onSettings={() => setPanel('settings')} onHelp={() => setPanel('help')} />
          {g.core && g.core.lives > 0 && (
            <div className="hud" aria-label={`${g.core.lives} extra lives`}>
              {Array.from({ length: g.core.lives }, (_, i) => (
                <GlyphIcon key={i} kind="heart" className="hud__heart" />
              ))}
            </div>
          )}
          {g.banner && (
            <div key={g.banner.id} className={`banner banner--${g.banner.tone}`}>{g.banner.text}</div>
          )}
          {g.phase === 'wheel' && g.wheel && (
            <BonusWheel spin={g.wheel} note={g.wheelNote} durationMs={g.wheelDurationMs} onLanded={g.onWheelLanded} />
          )}
        </Scene>
        <div className="sr-only" aria-live="polite">{g.banner?.text}</div>
      </main>

      <Controls g={g} />

      <footer className="status">
        <span>Balance <b>{formatMoney(g.balance, true)} $</b></span>
        <span>Bet <b>{formatMoney(g.stake)} $</b></span>
      </footer>

      {panel === 'help' && <HowToPlay onClose={() => setPanel('none')} />}
      {panel === 'settings' && <SettingsPanel g={g} onClose={() => setPanel('none')} />}
    </div>
  );
}
