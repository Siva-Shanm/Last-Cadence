# Last Cadence: next version

Status: Updates A and B (steps 1 to 8) and both phases of the update after them are built, and so is version 0.7. Current rules and numbers are in CLAUDE.md.

## After B
- **Phase 1, built:** Vigil and Maul with 2 weapons and 13 pairs, turn order preview, join and buy pop-ups, shop keyboard focus, third Spare Key, hard mode rules, Hungry Edge, Ode's shield, Tallow and Bastion buffs, shared names without bells.
- **Phase 2, built:** the Glass Conservatory (levels 16 to 30, 5 enemies, the Perennial), two ways through it, the Potter, dialogue that reacts, Keepsakes, deeds for the existing second weapons, 7 goods, 3 relics, 3 wagers, 5 events. Rules are in CLAUDE.md.
- **When heroes appear:** the first and third points are built, the rest are ideas for later areas:
    - One new hero at a time. After run 1: Fathom. Beat the level 10 elite, or finish 3 runs: Maul. Finish a run with Maul on the team, or 5 runs: Vigil. First boss win: Ode, as now. Slots that have already finished a run keep everyone they can meet today.
    - Each later area brings 2 heroes: one met inside the area, who fights beside you for one battle before you decide, and one earned by a deed there. Every deed has a run count that unlocks it anyway.
    - At most 4 heroes can turn up in one run (joining and shop), with ones you have never had first.
    - No more pair for every two heroes: 12 heroes would need 66. New heroes get 3 or 4 pairs each, with the partners that fit.
    - A new hero must do something nobody else does. Aim for about 12 in total over 4 areas.
- **Version 0.7, built:** 25 levels instead of 30, two title pictures, settings and pause window, restarts, fights that go on where they were left, turn order that shows kills and delays, tickets and bonds, 22 Keepsakes, 23 achievements, tougher heroes, goods for teams that only attack, a full heal before bosses, Feedback and Maul's ultimate reworked, no loading screen, a login prompt. Rules are in CLAUDE.md, "Version 0.7 rules". How heroes appear, above, is replaced by tickets.
- **Next version, being discussed. Do not build before the user says so:**
  - Agreed: bonds are scrapped. Tickets give skins, not heroes. Heroes are bought with sparks: prices and conditions still open, except that Maul needs level 20 reached. Suggested: Fathom 20 sparks after any finished run, Vigil 30 after 20 perfect combos, Maul 45. Ode stays the Bellwarden's reward.
  - Agreed: damage numbers are always whole (a fractional shield leaves decimals in `hurt`). The Perennial and the level scaling stay as they are on normal.
  - New sounds: samples in `docs/concepts/sounds/`. Parry is Steel, steered towards Sekiro. Blade is Razor, crit is Snap, no skill point sound, no element sounds. Every hero, future ones too, has their own ultimate sound: all eight are locked. What attack speed does to each sound is in that README.
  - Suggested, no answer yet: in hard only, the Perennial's opening attack cannot kill from full HP, and softer Twin Ringers (Vesper with Hex loses 59% of hard runs at level 5).
  - Skins have to be drawn first, pictures before building.
  - Agreed: weapon types shared between heroes, one signature weapon per hero, the other one becomes general. General effects never name a hero's move and use the hero's main stat.
  - Suggested, no answer yet, signature / general: Vesper Hungry Edge / Second Opinion, Fathom Gullet / Sounding Line, Bastion Open Palm / Dead Weight, Maul Second Helping / First Claim, Hex Borrowed Time / Kind Static, Ode Feedback / Long Breath, Tallow Both Ends / Slow Burn, Vigil Small Hours / Lights Out. Heroes start with the general one, the deed earns the signature. Hex and Vigil have theirs in the other slot, so old saves need moving.
  - Fifth type, picked by the user: polearms, scythes included. It arrives together with at least 2 heroes who use it. Pistols may come later.
  - 11 new general weapons drawn (`docs/concepts/weapons`, effects and lines in `page.py`): Silverwyrm, Sundered Jade, Furnace Heart, Siegehorn, Monsoon Veil, Scarlet Epistle, Hearthlight, Moonfall, and for polearms Gravewind, Cinderhook, Meridian. Names locked by the user. Rejected: White Flag, the lighthouse lens, the paper lanterns, the jar, and the crook with a hanging lamp.
  - The user dislikes joke names ("Past Bedtime"). Weapon names should sound like weapons from big games. Locked for the current 16: Vesper Dusk's Reprise (Second Opinion), Bloodtithe (Hungry Edge). Bastion Titan's Burden (Dead Weight), Gilded Mercy (Open Palm). Hex Stolen Hour (Borrowed Time), Thunderhush (Kind Static). Tallow Everember (Slow Burn), Twinpyre (Both Ends). Fathom Undertow (Sounding Line), Leviathan's Grin (Gullet). Ode Evensong (Long Breath), Seraph's Echo (Feedback). Vigil Midnight Orrery (Small Hours), Black Corona (Lights Out). Maul Crimson Pride (First Claim), Sunfang (Second Helping). Only the shown names change, ids stay.
  - Polearms are plain weapons, not work tools, and hang on the back at rest (decided by the user). Pilot Light, now Furnace Heart, on Maul: move the chimney away from the face.
  - Skins, decided by the user: looks only, one per hero, a ticket gives 1 random skin you do not own.
  - 8 skins drawn (`docs/concepts/skins`, `skins.js` takes the same bones and poses as the heroes), the user only asked to replace two, so the other six stand: Winter Ronin (Vesper), Silver Oath (Bastion), Astral Court (Hex), Candle King (Tallow, new, not approved yet), Blacktide Captain (Fathom), Nocturne (Ode), Grand Finale (Vigil), Lionheart (Maul, new, not approved yet). Rejected: Frostbear Elder, and Ashen Oni because Maul was hard to recognise. A skin must keep what makes the hero recognisable. Checked: all of them fit the present 130x100 hero sprite in every pose, only the feet and claws of a few poses are cut at the edge, as they are today.
  - Skin pacing, agreed: bosses give pieces, 4 make one ticket (1 piece per boss, 2 in hard). Buying one costs 30 sparks, and 5 more for each one bought. All 8 take about 8 full wins with every spark spent on them, 12 with half, 16 with none, 4 in hard. Name, chosen by the user: Mirror, from 4 Mirror Shards.
  - Build order, suggested: part 1 is whole damage, sounds, weapon names, heroes for sparks, Mirrors and skins, bonds removed, hard fixes. Part 2 is weapon types and the 8 new weapons, simulated one by one. Polearms wait for their heroes.
  - Technical: the 106 chosen sounds are in `docs/concepts/sounds/final` (mp3, 3 MB, no added delay in Chromium). Load them from a separate file after the title, with the present sounds as fallback, so `index.html` stays small: `vercel.json` and `cloud.py` need that file too. Weapon effects are tied to hero and slot (`gear.x===1`) all over combat, so types need effects by weapon id and saves that map the old slots.
  - Suggested, no answer yet: old bond steps and unused tickets pay back 10 sparks each, and the Keepsake `stub` (a fourth ticket card) pays back its price. Chests offer 1 of 2 weapons once there are 5 per hero. Skins for heroes you do not have can come up.
- **Later:** a shopkeeper like the Steeper, the Silent Theatre, one or two evening areas.

## Context
The user played the build with accounts and slots. Shop prices are cut off on their laptop (about 1357x554) and phones look worse. New players are not taught anything. Replays feel tight on budget, and most upgrades are flat bonuses. They want this fixed, plus new characters, a boss reward and elements, before a second area.

## Decided
- Layout works on every screen and orientation.
- Tutorial spread over the first 3 levels, slowed down when the player has to act.
- Shop resets, free and paid.
- Elements, shown as a wheel and taught in the tutorial. New characters can bring new ones.
- Ode is in. Rook is scrapped. The follow-up attacker is Fathom, a hooded hunter with a phantom crow that attacks whenever the team spends a skill point. The crow has to look cool.
- Parry counters get a bit stronger, not a lot.
- Elements are a light bonus. Shop resets change shop items only, not the free pick.
- Events are in.
- Boss reward is both: 1 of 3 relics (downsides allowed) and a character.
- Hades-style upgrades.
- Normal replays get a looser budget. Hard mode stays tight.
- Path choice comes AFTER THE FIRST BOSS. Not now, but do not forget it.
- No daily run.

## Build order
Two updates, agreed. **A**: steps 1 to 4 (layout, resets, budget, counter, elements, tutorial). **B**: steps 5 to 8.

### 0. Character models: done
Chosen by the user: Fathom 3 and Ode 4. Code and pictures are in `docs/concepts/`.
- Fathom: loosely inspired by Moze. Hood up, silver fringe over one eye, feathered shoulder, teal-lined cape, hooked knife on a chain. A phantom crow, dark blue with a cyan outline, sits on the raised arm and dives to attack.
- Ode: loosely inspired by Robin. Pink twin tails, midnight blue gown, see-through wings, halo, gold microphone stand. Floats slightly.
- Rejected: the first round (diving suit, drowned captain, chorister, conductor).
- The diving crow needs a bigger canvas than 130x100.

### 1. Layout (`src/head.html`, `src/camp.js`, some `src/view.js`)
- Replace the shop's fixed breakpoints (560, 620, 480 px) with a grid: track, stock, team, action bar each own a row. Price becomes a tag on the item. Nothing is placed over anything else.
- Portrait fights: give the scene more height.
- New `tests/layout.py`: every screen at about 10 sizes, both orientations. Fails on overlap, clipped text or a hidden price.

### 2. Shop resets and budget (`src/run.js`, `src/camp.js`, `src/data.js`)
- `openCamp` splits out a `restock()`. One free reset per shop, then 10, 20, 30 chimes. Bought items stay sold, so the heal cannot be farmed. Save after each reset.
- Budget now: 10 of 24 starting pairs do not fit in 12. Proposed: Hungry Edge 3 to 2, Both Ends 4 to 3, Hex's weapons 2 to 1, normal budget 13, hard stays 10. Open Palm stays 3: it is the strongest weapon in the simulations. A relic brought from a win costs 2.

### 2b. Parry counter (`src/combat.js` enemy turn)
- 120% to 150% of ATK or DEF, Cadence drain 12 to 15. Put the old numbers in `RULE_OLD` so `golden.py` holds.

### 3. Elements (`src/data.js`, `src/foes.js`, `src/combat.js`, `src/info.js`)
- There is no element system today. "Resisted" only means a slow or Muffled did not stick: reword those pops.
- Six in one ring, each beats the next: Flame, Iron, Storm, Tide, Echo, Shade, back to Flame.
- Heroes: Vesper Shade, Bastion Iron, Hex Storm, Tallow Flame, Ode Echo, Fathom Tide.
- Strong: +25% damage and 50% more Cadence drained. Weak: 20% less damage. Only affects hits on enemies.
- Wheel in the enemy window and character window, icon by every enemy name. `RULE_OLD` turns elements off so `golden.py` still holds.

### 4. Tutorial (new `src/lessons.js`)
- L1: basic, skill, skill points, white signal (dodge, then parry), shop. L2: Cadence, Falter, ultimates, full-combo parry, elements. L3: red signal, picking an ally, enemy info, Cantor.
- Defending: first time the game stops at the right moment until the key is pressed, then slow motion, then full speed. Scale `dt` before `step()`, so the real parry window does not change.
- Missed lesson hits do no damage. Skippable, replayable from How to play. Gold is taught at the Bellwarden.

### 5. Upgrades (`src/run.js`, `src/combat.js`)
- About 15 rule-changing upgrades tied to parry, dodge, ultimate, Falter and skill. Plain stat upgrades move to the shop.
- Pair upgrades that only show up with two specific heroes on the team.

### 6. Relics and characters
- Relics: pick 1 of 3 after the Bellwarden. A won relic is kept for that slot: bring one into any later run for 2 budget. It will also work in area 2.
- Ode unlocks on the first boss win. Fathom can join from the second run.
- Fathom: Any skill point spent by anyone sends the crow at the target for about 50% ATK. Fathom's own basic earns points, so they feed the team instead of eating its skills. 
- Every crow hit leaves **Waterlogged** on the enemy for 2 turns, with its own status icon. Fathom's ultimate: for 2 turns the crow also attacks on every parry, and Waterlogged enemies take 20% more damage from the whole team.
- The crow strikes after the skill has landed. If that enemy died, it picks a new target: Waterlogged enemies first, then the lowest HP. If nobody is left, it stays put. Tested in `rules.py`.

### 7. Events (`src/run.js`, `src/camp.js`)
- About 3 per run, between a shop and the next fight. Two or three choices, one of them always "walk away", the cost always shown. Saved like a shop, so reloading does not reroll it.
- The risk has to hurt (user: 40%, not 20%). Examples: everyone loses 40% max HP (never below 1 HP) for a weapon; a hero sits out the next 2 fights for a rare upgrade; give up your best upgrade for two random ones; a random upgrade, but the next fight has one more enemy.

### 8. Wagers and unlocks (`src/run.js`, `src/camp.js`)
- Wagers: optional, before normal fights, must be hard. Stake about 25 chimes, win about 100, lose the stake on failure. Examples: nobody loses HP; win without dodging; win without spending a skill point; parry every parryable hit of one full enemy turn, three times. The goal and its state show during the fight.
- Unlocks: every finished run, win or lose, adds 2 new upgrades to that slot's pool. Stored in `META`. Options only, never raw power.
- Parked, not picked: weapon forks, more elites, cursed bargains, ghost team, stepped hard mode, collection book.

## Reuse
`shuffle`/`any`, `keep()` and `nav()` for menus, `icon()` and `SPAL` sprites, `FMOVES` checks in `tests/rules.py`, `tests/run_sim.py` for balance.

## Verification
- `bash tests/all.sh` with the new layout and tutorial tests; `golden.py` unchanged.
- `run_sim.py` first, second and hard before and after steps 2, 3, 5 and 6. Win rates should stay close to the ones in CLAUDE.md, because the user says the difficulty is fair.
- Look at screenshots of the shop, fight, start screen and lessons at laptop and phone sizes.
- Old saves must still load, online ones included.
