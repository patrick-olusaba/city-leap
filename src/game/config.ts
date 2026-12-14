/**
 * All tunable rules live here.
 *
 * One hidden trap sits on one of 25 slots (uniform), so surviving k hops has probability
 * (25 - k) / 25, and each lantern pays 98% / that probability, rounded down to 2 decimals.
 */
export const TOTAL_STEPS = 24;
export const TRAP_SLOTS = 25; // slot 25 = no trap on the road
export const RTP_PERCENT = 98;

export const START_BALANCE = 1_000; // KSh, refilled on every page load
export const MIN_BET = 1;
export const MAX_BET = 1_000;
export const DEFAULT_BET = 1;
export const BET_PRESETS = [1, 5, 100] as const;
export const BET_LADDER = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1_000] as const;

export const FESTIVAL_EVERY = 5; // festival lanterns open the wheel
export const HALF_FROM_STEP = 5; // Cash Out Half unlocks here
export const BONUS_BOOST = 1.5; // BONUS: the final multiplier grows by this, and so does the risk

/** Multiplier in hundredths (index = step, 0 = start). */
export const multiplier100 = (step: number): number =>
  step <= 0 ? 0 : Math.floor((TRAP_SLOTS * RTP_PERCENT) / (TRAP_SLOTS - step));

export const MULTIPLIERS: readonly number[] = Array.from({ length: TOTAL_STEPS + 1 }, (_, k) => multiplier100(k));

export type LanternKind = 'plain' | 'festival' | 'golden';

export const lanternKind = (k: number): LanternKind =>
  k === TOTAL_STEPS ? 'golden' : k % FESTIVAL_EVERY === 0 ? 'festival' : 'plain';

// ---- timings (ms)
export const HOP_MS = 420;
export const AUTO_GAP_MS = 140;
export const WHEEL_SPIN_MS = 6000;
export const WHEEL_NOTE_MS = 1100;
export const OVER_MS = 2400;
export const BANNER_MS = 2400;

// ---- wheel: hearts and BONUS are safe, everything else loses
export type Hazard = 'storm' | 'frost' | 'blade' | 'flame';
export type WheelKind = Hazard | 'heart' | 'bonus';

export const isHazard = (kind: WheelKind): kind is Hazard => kind !== 'heart' && kind !== 'bonus';

export const SEGMENT_TEXT: Record<WheelKind, string> = {
  heart: 'Saved! Keep going.',
  bonus: 'BONUS! Bigger multipliers, bigger risk.',
  storm: 'Lightning strikes. Round lost.',
  frost: 'Frozen solid. Round lost.',
  blade: 'A blade swings. Round lost.',
  flame: 'Up in flames. Round lost.',
};

/** Clockwise from the top. */
export const WHEEL: readonly WheelKind[] = [
  'heart', 'blade', 'heart', 'flame', 'heart', 'frost', 'bonus', 'heart', 'storm', 'heart',
];
