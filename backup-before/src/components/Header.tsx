import { InfoIcon, SlidersIcon } from './Icons';

interface Props {
  onSettings: () => void;
  onHelp: () => void;
}

export function Header({ onSettings, onHelp }: Props) {
  return (
    <header className="header">
      <div className="brand">
        <div className="logo" aria-label="Crazy Cock">
          <span className="logo__top">Crazy</span>
          <span className="logo__bottom">Cock</span>
        </div>
        <span className="demo-chip">Demo · play money</span>
      </div>
      <nav className="header__nav">
        <button className="pill" onClick={onSettings}><SlidersIcon /> Settings</button>
        <button className="pill" onClick={onHelp}><InfoIcon /> How to play</button>
      </nav>
    </header>
  );
}
