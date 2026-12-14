const NBSP = '\u00A0';

/** 1234567.5 -> "1 234 567.5" (or always 2 decimals when `fixed`). */
export function formatMoney(n: number, fixed = false): string {
  const [int, dec] = n.toFixed(2).split('.');
  const grouped = int.replace(/\B(?=(\d{3})+(?!\d))/g, NBSP);
  if (fixed) return `${grouped}.${dec}`;
  return dec === '00' ? grouped : `${grouped}.${dec}`;
}

/** 122 -> "1.22x", 490 -> "4.9x", 2450 -> "24.5x" */
export const formatMultiplier = (m100: number): string => `${m100 / 100}x`;
