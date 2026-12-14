/**
 * All tunable game rules live here.
 *
 * The multiplier curve was reverse-engineered from the original: a single hidden trap sits
 * on one of 25 slots (uniform), so surviving k eggs has probability (25 - k) / 25, and each
 * egg pays 98% / that probability, rounded down to 2 decimals (1.02, 1.06, 1.11 ... 24.5).
 */

export const TOTAL_EGGS = 24;
export const TRAP_SLOTS = 25; // slot 25 = "no trap on the road"
export const RTP_PERCENT = 98;

export const START_BALANCE = 10_000_000; // demo credits
export const MIN_BET = 10;
export const MAX_BET = 100_000;
export const DEFAULT_BET = 1_000;
export const BET_PRESETS = [50, 100, 1_000] as const;
export const BET_LADDER = [10, 20, 50, 100, 200, 500, 1_000, 2_000, 5_000, 10_000, 20_000, 50_000, 100_000] as const;

export const MAX_LIVES = 3;
export const BONUS_PRIZE_RATIO = 0.5; // BONUS segment pays 50% of the current stake

/** Multiplier for each step in hundredths (index = egg number, 0 = start). */
export const multiplier100 = (step: number): number =>
  step <= 0 ? 0 : Math.floor((TRAP_SLOTS * RTP_PERCENT) / (TRAP_SLOTS - step));

export const MULTIPLIERS: readonly number[] = Array.from({ length: TOTAL_EGGS + 1 }, (_, k) => multiplier100(k));

export type EggKind = 'plain' | 'rainbow' | 'golden';

export const eggKind = (k: number): EggKind => (k === TOTAL_EGGS ? 'golden' : k % 5 === 0 ? 'rainbow' : 'plain');

/** Rainbow eggs open the bonus wheel. */
export const isBonusEgg = (k: number): boolean => eggKind(k) === 'rainbow';

// ---- timings (ms)
export const HOP_MS = 420;
export const AUTO_GAP_MS = 140;
export const WHEEL_SPIN_MS = 3800;
export const WHEEL_NOTE_MS = 1500;
export const OVER_MS = 2400;
export const BANNER_MS = 2400;

// ---- bonus wheel
export type WheelKind = 'heart' | 'lightning' | 'snowflake' | 'sword' | 'redo' | 'bonus';

export interface WheelSegment {
  kind: WheelKind;
  title: string;
  text: string;
}

const SEG: Record<WheelKind, Omit<WheelSegment, 'kind'>> = {
  heart: { title: 'Extra life', text: 'A heart will save you from the next trap.' },
  lightning: { title: 'Lightning', text: 'You dash one egg ahead for free.' },
  snowflake: { title: 'Freeze', text: 'The next 2 eggs are safe.' },
  sword: { title: 'Sword', text: 'The trap is pushed further down the road.' },
  redo: { title: 'Respin', text: 'Spin the wheel again.' },
  bonus: { title: 'Bonus', text: 'You win 50% of your bet.' },
};

const seg = (kind: WheelKind): WheelSegment => ({ kind, ...SEG[kind] });

/** Clockwise from the top. Order matches the original wheel. */
export const WHEEL: readonly WheelSegment[] = [
  seg('heart'),
  seg('sword'),
  seg('heart'),
  seg('redo'),
  seg('bonus'),
  seg('heart'),
  seg('lightning'),
  seg('heart'),
  seg('snowflake'),
  seg('heart'),
];
