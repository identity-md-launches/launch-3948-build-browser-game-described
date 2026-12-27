# Ricochet Foundry: design

## Overview

An arcade game for one player. You stand in the middle of a casting floor, face one of four moulds,
and swing a round steel shield as a ring closes on each ingot that falls. The third ingot on the
floor ends the run. The hall is dark iron and brick, so the only bright, saturated things on screen
are the ones that matter: ingots, moulds, the lane you face, sparks and the furnace.

Two parties draw the screen. The kit (`src/platform`, read-only) owns every menu, button and
read-out. The game (`src/game`) owns the 3D view and what is drawn on the HUD canvas.

One rule carries the design: **a metal is a colour and a shape together**. Ingot, mould, lane, ring,
glow and score text all take both or either from `METALS` in `src/game/metals.ts`.

## Colors

Hex, as the source writes them.

| Token | Value | Job | Source |
| --- | --- | --- | --- |
| Accent | `#ff7d3a` | Kit accents (tagline dot, objective bar, Swing button border) | `theme` in `src/game/index.ts` |
| Ink / surface | `#f7ebdf` / `#120b08` | HUD text / tint behind menus | `theme` in `src/game/index.ts` |
| Gold bar, right | glow `#ff9408`, text `#ffc14d` | Metal 0 | `src/game/metals.ts` |
| Crimson wedge, left | glow `#ff1430`, text `#ff6b7c` | Metal 1 | `src/game/metals.ts` |
| Blue puck, far | glow `#0088ff`, text `#6bb8ff` | Metal 2 | `src/game/metals.ts` |
| Green cross, near | glow `#14d050`, text `#66ec94` | Metal 3 | `src/game/metals.ts` |
| Pale | `#fff0dc` | Words that belong to no metal ("Perfect", "Pair", "Wrong mould") | `src/game/index.ts` |
| Danger edge | `rgb(210, 36, 20)`, up to 0.6 alpha | Edges of the view after a loss and with two on the floor | `src/game/overlay.ts` |

`hex` is the light a metal gives off in the scene; `css` is a lighter step for text on the canvas.
White on a ring means "swing now" and nothing else.

## Typography

The kit sets the type. Its panels use Rubik, bundled by the kit, at 500, 600 and 800. On the title
screen the probe measured 15px for body, tagline and buttons, and the `h1` at 39px (390 wide) and
58px (1440 wide). The kit sets HUD labels in capitals; the game passes them in sentence case.

Score text on the HUD canvas is weight 800 in the system UI stack (`FACE` in `overlay.ts`): 20px in
a wide view, 16px on a phone, 1.4 times that for a finished casting, always with a 5px dark outline.

Copy is British English, sentence case, and addresses the player as "you". The same words are used
throughout: ingot, mould, swing, floor, casting, streak.

## Layout

- Moulds stand on the four compass points so that a key, a stick or a flick maps straight to one.
- The camera (`framing.ts`) is fixed at a 38 degree field of view. It solves its distance and offset
  so that the moulds and the drop above them fit `kit.hud.layout().free`, and re-solves only when that
  layout changes.
- Wide and short views: moulds 4.4 and 4.2 units out, camera pitch 0.65 rad. Narrower than 0.8:1:
  3 and 4.3 units, pitch 0.8 rad, so the floor fills an upright phone.
- Behind a menu in a wide or short view, the floor is framed in the right 54% of the view.
- Score text is clamped to the free area. Only the red edges use the whole view.

## Elevation & Depth

One shadow-casting key light, a cool edge light, a work lamp on the founder, the furnace, a light in
each mould and three that follow the lowest ingots in the air. Light on the floor is drawn twice: as
real reflections on worn plates and as a soft additive pool under each ingot and mould. Bloom
(strength 0.42, threshold 0.95) is skipped at low quality. Ingots cool on the floor over five seconds.

## Shapes

Four outlines in `metals.ts` (sloped bar, wedge, puck, cross) make both the solid ingot and the cavity
of its mould. Rings are circles lying at shield height. Sparks are thin slivers along their path.

## Components

| Component | Source | States |
| --- | --- | --- |
| Mould | `moulds.ts` | idle, faced (rim and lane lit), filling (four ingots make a casting), poured flash, refused shake |
| Ingot | `ingots.ts` | falling (streak and closing ring), batted, spilled, cooling on the floor |
| Founder | `founder.ts` | ready, swinging (to the ingot, then round to the mould), slumped after a loss |
| Score text | `overlay.ts` | rises and fades in 0.95 s; under reduced motion it fades in place |
| Notices, counters, objective | kit | set from `index.ts` |

Reduced motion removes camera shake, flicker, the mould's shake, the rise of the text and the flash
at the edges. The ring still closes, because it is the timing cue.

## Do's and Don'ts

- Add a metal by adding one row to `METALS` and one outline, never a colour alone.
- Keep the hall unsaturated. A new bright colour in the scenery competes with the ingots.
- Change difficulty only in `pace.ts`. Every curve there is unbounded, so a run always ends.
- Keep rules in `run.ts` free of three.js and sound; it reports events and `index.ts` dresses them.
- Place anything on the HUD canvas from `kit.hud.layout()`, read every frame.

---

# Validation, stage 1

## Scope and assumptions

Reviewed: the title, play, pause, settings and end screens. The build output is `dist/`. The brief does
not say how a swing is aimed or timed, so these are design choices: four facings, a 0.20 s early and
0.14 s late window, "perfect" within 0.065 s, and same-metal ingots at the shield going together.

`README.md` already covers install, preview (`npm run dev`) and rebuild (`npm run build`), and was
left unedited because only `src/game` may change. `dist/` and this file are additions.

## What was run

| Check | Result |
| --- | --- |
| `npm run build` (publisher's source check, then Vite) | Passed: 15 files clean |
| `npx tsc --noEmit` | Passed, no errors |
| Rules, 300 idle runs at 60 steps a second | Every run failed once, with 3 on the floor; the longest took 9.2 s |
| Rules, 100 runs by a player that never errs | All ended by failing, about 22 minutes in |
| Rules, 200 simulated runs each: new, fair, good player | Median 36 s, 67 s, 145 s |
| Wrong mould every time; swinging without aiming | Both lose (9.7 s and 13.7 s) |
| Browser: mouse flick and click; touch stick, drag and Swing; controller stick and A | Each poured every ingot it was sent |
| Browser: pause, resume, restart, play again, quit to title | Passed |
| Browser: low quality with reduced motion | Played; the camera did not move |
| Screenshots at 1280x720, 390x844, 844x390 and 320x568 | Inspected; nothing overlaps or is cut off |
| `taste.mjs` on `dist/` | 14 of 16; see below |

The browser play tests used a scratch build of the same source with a hook to read the run, stepped at
a fixed 1/60 s. Mouse-look and controller events were synthetic; touches were emulated.

## Better Interface coverage

| Domain | Result |
| --- | --- |
| Accessibility | Checked: colour is never the only cue, targets are 44px or more, the keyboard path works, reduced motion is honoured. Not run: screen reader, native zoom, physical devices |
| Layout | Checked at the four sizes above |
| Writing | Checked: title, briefing, notices, end reasons, labels |
| Typography | Checked by the probe on the title screen |
| Colors | Panel text passes 4.5:1. HUD text over the moving scene was not measured |
| UI | Checked: press, hover and focus states belong to the kit |

## Findings and fixes

- MEDIUM, fixed: `run.ts`. Ingots still in the air when the third landed froze on the end screen and
  could change the stated reason. They now go out, and nothing after the third counts.
- MEDIUM, fixed: `metals.ts`, `ingots.ts`. Ingots washed out to pale, flat shapes and blue read as
  lilac. They have deeper colours and a molten surface.
- LOW, fixed: `textures.ts`. Floor seams were mirror smooth and threw bright specks.
- LOW, fixed: `index.ts`. The multiplier was labelled "Points" beside "Score".

## Open limitations

- `share` fails: `index.html` has a title (set to the game's name at run time) but no favicon,
  description, `og:title` or `og:image`. That file is protected, and the publisher uses its own copy.
- `chrome` fails: the kit's panel has a border and a shadow together (`src/platform/shell.css`).
- Frame rate on real hardware was not measured. The test machine draws WebGL in software, so the
  probe also ran with animation frames stopped after the first few.
- Sound was confirmed by signal level only. Nobody has listened to it.
- The kit asks three.js for a shadow type it no longer has, which logs one console warning.
