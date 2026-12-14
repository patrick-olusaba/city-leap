import { useEffect, useRef, useState } from 'react';
import {
  AUTO_GAP_MS,
  BANNER_MS,
  BET_LADDER,
  DEFAULT_BET,
  HOP_MS,
  MAX_BET,
  MIN_BET,
  MULTIPLIERS,
  OVER_MS,
  START_BALANCE,
  TOTAL_EGGS,
  WHEEL,
  WHEEL_NOTE_MS,
  WHEEL_SPIN_MS,
  isBonusEgg,
} from './config';
import {
  advance,
  applyWheel,
  cashOutValue,
  createCore,
  freeHop,
  halfValue,
  randInt,
  round2,
  takeHalf,
  type Core,
  type HopResult,
} from './engine';
import { formatMoney, formatMultiplier } from './format';
import { sfx, setSoundEnabled } from './sound';
import {
  KEY_BALANCE,
  KEY_BET,
  loadNumber,
  loadSettings,
  saveNumber,
  saveSettings,
  type Settings,
} from './storage';

export type Phase = 'idle' | 'playing' | 'hopping' | 'wheel' | 'over';
export type Pose = 'idle' | 'hop' | 'hurt' | 'cheer';

export interface Banner {
  id: number;
  tone: 'win' | 'lose' | 'info';
  text: string;
}

export interface WheelSpin {
  key: number;
  target: number; // index into WHEEL
}

interface GameState {
  balance: number;
  bet: number;
  phase: Phase;
  core: Core | null;
  pose: Pose;
  revealTrap: boolean;
  wheel: WheelSpin | null;
  wheelNote: string | null;
  banner: Banner | null;
  auto: boolean; // Fast Go is running
  settings: Settings;
}

const initialState = (): GameState => ({
  balance: loadNumber(KEY_BALANCE, START_BALANCE),
  bet: loadNumber(KEY_BET, DEFAULT_BET),
  phase: 'idle',
  core: null,
  pose: 'idle',
  revealTrap: false,
  wheel: null,
  wheelNote: null,
  banner: null,
  auto: false,
  settings: loadSettings(),
});

export function useCrazyCock() {
  const [state, setState] = useState<GameState>(initialState);
  const ref = useRef<GameState>(state); // always the latest state, safe inside timers
  const timers = useRef<number[]>([]);
  const bannerId = useRef(0);
  const spinKey = useRef(0);

  const set = (patch: Partial<GameState>) => {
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

  // ------------------------------------------------------------ helpers
  const say = (tone: Banner['tone'], text: string) => {
    const id = ++bannerId.current;
    set({ banner: { id, tone, text } });
    later(() => {
      if (ref.current.banner?.id === id) set({ banner: null });
    }, BANNER_MS);
  };

  const resetRound = () =>
    set({ phase: 'idle', core: null, pose: 'idle', revealTrap: false, wheel: null, wheelNote: null, banner: null });

  const endRound = (kind: 'busted' | 'cashed' | 'completed') => {
    const s = ref.current;
    const core = s.core;
    if (!core) return;
    if (kind === 'busted') {
      sfx.bust();
      set({ phase: 'over', pose: 'hurt', revealTrap: true, auto: false });
      say('lose', `Busted! −${formatMoney(core.stake)} $`);
    } else {
      const pay = cashOutValue(core);
      sfx.win();
      set({ balance: round2(s.balance + pay), phase: 'over', pose: 'cheer', revealTrap: true, auto: false });
      const top = kind === 'completed' ? 'Golden egg! ' : '';
      say('win', `${top}You won ${formatMoney(pay)} $ at ${formatMultiplier(MULTIPLIERS[core.step])}`);
    }
    later(resetRound, scaled(OVER_MS));
  };

  const openWheel = () => {
    set({
      phase: 'wheel',
      pose: 'idle',
      auto: false,
      wheel: { key: ++spinKey.current, target: randInt(0, WHEEL.length - 1) },
      wheelNote: null,
    });
  };

  const landed = (result: HopResult) => {
    const core = ref.current.core;
    if (!core) return;
    if (result === 'bust') return endRound('busted');
    if (result === 'saved') {
      sfx.perk();
      say('info', 'A heart saved you! The trap moved further on.');
    }
    if (core.step >= TOTAL_EGGS) return endRound('completed');
    if (isBonusEgg(core.step)) return openWheel();
    set({ phase: 'playing', pose: 'idle' });
    if (ref.current.auto) later(() => hop(false), scaled(AUTO_GAP_MS));
  };

  const hop = (free: boolean) => {
    const s = ref.current;
    if (!s.core || s.phase !== 'playing') return;
    const moved = free ? { core: freeHop(s.core), result: 'safe' as const } : advance(s.core);
    set({ core: moved.core, phase: 'hopping', pose: 'hop' });
    sfx.hop();
    later(() => landed(moved.result), scaled(HOP_MS));
  };

  const begin = (auto: boolean): boolean => {
    const s = ref.current;
    if (s.phase !== 'idle') return false;
    const stake = Math.min(Math.max(s.bet, MIN_BET), MAX_BET);
    if (stake > s.balance) {
      say('lose', 'Not enough balance. Lower the bet or reset it in Settings.');
      return false;
    }
    set({
      balance: round2(s.balance - stake),
      bet: stake,
      core: createCore(stake),
      phase: 'playing',
      pose: 'idle',
      revealTrap: false,
      wheel: null,
      wheelNote: null,
      banner: null,
      auto,
    });
    return true;
  };

  // ------------------------------------------------------------ actions
  const placeBet = () => {
    begin(false);
  };

  const go = () => {
    set({ auto: false });
    hop(false);
  };

  /** Fast Go: bets if needed, then keeps hopping until a rainbow egg, the trap or the end. */
  const fastGo = () => {
    const phase = ref.current.phase;
    if (phase === 'idle') {
      if (begin(true)) later(() => hop(false), scaled(260));
    } else if (phase === 'playing') {
      set({ auto: true });
      hop(false);
    }
  };

  const cashOut = () => {
    const { phase, core } = ref.current;
    if (phase !== 'playing' || !core || core.step < 1) return;
    endRound('cashed');
  };

  const cashOutHalf = () => {
    const s = ref.current;
    const c = s.core;
    if (s.phase !== 'playing' || !c || c.step < 1 || c.halfUsed) return;
    const { core, pay } = takeHalf(c);
    sfx.win();
    set({ core, balance: round2(s.balance + pay), auto: false });
    say('win', `Banked ${formatMoney(pay)} $. The rest keeps running.`);
  };

  const onWheelLanded = (key: number, index: number) => {
    const s = ref.current;
    if (s.phase !== 'wheel' || !s.core || s.wheel?.key !== key || s.wheelNote) return;
    const seg = WHEEL[index];
    const effect = applyWheel(s.core, seg.kind);
    sfx.perk();
    set({
      core: effect.core,
      balance: round2(s.balance + effect.pay),
      wheelNote: `${seg.title}: ${seg.text}`,
    });
    later(() => {
      if (effect.followUp === 'respin') {
        set({ wheel: { key: ++spinKey.current, target: randInt(0, WHEEL.length - 1) }, wheelNote: null });
        return;
      }
      set({ wheel: null, wheelNote: null, phase: 'playing' });
      if (effect.followUp === 'hop') hop(true);
    }, scaled(WHEEL_NOTE_MS));
  };

  // ------------------------------------------------------------ bet controls
  const setBet = (n: number) => {
    if (ref.current.phase !== 'idle') return;
    set({ bet: Math.max(0, Math.min(Math.floor(n), MAX_BET)) });
  };
  const minBet = () => setBet(MIN_BET);
  const maxBet = () => setBet(Math.min(MAX_BET, Math.floor(ref.current.balance)));
  const nudgeBet = (dir: 1 | -1) => {
    const cur = ref.current.bet;
    const next =
      dir > 0
        ? BET_LADDER.find((v) => v > cur) ?? MAX_BET
        : [...BET_LADDER].reverse().find((v) => v < cur) ?? MIN_BET;
    setBet(next);
  };

  // ------------------------------------------------------------ settings
  const toggleSound = () => set({ settings: { ...ref.current.settings, sound: !ref.current.settings.sound } });
  const toggleQuick = () => set({ settings: { ...ref.current.settings, quick: !ref.current.settings.quick } });
  const resetBalance = () => {
    if (ref.current.phase === 'idle') set({ balance: START_BALANCE });
  };

  // ------------------------------------------------------------ derived view
  const { core, phase } = state;
  const hasWin = !!core && core.step > 0;
  return {
    ...state,
    stake: core ? core.stake : state.bet,
    cashOutAmount: core && hasWin ? cashOutValue(core) : 0,
    halfAmount: core && hasWin ? halfValue(core) : 0,
    canGo: phase === 'playing',
    canCash: phase === 'playing' && hasWin,
    canHalf: phase === 'playing' && hasWin && !!core && !core.halfUsed,
    revealedTrap: state.revealTrap && core ? core.trap : null,
    wheelDurationMs: scaled(WHEEL_SPIN_MS),
    placeBet,
    fastGo,
    go,
    cashOut,
    cashOutHalf,
    onWheelLanded,
    setBet,
    minBet,
    maxBet,
    nudgeBet,
    toggleSound,
    toggleQuick,
    resetBalance,
  };
}

export type Game = ReturnType<typeof useCrazyCock>;
