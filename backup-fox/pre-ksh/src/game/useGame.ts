import { useEffect, useRef, useState } from 'react';
import {
  AUTO_GAP_MS, BANNER_MS, BET_LADDER, DEFAULT_BET, FESTIVAL_EVERY, HOP_MS, MAX_BET, MIN_BET,
  OVER_MS, SEGMENT_TEXT, START_BALANCE, TOTAL_STEPS, WHEEL, WHEEL_NOTE_MS, WHEEL_SPIN_MS, isHazard,
  lanternKind, type Hazard,
} from './config';
import {
  addBonus, canTakeHalf, cashOutValue, createCore, halfValue, hop as hopCore, multiplierAt, pickSegment, round2, takeHalf,
  type Core,
} from './engine';
import { formatMoney, formatMultiplier } from './format';
import { sfx, setSoundEnabled } from './sound';
import { KEY_BALANCE, KEY_BET, loadNumber, loadSettings, saveNumber, saveSettings, type Settings } from './storage';

export type Phase = 'idle' | 'playing' | 'hopping' | 'wheel' | 'over';
export type Death = Hazard | 'crush'; // crush = a plain lantern fell on the traveller
export type Pose = 'idle' | 'hop' | 'cheer' | Death;

export interface Banner {
  id: number;
  tone: 'win' | 'lose' | 'info';
  text: string;
}

export interface WheelSpin {
  key: number;
  target: number; // index into WHEEL
  spinning: boolean; // false until the player presses the hub
}

/** The last step whose next festival lantern still lies ahead. */
const LAST_DASH_STEP = Math.floor((TOTAL_STEPS - 1) / FESTIVAL_EVERY) * FESTIVAL_EVERY;

interface State {
  balance: number;
  bet: number;
  phase: Phase;
  core: Core | null;
  pose: Pose;
  wheel: WheelSpin | null;
  wheelNote: string | null;
  banner: Banner | null;
  auto: boolean; // Dash is running
  settings: Settings;
}

const initialState = (): State => ({
  balance: loadNumber(KEY_BALANCE, START_BALANCE),
  bet: loadNumber(KEY_BET, DEFAULT_BET),
  phase: 'idle',
  core: null,
  pose: 'idle',
  wheel: null,
  wheelNote: null,
  banner: null,
  auto: false,
  settings: loadSettings(),
});

export function useGame() {
  const [state, setState] = useState<State>(initialState);
  const ref = useRef<State>(state); // always the latest state, safe inside timers
  const timers = useRef<number[]>([]);
  const ids = useRef(0);

  const set = (patch: Partial<State>) => {
    ref.current = { ...ref.current, ...patch };
    setState(ref.current);
  };
  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  };
  const scaled = (ms: number) => (ref.current.settings.quick ? ms * 0.55 : ms);

  useEffect(() => () => timers.current.forEach((id) => window.clearTimeout(id)), []);
  useEffect(() => saveNumber(KEY_BALANCE, state.balance), [state.balance]);
  useEffect(() => saveNumber(KEY_BET, state.bet), [state.bet]);
  useEffect(() => {
    setSoundEnabled(state.settings.sound);
    saveSettings(state.settings);
  }, [state.settings]);

  const say = (tone: Banner['tone'], text: string) => {
    const id = ++ids.current;
    set({ banner: { id, tone, text } });
    later(() => {
      if (ref.current.banner?.id === id) set({ banner: null });
    }, BANNER_MS);
  };

  const resetRound = () => set({ phase: 'idle', core: null, pose: 'idle', banner: null });

  const die = (death: Death) => {
    const core = ref.current.core;
    if (!core) return;
    sfx.bust();
    set({ phase: 'over', pose: death, auto: false, wheel: null, wheelNote: null });
    say('lose', `Lost ${formatMoney(core.stake)} $`);
    later(resetRound, scaled(OVER_MS));
  };

  const win = (completed: boolean) => {
    const { core, balance } = ref.current;
    if (!core) return;
    const pay = cashOutValue(core);
    sfx.win();
    set({ balance: round2(balance + pay), phase: 'over', pose: 'cheer', auto: false });
    say('win', `${completed ? 'Golden lantern! ' : ''}You won ${formatMoney(pay)} $ at ${formatMultiplier(multiplierAt(core, core.step))}`);
    later(resetRound, scaled(OVER_MS));
  };

  const landed = (bust: boolean) => {
    const core = ref.current.core;
    if (!core) return;
    if (lanternKind(core.step) === 'festival') {
      set({ phase: 'wheel', pose: 'idle', auto: false, wheelNote: null, wheel: { key: ++ids.current, target: pickSegment(bust), spinning: false } });
      return;
    }
    if (bust) return die('crush');
    if (core.step >= TOTAL_STEPS) return win(true);
    set({ phase: 'playing', pose: 'idle' });
    if (ref.current.auto) later(hop, scaled(AUTO_GAP_MS));
  };

  const hop = () => {
    const s = ref.current;
    if (!s.core || s.phase !== 'playing') return;
    const moved = hopCore(s.core);
    set({ core: moved.core, phase: 'hopping', pose: 'hop' });
    sfx.hop();
    later(() => landed(moved.bust), scaled(HOP_MS));
  };

  const begin = (auto: boolean): boolean => {
    const s = ref.current;
    if (s.phase !== 'idle') return false;
    const stake = Math.min(Math.max(s.bet, MIN_BET), MAX_BET);
    if (stake > s.balance) {
      say('lose', 'Not enough balance. Lower the bet or reset it in Settings.');
      return false;
    }
    set({ balance: round2(s.balance - stake), bet: stake, core: createCore(stake), phase: 'playing', pose: 'idle', banner: null, auto });
    return true;
  };

  const placeBet = () => void begin(false);

  const go = () => {
    set({ auto: false });
    hop();
  };

  /** Dash: bets if needed, then keeps hopping until a festival lantern or the trap. */
  const dash = () => {
    if (ref.current.phase === 'idle') {
      if (begin(true)) later(hop, scaled(260));
    } else if (ref.current.phase === 'playing') {
      set({ auto: true });
      hop();
    }
  };

  const cashOut = () => {
    const { phase, core } = ref.current;
    if (phase === 'playing' && core && core.step > 0) win(false);
  };

  const cashOutHalf = () => {
    const s = ref.current;
    if (s.phase !== 'playing' || !s.core || !canTakeHalf(s.core)) return;
    const { core, pay } = takeHalf(s.core);
    sfx.win();
    set({ core, balance: round2(s.balance + pay), auto: false });
    say('win', `Banked ${formatMoney(pay)} $. The rest keeps running.`);
  };

  const spinWheel = () => {
    const w = ref.current.wheel;
    if (w && !w.spinning) set({ wheel: { ...w, spinning: true } });
  };

  const onWheelLanded = (key: number) => {
    const s = ref.current;
    if (s.phase !== 'wheel' || !s.core || s.wheel?.key !== key || s.wheelNote) return;
    const kind = WHEEL[s.wheel.target];
    if (!isHazard(kind)) sfx.perk();
    set({ core: kind === 'bonus' ? addBonus(s.core) : s.core, wheelNote: SEGMENT_TEXT[kind] });
    later(() => {
      if (isHazard(kind)) return die(kind);
      set({ wheel: null, wheelNote: null, phase: 'playing' });
    }, scaled(WHEEL_NOTE_MS));
  };

  const setBet = (n: number) => {
    if (ref.current.phase === 'idle') set({ bet: Math.max(0, Math.min(Math.floor(n), MAX_BET)) });
  };
  const minBet = () => setBet(MIN_BET);
  const maxBet = () => setBet(Math.min(MAX_BET, ref.current.balance));
  const nudgeBet = (dir: 1 | -1) => {
    const cur = ref.current.bet;
    setBet(dir > 0 ? BET_LADDER.find((v) => v > cur) ?? MAX_BET : [...BET_LADDER].reverse().find((v) => v < cur) ?? MIN_BET);
  };

  const toggleSound = () => set({ settings: { ...ref.current.settings, sound: !ref.current.settings.sound } });
  const toggleQuick = () => set({ settings: { ...ref.current.settings, quick: !ref.current.settings.quick } });
  const resetBalance = () => {
    if (ref.current.phase === 'idle') set({ balance: START_BALANCE });
  };

  const { core, phase } = state;
  const hasWin = !!core && core.step > 0;
  return {
    ...state,
    stake: core ? core.stake : state.bet,
    cashOutAmount: core && hasWin ? cashOutValue(core) : 0,
    halfAmount: core && hasWin ? halfValue(core) : 0,
    canGo: phase === 'playing',
    canDash: phase === 'playing' && !!core && core.step < LAST_DASH_STEP,
    canCash: phase === 'playing' && hasWin,
    canHalf: phase === 'playing' && !!core && canTakeHalf(core),
    wheelDurationMs: scaled(WHEEL_SPIN_MS),
    placeBet, dash, go, cashOut, cashOutHalf, spinWheel, onWheelLanded,
    setBet, minBet, maxBet, nudgeBet, toggleSound, toggleQuick, resetBalance,
  };
}

export type Game = ReturnType<typeof useGame>;
