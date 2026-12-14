import { BONUS_BOOST, HALF_FROM_STEP, MULTIPLIERS, TOTAL_STEPS, TRAP_SLOTS, WHEEL, isHazard } from './config';

export type Rng = () => number;

export interface Core {
  stake: number; // money currently at risk
  step: number; // hops made (0 = at the cabin)
  trap: number; // hidden trap slot, 1..TRAP_SLOTS
  halfUsed: boolean;
  bonuses: number[]; // steps where BONUS landed
}

export const round2 = (n: number): number => Math.round(n * 100) / 100;

export const randInt = (min: number, max: number, rng: Rng = Math.random): number =>
  Math.floor(rng() * (max - min + 1)) + min;

export const createCore = (stake: number, rng: Rng = Math.random): Core => ({
  stake,
  step: 0,
  trap: randInt(1, TRAP_SLOTS, rng),
  halfUsed: false,
  bonuses: [],
});

/*
 * A BONUS lifts every later multiplier, ramping up to x BONUS_BOOST at the last step, and each
 * later hop gets a matching extra chance to fail. Survival x multiplier stays the same.
 */
const boost = (core: Core, k: number): number =>
  core.bonuses.reduce((m, from) => m * BONUS_BOOST ** (Math.max(0, k - from) / (TOTAL_STEPS - from)), 1);

export const multiplierAt = (core: Core, k: number): number => Math.floor(MULTIPLIERS[k] * boost(core, k) + 1e-9);

export const extraRisk = (core: Core): number =>
  1 - core.bonuses.reduce((p, from) => p * BONUS_BOOST ** (-1 / (TOTAL_STEPS - from)), 1);

export const addBonus = (core: Core): Core => ({ ...core, bonuses: [...core.bonuses, core.step] });

export const hop = (core: Core, rng: Rng = Math.random): { core: Core; bust: boolean } => {
  const step = Math.min(core.step + 1, TOTAL_STEPS);
  const bust = core.trap === step || (core.bonuses.length > 0 && rng() < extraRisk(core));
  return { core: { ...core, step }, bust };
};

export const cashOutValue = (core: Core): number => round2((core.stake * multiplierAt(core, core.step)) / 100);

export const halfValue = (core: Core): number => round2(cashOutValue(core) / 2);

export const canTakeHalf = (core: Core): boolean => !core.halfUsed && core.step >= HALF_FROM_STEP;

/** Bank half of the current win; the other half of the stake keeps running. */
export const takeHalf = (core: Core): { core: Core; pay: number } => ({
  core: { ...core, stake: round2(core.stake / 2), halfUsed: true },
  pay: halfValue(core),
});

/** Where the wheel must stop: a hazard when the hop hit the trap, otherwise a safe segment. */
export function pickSegment(bust: boolean, rng: Rng = Math.random): number {
  const pool = WHEEL.map((_, i) => i).filter((i) => isHazard(WHEEL[i]) === bust);
  return pool[randInt(0, pool.length - 1, rng)];
}
