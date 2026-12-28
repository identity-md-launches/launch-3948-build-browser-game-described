# Ricochet Foundry: design

## Overview

An arcade game for one player. You stand in the middle of a casting floor, face one of four moulds,
and swing a round steel shield as a ring closes on each ingot that falls. The third ingot on the
floor ends the run.

Two things deepen that loop. **Ricochet** is the risk: face the mould opposite the right one and
strike while the ring is white, and the ingot bounces across for triple points. If it finishes a
casting, one lost ingot leaves the floor. **Slag** is the hazard: it falls among the ingots and must
be left alone, because batted into a mould it empties the mould and ends the streak.

The hall is dark iron and sooty brown brick, so the only bright, saturated things on screen
are the ones that matter: ingots, moulds, the lane you face, sparks and the furnace. Daylight through
the side windows is a grey blue, far paler than the blue metal.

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
| Daylight | `#aebccb` beams, `#8f9fb0` panes on the floor | The one cool note in the hall | `src/game/air.ts` |
| Embers, haze | `rgb(1.9, 0.72, 0.22)` before tone mapping, `#5b4334` | Heat in the air | `src/game/air.ts` |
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
- Behind a menu in a wide or short view, the floor is framed in the right 54% of the view. On an upright
  phone the panel crosses the middle, so the floor is set higher and the furnace shows above the panel.
  The camera drifts slowly behind menus; in play it never moves except for the push and shake of a blow.
- Read-outs: objective top left; a meter for the current heat; counters for floor, multiplier, best and
  score, in that order. The objective is kept short, because on a phone it wraps beside the pause button.
- The option label is "Level" (its id is `difficulty`): the longer word pushed the choices out of the
  kit's panel at 320 wide.
- Score text is clamped to the free area. Only the red edges use the whole view.

## Elevation & Depth

One shadow-casting key light, a cool edge light, a work lamp on the founder, the furnace, a light in
each mould, three that follow the lowest ingots in the air, and one that flares at the last blow. When a
run is lost the lamps go down and the ingots on the floor are what is left to look at.

The floor shows glow in four ways: real highlights on worn plates; a soft pool under each ingot and
mould; a faint upside-down image of each ingot below the floor (`gloss.ts`), drawn only where the floor is
what the eye meets; and the seams, which catch the light of whatever is near. Everything heavy also has a
painted dark patch under it, which holds it to the floor when shadows are off. Lost ingots leave a burn for
nine seconds.

`finish.ts` ends the picture: bloom (strength 0.46, threshold 0.95), a darker rim, the output curve.

| Quality | Shadows | Smoothing | Bloom, rim, floor images, haze | Mould lights | Embers | Sparks |
| --- | --- | --- | --- | --- | --- | --- |
| High | 2048 | 4 samples | On | On | 240 | All |
| Medium | 1024 | None | On | On | 144 | 65% |
| Low | Off | None | Off | Off, pools only | 72 | 40% |

Every solid has a lit material with a drawn colour map and relief, and its own roughness. `gauged()` in
`textures.ts` lays the maps on by size, so a long column and a short rib have the same grain.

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
| Impact | `impact.ts` | a spreading ring, a soft burst and one flare of light, on the frame of every hit, bounce, pour, loss and new multiplier |
| New heat | `world.ts` `surge()` | the furnace flares, sparks fly from it, a whistle sounds, the meter starts again and a notice says what is new |
| Timing ring | `ingots.ts` | closing; at rest beside it a thin circle marks where it will stop (next ingot only); white while a ricochet would connect; rings of later ingots at half strength |
| Founder | `founder.ts` | ready (breathes, head follows the next ingot down), swinging (to the ingot, then round to the mould, the blow taken in the knees), slumped after a loss |
| Trip hammers, flywheels | `machines.ts` | hammers fall on the beat of the music; wheels turn faster with each heat |
| Air | `air.ts` | embers thicken with the heats, daylight breathes, haze drifts, steam rises from every pour and loss |
| Score text | `overlay.ts` | rises and fades in 0.95 s; under reduced motion it fades in place |
| Notices, counters, objective | kit | set from `index.ts` |

Reduced motion removes camera shake, push and drift, flicker, the wheels, most of the hammers' travel, the mould's shake and knock, the beat of its rim, the
rise of the text, the spread of impact rings and the flash at the edges, and dims the flares. The ring still closes, because it is the timing cue.

## Sound

All of it is made in `audio.ts` from oscillators and noise, through one compressor into `kit.audio.out`.

- Bed: furnace roar, roof air, a low hum, crackle, and now and then a chain, a far blow or a valve.
- Music: four bars in A minor (Am, a suspended A, F, G). Pads and an easy hammer behind the menus; in play
  the hammer keeps time, 92 beats a minute at speed 1 and quicker with speed. A plucked figure joins from
  the second heat and an octave above it later. A warning bell sounds with two on the floor.
- Events: every hit, miss, bounce, pour, casting, refusal, slag, loss, heat and multiplier has its own
  sound. Pours climb the scale of the music, so a streak plays a tune. Events on the left are heard on the left.

## Do's and Don'ts

- Add a metal by adding one row to `METALS` and one outline, never a colour alone.
- Keep the hall unsaturated. A new bright colour in the scenery competes with the ingots.
- Change difficulty only in `pace.ts`. The speed has no upper limit, so a run always ends.
- Say what is new in a heat in the one line that announces it (`heatWords`), never in a second notice.
- Keep rules in `run.ts` free of three.js and sound; it reports events and `index.ts` dresses them.
- Place anything on the HUD canvas from `kit.hud.layout()`, read every frame.

---

# Validation, stage 3

## Scope and assumptions

Reviewed: title, play, two ingots down, pause and end screens. The reviews of stages 1 and 2 are in this
file's history. The rules, the speeds and the levels are as stage 2 left them; its simulated run lengths
still describe them. `README.md` covers install, preview (`npm run dev`) and rebuild (`npm run build`), and
was left as it is because only `src/game` may change. `dist/` was rebuilt after the last source change.

## What was run

| Check | Result |
| --- | --- |
| `npm run build` (publisher's source check, then Vite) | Passed: 20 files clean |
| `npx tsc --noEmit` | Passed |
| Keyboard: Enter, three ingots, pause, resume, lose, end screen | 3 of 3 poured; every screen came up |
| Controller: left stick and A | 3 of 3 poured |
| Mouse: flick and left button, then right button | 12 of 12 poured, then 4 of 4 ricochets |
| Touch: left thumb and Swing, then right-side drag and Ricochet | 12 of 12 poured, then 4 of 4 ricochets |
| Sound, rendered offline for 26 s from menu to speed 3 | Never silent: 0.03 to 0.09 RMS in every 2 s. Peak 0.83, no clipping |
| Screenshots at 1280x720, 390x844 and 844x390 | Inspected: nothing drawn by the game is cut off or meets the kit's pieces |
| Scene, title at 1280x720, medium quality | 42,089 triangles in 214 draw calls, counting shadow and finishing passes |
| Page errors and outside requests during all of the above | None |
| `dist/` itself, GPU calls stubbed, stepped at 1/60 s | Title, idle run to its end, Play again: all worked; no errors, no outside requests |

The play tests used a scratch build of the same source with a hook to read the run, stepped at 1/60 s.
Controller, touch and mouse events were synthetic. Phone screenshots were taken at low quality, wide ones
at medium, both below full resolution. The sound was measured, not listened to.

## Better Interface coverage

| Domain | Result |
| --- | --- |
| Accessibility | Checked: colour is never the only cue; reduced motion covers everything added here. Not run: screen reader, native zoom, physical devices |
| Layout | Checked at the three sizes above |
| Writing | Checked: the briefing now says what the player does, how it gets harder and how it ends, in three sentences |
| Typography | Score text unchanged since stage 2; menu type belongs to the kit |
| Colors | Checked by eye: the walls no longer compete with the crimson metal. HUD contrast over the moving scene was not measured |
| UI | Checked: every hit, pour, loss and heat answers in light, movement and sound |

## Findings and fixes

- HIGH, fixed: `aim.ts`. A flick of the mouse or a right-side drag back the other way had first to undo
  the last one, and often did nothing. Now it counts from the middle.
- MEDIUM, fixed: `world.ts`, `framing.ts`. On an upright phone's title the gantry hid the furnace. The
  gantry is gone and the view is framed for the strip above the panel.
- MEDIUM, fixed: `ingots.ts`. Nothing showed where a closing ring would stop, and rings of a three looked
  equally urgent. The next ingot's ring now has a mark to close on, and later rings are fainter.
- MEDIUM, fixed: `textures.ts`, `world.ts`. Maps were stretched along columns and mould sides.
- LOW, fixed: `impact.ts`. The first version of the burst hid the far mould on a perfect hit.
- LOW, fixed: `finish.ts`. Changing the quality in the settings now changes the smoothing at once.

## Open limitations

- **Frame rate on real hardware was not measured.** The test machine has no graphics card and was heavily
  loaded, so neither a frame rate nor a before-and-after cost could be had. The kit lowers the resolution
  by itself if the rate stays low.
- `taste.mjs` did not finish on this machine: its screenshots timed out. In stage 2 it passed 14 of 16. Its
  two failures are in protected files: `index.html` has no favicon, description, `og:title` or `og:image`,
  and the kit's panel has a border and a shadow together. The publisher uses its own copy of both.
- The kit's pause button on touch measures 38 by 34px.
- Opened on its own, without a host page, the kit keeps nothing after a reload. The host page stores it.
