import logo from '../assets/logo.webp';
import { InfoIcon, SlidersIcon } from './Icons';

interface Props {
  onSettings: () => void;
  onHelp: () => void;
}

export function Header({ onSettings, onHelp }: Props) {
  return (
    <header className="header">
      <div className="brand">
        <img className="logo" src={logo} alt="City Leap" />
      </div>
      <nav className="header__nav">
        <button className="pill" onClick={onSettings}><SlidersIcon /> Settings</button>
        <button className="pill" onClick={onHelp}><InfoIcon /> How to play</button>
      </nav>
    </header>
  );
}
