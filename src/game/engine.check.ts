// Run with: npm test
import { BONUS_BOOST, MULTIPLIERS, TOTAL_STEPS, TRAP_SLOTS, WHEEL, isHazard } from './config';
import { addBonus, canTakeHalf, cashOutValue, createCore, extraRisk, hop, multiplierAt, pickSegment, takeHalf } from './engine';

const ok = (cond: boolean, what: string) => {
  if (!cond) throw new Error(`check failed: ${what}`);
};

ok([1, 5, 10, 24].map((k) => MULTIPLIERS[k]).join() === '102,122,163,2450', 'multiplier table');

let core = createCore(1000, () => 0.5); // trap = 13
ok(core.trap === Math.floor(0.5 * TRAP_SLOTS) + 1, 'trap slot');
for (let k = 1; k <= 12; k++) {
  const r = hop(core);
  core = r.core;
  ok(!r.bust, `hop ${k} is safe`);
  ok(canTakeHalf(core) === k >= 5, `half unlocks at 5 (hop ${k})`);
}
ok(hop(core).bust, 'hop 13 hits the trap');

const five = { ...core, step: 5 };
const half = takeHalf(five);
ok(half.pay === 610 && cashOutValue(half.core) === 610 && !canTakeHalf(half.core), 'half once, rest keeps running');

for (let i = 0; i < 1; i += 0.01) {
  ok(isHazard(WHEEL[pickSegment(true, () => i)]), 'bust shows a hazard');
  ok(!isHazard(WHEEL[pickSegment(false, () => i)]), 'safe shows a safe segment');
}
// BONUS: bigger multipliers, matching extra risk, no change to the current win
const boosted = addBonus(five);
ok(cashOutValue(boosted) === cashOutValue(five), 'bonus does not pay instantly');
ok(multiplierAt(boosted, TOTAL_STEPS) === Math.floor(MULTIPLIERS[TOTAL_STEPS] * BONUS_BOOST), 'top multiplier boosted');
const survive = (1 - extraRisk(boosted)) ** (TOTAL_STEPS - 5);
ok(Math.abs(survive * BONUS_BOOST - 1) < 1e-9, 'extra risk cancels the boost');
ok(hop(boosted, () => 0).bust, 'extra risk can end the round');
console.log('engine ok');
