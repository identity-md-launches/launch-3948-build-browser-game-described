# Ricochet Foundry: design

## Overview

An arcade game for one player. You stand in the middle of a casting floor, face one of four moulds,
and swing a round steel shield as a ring closes on each ingot that falls. The third ingot on the
floor ends the run.

Two things deepen that loop. **Ricochet** is the risk: face the mould opposite the right one and
strike while the ring is white, and the ingot bounces across for triple points. If it finishes a
casting, one lost ingot leaves the floor. **Slag** is the hazard: it falls among the ingots and must
be left alone, because batted into a mould it empties the mould and ends the streak.

The hall is dark iron and brick, so the only bright, saturated things on screen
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
| Slag | cracks `#c2461c` on black crust | The one thing not to hit | `src/game/ingots.ts`, `slagTexture` |
| Pale | `#fff0dc` | Words that belong to no metal ("Perfect", "Too early", "Streak lost"), streak and clearing rings | `src/game/index.ts` |
| Dull | `#6a5a50` | Sparks and rings of a blow that went wrong | `src/game/index.ts` |
| Danger edge | `rgb(210, 36, 20)`, up to 0.6 alpha | Edges of the view after a loss and with two on the floor | `src/game/overlay.ts` |

`hex` is the light a metal gives off in the scene; `css` is a lighter step for text on the canvas.
A ring turns white for exactly as long as a ricochet would connect; a plain swing connects a little
before and after that too. Nothing else on screen uses that signal, and slag never has a ring.

## Typography

The kit sets the type. Its panels use Rubik, bundled by the kit, at 500, 600 and 800. On the title
screen the probe measured 15px for body, tagline and buttons, and the `h1` at 39px (390 wide) and
58px (1440 wide). The kit sets HUD labels in capitals; the game passes them in sentence case.

Score text on the HUD canvas is weight 800 in the system UI stack (`FACE` in `overlay.ts`): 20px in
a wide view, 16px on a phone, 1.4 times that for a casting, a ricochet, a new multiplier or a cleared
ingot, always with a 5px dark outline. Scores have thousands separators, as on the kit's end screen.

Copy is British English, sentence case, and addresses the player as "you". The same words are used
throughout: ingot, mould, swing, ricochet, slag, heat, floor, casting, streak.

## Layout

- Moulds stand on the four compass points so that a key, a stick or a flick maps straight to one.
- The camera (`framing.ts`) is fixed at a 38 degree field of view. It solves its distance and offset
  so that the moulds and the drop above them fit `kit.hud.layout().free`, and re-solves only when that
  layout changes.
- Wide and short views: moulds 4.4 and 4.2 units out, camera pitch 0.65 rad. Narrower than 0.8:1:
  3 and 4.3 units, pitch 0.8 rad, so the floor fills an upright phone.
- Behind a menu in a wide or short view, the floor is framed in the right 54% of the view.
- Read-outs: objective top left; a meter for the current heat; counters for floor, multiplier, best and
  score, in that order. The objective is kept short, because on a phone it wraps beside the pause button.
- The option label is "Level" (its id is `difficulty`): the longer word pushed the choices out of the
  kit's panel at 320 wide.
- Score text is clamped to the free area. Only the red edges use the whole view.

## Elevation & Depth

One shadow-casting key light, a cool edge light, a work lamp on the founder, the furnace, a light in
each mould, three that follow the lowest ingots in the air, and one that flares at the last blow. Light on the floor is drawn twice: as
real reflections on worn plates and as a soft additive pool under each ingot and mould. Bloom
(strength 0.42, threshold 0.95) is skipped at low quality. Ingots cool on the floor over five seconds.

## Shapes

Four outlines in `metals.ts` (sloped bar, wedge, puck, cross) make both the solid ingot and the cavity
of its mould. Slag is a jagged lump that tumbles, so it cannot be taken for
any of the four. Timing rings are circles lying at shield height and close inwards; impact rings
spread outwards and fade. Sparks are thin slivers along their path.

## Components

| Component | Source | States |
| --- | --- | --- |
| Mould | `moulds.ts` | idle, faced (rim and lane lit), filling, one short of a casting (rim beats), poured flash, knocked back by a ricochet, refused shake, spoilt by slag (dark, then clears) |
| Ingot | `ingots.ts` | falling (streak and closing ring), batted, ricocheting (trail of sparks), spilled, cooling on the floor, cleared |
| Slag | `ingots.ts` | falling (tumbles, no ring), batted, crumbled on the plate |
| Impact | `impact.ts` | a spreading ring and one flare of light, on the frame of every hit, bounce, pour, loss and new multiplier |
| New heat | `world.ts` `surge()` | the furnace flares, sparks fly from it, a whistle sounds, the meter starts again and a notice says what is new |
| Founder | `founder.ts` | ready, swinging (to the ingot, then round to the mould), slumped after a loss |
| Score text | `overlay.ts` | rises and fades in 0.95 s; under reduced motion it fades in place |
| Notices, counters, objective | kit | set from `index.ts` |

Reduced motion removes camera shake, flicker, the mould's shake and knock, the beat of its rim, the
rise of the text, the spread of impact rings and the flash at the edges, and dims the flares. The ring still closes, because it is the timing cue.

## Do's and Don'ts

- Add a metal by adding one row to `METALS` and one outline, never a colour alone.
- Keep the hall unsaturated. A new bright colour in the scenery competes with the ingots.
- Change difficulty only in `pace.ts`. The speed has no upper limit, so a run always ends.
- Say what is new in a heat in the one line that announces it (`heatWords`), never in a second notice.
- Keep rules in `run.ts` free of three.js and sound; it reports events and `index.ts` dresses them.
- Place anything on the HUD canvas from `kit.hud.layout()`, read every frame.

---

# Validation, stage 2

## Scope and assumptions

Reviewed: the title, play, pause and end screens, with `dist/` as the export. Stage 1's own review is
in this file's history. Choices the brief left open: the risk move is the ricochet; the second target
is slag; a heat lasts 12, 10 or 9 seconds (Easy, Normal, Hard) and the steps get a little smaller but
never stop. There is one best score for all levels, because the kit's end screen keeps only one. Levels pay 5,
10 or 15 for a plain pour, so a harder one earns more.

`README.md` covers install, preview (`npm run dev`) and rebuild (`npm run build`), and was left as it
is because only `src/game` may change.

## What was run

| Check | Result |
| --- | --- |
| `npm run build` (publisher's source check, then Vite) | Passed: 16 files clean |
| `npx tsc --noEmit` | Passed |
| Rules, 11 cases: windows, points, slag, clearing, first ingot, endings | Passed |
| Speed on Normal | 0.92 at the start, 1.32 at 30 s, 1.57 at 60 s, 2.36 at 3 min, 4.35 at 10 min |
| Simulated runs, Normal, 400 each: idle, new, fair, good | Median 9 s, 26 s, 43 s, 179 s |
| The same, Easy | Median 10 s, 32 s, 64 s, 287 s |
| The same, Hard | Median 5 s, 11 s, 15 s, 94 s |
| A good player who ricochets often, Normal | Median 176 s, and about 18% more points |
| Browser: right click, left click; controller triggers, A and B; touch drag with each button | Each did what it is named for |
| Browser: three levels, pause, restart, end, Play again | Passed; an ingot was falling within 1 s |
| Browser: best score after a mid-run restart, and after a reload inside a stand-in host page | Kept |
| Browser: 236 s without a miss at low quality with reduced motion | Still speeding up; camera still; no errors |
| Screenshots at 1280x720, 390x844, 844x390 and 320x568 | Inspected |
| `taste.mjs` on `dist/` | 14 of 16; see below |
| `dist/` itself, real time, low quality, GPU draw calls stubbed out | An idle run ended after 9.2 s; Play again was live at once; no errors |

The simulated players are models (timing spread, wrong turns, time needed between swings), not people.
Nobody has yet played it to confirm the 30 seconds and 3 minutes. The browser play tests used a scratch
build of the same source with a hook to read the run, stepped at 1/60 s; controller and touch events
were synthetic.

## Better Interface coverage

| Domain | Result |
| --- | --- |
| Accessibility | Checked: slag differs by shape, motion and the missing ring as well as colour; both touch buttons are over 44px; reduced motion is honoured. Not run: screen reader, native zoom, physical devices |
| Layout | Checked at the four sizes above |
| Writing | Checked: briefing, notices, objective, end reasons, labels |
| Typography | Checked by the probe on the title screen |
| Colors | Panel text passes 4.5:1 in the probe. HUD text over the moving scene was not measured |
| UI | Checked: every action and hit answers on its own frame. Press, hover and focus states belong to the kit |

## Findings and fixes

- MEDIUM, fixed: `index.ts`. The kit's end screen counts only finished runs, so its "Best" could be
  lower than the one shown in play after a run was left early. The end reason now says so.
- MEDIUM, fixed: `index.ts`. At 320 wide the level choices stuck out of the kit's panel.
- MEDIUM, fixed: `ingots.ts`, `metals.ts`. Slag was hard to see against the furnace. It is larger and
  its cracks are brighter.
- LOW, fixed: `index.ts`. The objective with an ingot on the floor wrapped to three lines at 390 wide.

## Open limitations

- `share` fails: `index.html` has a title (set to the game's name at run time) but no favicon,
  description, `og:title` or `og:image`. That file is protected, and the publisher uses its own copy.
- `chrome` fails: the kit's panel has a border and a shadow together (`src/platform/shell.css`).
- The kit's pause button on touch measures 38 by 34px.
- Opened on its own, without a host page, the kit keeps nothing after a reload. The host page stores it.
- Frame rate on real hardware was not measured. The test machine draws WebGL in software, so the
  probe also ran with animation frames stopped after the first.
- Nobody has listened to the new sounds.
