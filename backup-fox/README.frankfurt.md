# Lantern Leap (demo)

A crash-style leap game in React + TypeScript + plain CSS. A traveller crosses a bridge under paper lanterns.
Play money only (stored in `localStorage`). Art is SVG/CSS, except the runner (video loop) and the backdrop. Sound is synthesized.

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # rules self-check
npm run build    # type-check + production build
```

## Rules
- Bet, then **LEAP** (24 lanterns, 1.02x to 24.5x). **Cash Out** any time.
- One hidden trap sits on one of 25 slots; multipliers are 98% / survival chance.
- Festival lanterns (5, 10, 15, 20) open a wheel: a heart or BONUS keeps you going, anything else loses.
- BONUS lifts the later multipliers (up to x1.5 at the top) and adds the same amount of extra risk.
- **Cash Out Half** from leap 5, once per round. **Dash** auto-leaps to the next festival lantern.
- Keys: Space/Enter = bet / leap, C = cash out, H = cash out half.

Tuning lives in `src/game/config.ts`.

## Credits
Backdrop: [Blick vom Kaiserdom über Frankfurt zur Skyline](https://commons.wikimedia.org/wiki/File:Blick_vom_Kaiserdom_%C3%BCber_Frankfurt_zur_Skyline.jpg) by Jörg Braukmann, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Cropped, brightened and mirrored; the edited image (`src/assets/city.webp`) is under the same licence.
