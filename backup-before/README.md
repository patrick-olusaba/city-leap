# Crazy Cock (demo)

A React + TypeScript (`.tsx`) + plain CSS recreation of the rooster/eggs crash-style game.
Play money only, stored in `localStorage`. All artwork is drawn in SVG/CSS (nothing copied from the original).

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build
```

## How it plays
- Bet, press **GO** to hop to the next egg (24 eggs, 1.02x → 24.5x). **Cash Out** any time.
- A hidden trap sits on one of 25 slots. Surviving k eggs has probability (25 − k) / 25 and each egg pays
  98% ÷ that probability (rounded down), which reproduces the original multipliers exactly (1.02, 1.06, 1.11 … 24.5).
- **Cash Out Half** banks half the win once per round. **Fast Go** bets (if needed) and auto-hops to the next rainbow egg.
- Rainbow eggs (5, 10, 15, 20) open the **bonus wheel**. Reaching the golden egg (24) cashes out automatically.
- Keys: Space/Enter = BET/GO, C = cash out, H = cash out half.

## Where things live
```
src/game/config.ts        every rule: multipliers, bet limits, wheel segments, timings  <- tune here
src/game/engine.ts        pure game logic (trap, hops, hearts, wheel effects)
src/game/useCrazyCock.ts  state machine + timers (bet → hops → wheel → cash out)
src/components/           Scene, Egg, Rooster, BonusWheel, Controls, modals
src/styles/               base.css, scene.css, controls.css, wheel.css
```

## Assumptions (not visible in the recording)
The wheel effects are my reading of the icons. Edit `WHEEL` and `applyWheel` once you know the real rules:
heart = extra life, lightning = free hop, snowflake = next 2 eggs safe, sword = trap pushed back,
redo = respin, BONUS = +50% of the bet. Also assumed: Cash Out Half once per round, bet limits 10–100 000.
