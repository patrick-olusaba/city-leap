import { InfoIcon, SlidersIcon } from './Icons';

interface Props {
  onSettings: () => void;
  onHelp: () => void;
}

export function Header({ onSettings, onHelp }: Props) {
  return (
    <header className="header">
      <div className="brand">
        <div className="logo" aria-label="Lantern Leap">
          <span className="logo__top">Lantern</span>
          <span className="logo__bottom">Leap</span>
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
