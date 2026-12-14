import { BONUS_PRIZE_RATIO, MAX_LIVES, MULTIPLIERS, TRAP_SLOTS, type WheelKind } from './config';

export type Rng = () => number;
export type HopResult = 'safe' | 'saved' | 'bust';
export type FollowUp = 'none' | 'respin' | 'hop';

export interface Core {
  stake: number; // money currently at risk
  step: number; // eggs passed (0 = at the hut)
  trap: number; // hidden trap slot, 1..TRAP_SLOTS
  lives: number; // hearts collected
  halfUsed: boolean;
}

export interface WheelEffect {
  core: Core;
  pay: number;
  followUp: FollowUp;
}

export const round2 = (n: number): number => Math.round(n * 100) / 100;

export const randInt = (min: number, max: number, rng: Rng = Math.random): number =>
  Math.floor(rng() * (max - min + 1)) + min;

export function createCore(stake: number, rng: Rng = Math.random): Core {
  return { stake, step: 0, trap: randInt(1, TRAP_SLOTS, rng), lives: 0, halfUsed: false };
}

export const cashOutValue = (core: Core): number => round2((core.stake * MULTIPLIERS[core.step]) / 100);

export const halfValue = (core: Core): number => round2(cashOutValue(core) / 2);

/** Bank half of the current win; the other half of the stake keeps running. */
export function takeHalf(core: Core): { core: Core; pay: number } {
  const pay = halfValue(core);
  return { core: { ...core, stake: round2(core.stake / 2), halfUsed: true }, pay };
}

/** One normal hop onto the next egg. */
export function advance(core: Core, rng: Rng = Math.random): { core: Core; result: HopResult } {
  const step = core.step + 1;
  if (core.trap !== step) return { core: { ...core, step }, result: 'safe' };
  if (core.lives > 0) {
    // A heart absorbs the trap; a fresh trap is rolled somewhere ahead.
    const trap = randInt(step + 1, TRAP_SLOTS, rng);
    return { core: { ...core, step, lives: core.lives - 1, trap }, result: 'saved' };
  }
  return { core: { ...core, step }, result: 'bust' };
}

/** A hop that can never hit the trap (lightning). */
export function freeHop(core: Core, rng: Rng = Math.random): Core {
  const step = core.step + 1;
  const trap = core.trap === step ? randInt(step + 1, TRAP_SLOTS, rng) : core.trap;
  return { ...core, step, trap };
}

export function applyWheel(core: Core, kind: WheelKind, rng: Rng = Math.random): WheelEffect {
  switch (kind) {
    case 'heart':
      return { core: { ...core, lives: Math.min(MAX_LIVES, core.lives + 1) }, pay: 0, followUp: 'none' };
    case 'lightning':
      return { core, pay: 0, followUp: 'hop' };
    case 'snowflake': {
      const safeUntil = core.step + 2;
      const trap = core.trap <= safeUntil ? randInt(Math.min(safeUntil + 1, TRAP_SLOTS), TRAP_SLOTS, rng) : core.trap;
      return { core: { ...core, trap }, pay: 0, followUp: 'none' };
    }
    case 'sword': {
      const trap = Math.min(TRAP_SLOTS, core.trap + randInt(3, 6, rng));
      return { core: { ...core, trap }, pay: 0, followUp: 'none' };
    }
    case 'redo':
      return { core, pay: 0, followUp: 'respin' };
    case 'bonus':
      return { core, pay: round2(core.stake * BONUS_PRIZE_RATIO), followUp: 'none' };
  }
}
