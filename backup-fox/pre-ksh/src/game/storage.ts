export interface Settings {
  sound: boolean;
  quick: boolean; // shorter animations
}

export const KEY_BALANCE = 'lantern-leap:v2:balance';
export const KEY_BET = 'lantern-leap:v2:bet';
const KEY_SETTINGS = 'lantern-leap:settings';

export function loadNumber(key: string, fallback: number): number {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return fallback;
    const n = Number(raw);
    return Number.isFinite(n) ? n : fallback;
  } catch {
    return fallback;
  }
}

export function saveNumber(key: string, value: number): void {
  try {
    localStorage.setItem(key, String(value));
  } catch {
    /* storage unavailable */
  }
}

export function loadSettings(): Settings {
  try {
    const raw = localStorage.getItem(KEY_SETTINGS);
    const parsed = raw ? (JSON.parse(raw) as Partial<Settings>) : {};
    return { sound: parsed.sound ?? true, quick: parsed.quick ?? false };
  } catch {
    return { sound: true, quick: false };
  }
}

export function saveSettings(settings: Settings): void {
  try {
    localStorage.setItem(KEY_SETTINGS, JSON.stringify(settings));
  } catch {
    /* storage unavailable */
  }
}
