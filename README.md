# The Midnight Conservatory — Spot the Seven

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/laithzz21/best-spot-the-difference-game-20261216-0400/rank.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400/leaderboard)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/laithzz21/best-spot-the-difference-game-20261216-0400/reward.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400/leaderboard)

Two pictures of the same little glasshouse sit side by side — but the twin
on the right is not quite identical. Seven details have quietly changed:
the clock tells a different time, the butterfly has flown away, a lantern
burns teal, the owl has dozed off… Find all seven before the clock runs
out, across three visits: Fern Dawn, Orchid Noon and Moonmoth Night.
Each visit hides sneakier changes, gives you less time, and tolerates
sloppier clicks less.

## How to play

Open `game/index.html` in desktop Chrome (or serve `game/` with any
static server). It plays fully offline: one self-contained file, every
pixel drawn in code, no network, no build step.

- **Mouse click** on either picture — ring a difference; the red-and-gold
  ring appears on **both** pictures, and the big counter of remaining
  differences drops. Clicking an already-ringed difference is never
  punished.
- **Wrong clicks** cost a heart and 5 seconds. Three hearts for the
  whole game; lose them all (or run out of time) and the twin keeps its
  secrets — the blue rings then reveal what stayed hidden.
- **Hint button / H** — three hints per game; a pulsing golden ring
  circles one hiding difference on both pictures (−30 points).
- **Arrows / WASD** move a keyboard crosshair, **Tab** switches picture,
  **Enter / Space** marks. **P / Esc** pause, **R** restart, **M** sound.
- Scoring: 100 points per find, streak bonuses up to +100, time and
  heart bonuses each visit, and a final grade from D to S.

21 original differences in all — a songbird arriving on the branch, a
teapot that stops steaming, a crescent moon turning full, a lotus
blooming in the fountain… Runs are seeded (`?seed=7`), and screenshots
are staged deterministically with `?shot=cover|play|hint|win&seed=7`
(see `shots.json`).

## Entry note

Built for the make.fun competition
**best-spot-the-difference-game-20261216-0400** ("Make the best spot the
difference game"). `main.ts` (Node 22, standard library only) copies
`game/` and `screenshots/` into the output directory and writes
`dossier.json` with `buildDossier` from the vendored
`vendor/makefun-game.ts`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Original idea, art, names and WebAudio bleeps; MIT licensed.
