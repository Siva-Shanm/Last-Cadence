# Last Cadence: next version

Status: Updates A and B (steps 1 to 8) and phase 1 of the update after them are built. Current rules and numbers are in CLAUDE.md.

## After B
- **Phase 1, built:** Vigil and Maul with 2 weapons and 13 pairs, turn order preview, join and buy pop-ups, shop keyboard focus, third Spare Key, hard mode rules, Hungry Edge, Ode's shield, Tallow and Bastion buffs, shared names without bells.
- **Phase 2, needs its own go-ahead:** the Glass Conservatory (all its art is locked), path choice after the first boss, Keepsakes (permanent upgrades with a limit, paid even by lost runs), weapons earned by deeds, more wagers and shop goods, parry-only attacks.
  - Asked for by the user after phase 1, part of the same version:
    - More things about skill points in the shop, relics and the rest (upgrades, wagers, events).
    - Shopkeeper dialogue that means something. Today it is 8 lines, picked at random.
    - Decided: each area has its own shopkeeper, a new person. The one in the Conservatory must not look weird or dystopian. Show pictures before building.
  - Ideas for it, NOT approved yet:
    - Skill points: reward spending and timing, not only free points, or basics stop mattering. The limit of 8 stays.
      - Upgrade, Last Match: the skill that spends your last point deals 40% more damage.
      - Upgrade, Loose Change: every fifth point spent comes back.
      - One-fight item, Packed Lunch: start the next fight with 3 more points.
      - Relic, Open Tab: skills can go 2 points into debt. While in debt, hits taken hurt 20% more.
      - Relic, Pawned Ring: basics give 2 points, but deal half damage.
      - Wagers: Big Spender (spend 12 points in one fight), Empty Pockets (win holding 0 points).
      - Event: give up 1 of the point limit for the run, for a large sum of coins.
    - Dialogue: at most two short sentences, chosen by what just happened (close call, clean win, someone fell, lost wager), who is on the team, what comes next (a real hint), and the last run. A small story of who they are, one piece per run.
    - Conservatory shopkeeper, one of three in the style of the Belfry's (dark robe, hidden face, glowing eyes, odd hat): the Potter, the Seedkeeper, the Steeper. Pictures in `docs/concepts/conservatory/shopkeepers.png`. Each shopkeeper has their own voice and small story, and they know each other, so the story carries on between areas.
  - Ideas for when heroes appear, NOT approved yet (today Fathom, Vigil and Maul all open up after the first run):
    - One new hero at a time. After run 1: Fathom. Beat the level 10 elite, or finish 3 runs: Maul. Finish a run with Maul on the team, or 5 runs: Vigil. First boss win: Ode, as now. Slots that have already finished a run keep everyone they can meet today.
    - Each later area brings 2 heroes: one met inside the area, who fights beside you for one battle before you decide, and one earned by a deed there. Every deed has a run count that unlocks it anyway.
    - At most 4 heroes can turn up in one run (joining and shop), with ones you have never had first.
    - No more pair for every two heroes: 12 heroes would need 66. New heroes get 3 or 4 pairs each, with the partners that fit.
    - A new hero must do something nobody else does. Aim for about 12 in total over 4 areas.
- **Later:** 12 new weapons (2 per hero, pictures first), the Silent Theatre, one or two evening areas.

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
