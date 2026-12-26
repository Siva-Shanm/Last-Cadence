# Last Cadence

2D pixel-art, turn-based roguelike (PokeRogue loop, Star Rail / Expedition 33 combat). "Last Cadence" is a working title; the user rejected "Hollow Toll".

## Status
- Built: the first area, the Drowned Belfry. 15 levels, 3 normal enemies plus late variants, elites at 5 and 10, the Bellwarden at 15, shop, free picks, saves, Tallow the healer, cost budget, hard mode. The single Bellwarden fight is still there as practice.
- Updates A and B of `docs/next-version.md` are both built. A: layout for every screen, shop resets, elements, lessons. B: Fathom and Ode, rule-changing upgrades, pairs, relics, events, wagers, unlocks. The user played B.
- Phase 1 of the next update is built: Vigil, Maul and fixes from the user's notes (section "Phase 1 rules"). Phase 2, the Glass Conservatory, needs its own go-ahead.
- Accounts and cloud saves are live on Supabase, the site is on Vercel. Password reset waits for an email domain. 
- There is no shop after the boss yet, because the run ends there until a second area exists.

- Path choice comes after the first boss, once a second area exists. Do not forget it. No daily run.

## Working with the user
- Chill tone, short answers, no filler, no emojis. Push back when something is wrong. Never make things up.
- Give each option a confidence score out of 10.
- Recheck code before calling it done.
- Original characters only. No real Pokemon sprites.

## Files
`build.sh` joins src/ into `index.html` in the order below. Edit src/, never index.html.
- `head.html`: markup and CSS
- `core.js`: clock, sound, pixel rasteriser. `scene.js`: fallback background
- `heroes.js`: hero drawing and weapon sprites. `heroes2.js`: Fathom, the crow and Ode. `heroes3.js`: Maul, Vigil and the crystal lion. `bellwarden.js`: boss drawing
- `data.js`: heroes, weapons, costs, moves. `foes.js`: enemies (stats, plans, drawing)
- `combat.js`: rules, hero moves, enemy turns, turn loop
- `pride.js`: Maul's and Vigil's moves, charging, and `sol`/`solB` (solid shapes drawn over or behind the fighters)
- `boons.js`: free upgrades, pairs, relics, the song and the crow
- `icons.js`: items, level markers, status icons, shop scene. `icons2.js`: icons for upgrades, pairs, relics and events
- `run.js`: route, upgrades, economy, saves, `TUNE` difficulty numbers
- `view.js`: WebGL pipeline, effects, HUD, character window. `camp.js`: shop and start screens. `tales.js`: events, wagers, the boss reward. `info.js`: defend signal, enemy window, keyboard movement in menus. `lessons.js`: the tutorial. `flow.js`: menus and boot. `cloud.js`: login, save slots, sync, run history
- `supabase/migrations`: the database, already applied to the project

Tests: `npm install`, `pip install playwright==1.63.0` (matches the preinstalled Chromium), then `bash tests/all.sh`.
- `flow.py` practice fight, `run_flow.py` a whole first run by clicking, `replay.py` the start screen of a later run, `rules.py` parry and enemy rules, `rules_b.py` every upgrade, pair, relic, event and wager, `rules_c.py` Vigil, Maul, hard mode and the turn order preview against real fights, `keys.py` every key and menu movement, `db.py` the migration and its access rules on a local Postgres, `cloud.py` accounts and slots against a fake server
- `cloud.py live` does the same on the real project and leaves `zz_test_` players behind: delete those from auth.users
- `layout.py` every screen at 14 sizes: nothing cut off, covered or overlapping. Add new screens to it. `lessons.py` plays levels 1-3 by following the lessons
- `golden.py` replays 6 seeded fights from before the refactor under `RULE_OLD`. Do not re-record it to make it pass.
- `run_sim.py PARRY DODGE RUNS [first|hard|second|late|tales|pair:hero0,hero1] ['{"TUNE":..}']` whole runs, `sim.py` practice boss only
- `shots.py` and `sheet.py` screenshots and sprite sheets
The page loads three.js and Google Fonts from the internet.
Published copy: https://claude.ai/artifact/3WqeFqnWLv8HGGhkUvJ5g2 (private to the user). Only update it when asked.

## Code notes
- World is 400x225 units. Sprites are drawn in code from poses, with no image files.
- Game time is `now`, advanced by `step(dt)`. Use `wait()` and `tween()`, not setTimeout, for combat.
- Fight state is in `G`: `G.foes`, `G.target`, `G.h` by hero id. `G.boss` is just `G.foes[0]`. The team is `IDS`, 2 or 3 heroes, so never assume Bastion or Vesper is there.
- `RUN` is the current run (saved to localStorage, then online when logged in), `META` is what carries between runs. `practice` turns run bonuses off.
- `EM` lists the colours that glow.

## Combat rules now
- Shared skill points (max 5, see `spMax()`): basic +1, skill -1. Ultimates can fire between turns.
- Emptying Cadence causes Falter: turn delayed, +20% damage taken, next combo loses its last hit. Bosses take 35% less damage until then.
- Damage = value * 100 / (100 + DEF).
- Parry 0.11s, dodge 0.28s, both plus 0.034s grace. Mistimed parry: +25% damage taken. White flash: either works. Red: dodge only.
- Parry gives 5 energy and drains 6 Cadence. A full parried combo triggers a counter: 150% of ATK or DEF, 15 Cadence. The user says the timing is fair, so leave it alone.
- Streak drains 6, 9, 12. A dodge keeps the streak but does not add to it. A hit resets it.
- Gold flash (Final Peal): parry saves everyone, dodge still costs 35%. Red stays dodge only.
- Falter on a one-hit attack halves it, and breaks a Cantor's song. Normal enemies enrage after 8 turns.
- Tallow restores Ember (recently lost HP): basic 12%, skill 40%, ultimate 50%. Each parry adds 20% to the next heal and each dodge 10%, up to double. Each parry since the last heal also heals normal HP, 1.5 / 4 / 3% of Tallow's max HP (`MEND`, dodge half, up to 5). Without defending there is none, on purpose: even tiny flat heals doubled the wins of runs that never defend. 15/45/60 made not defending too viable.
- Elements: one ring, each beats the next: Flame, Iron, Storm, Tide, Echo, Shade, back to Flame. Strong +25% damage and +50% Cadence drain, weak -20% damage, only on hits against enemies. Heroes: Vesper Shade, Bastion Iron, Hex Storm, Tallow Flame. Vigil Storm, Maul Flame, Ode Echo, Fathom Tide. Enemies have `el` in `foes.js`.
- Shop reset: first one free in each shop, then 10, 20, 30. Pot and chest stay, sold items stay sold, the free pick never changes.
- Simulated full runs, percent won by a bot that ignores elements, wagers and events (100 to 200 runs each, so give or take 5). First run / later runs / hard: no defence 0 / 18 / 0, 40% dodge 10 / 51 / 6, 30% parry + 40% dodge 72 / 84 / 46, 60% parry + 30% dodge 100 / 100 / 92. Before phase 1: 0 / 7 / 0, 9 / 45 / 0, 71 / 89 / 27, 98 / 99 / 88. Tallow with Bastion's second weapon and never defending wins about 38, was about 25: do not let that grow.
- Practice Bellwarden wins out of 100, second weapons: no defence 37, 35% dodge 93, 30% parry + 40% dodge 100.

## Update B rules
- Fathom (Tide): any skill point spent sends the crow after the skill lands: 50% ATK, Waterlogged 2 turns. Dead target: Waterlogged enemies first, then lowest HP, else it stays put. Ultimate, 2 turns: it also dives on every parry and Waterlogged enemies take 20% more. Can join from the second run.
- Ode (Echo): starts with 3 notes, max 10, each +3% team damage. Parry +2, dodge +1, a hit costs notes. Unlocked by the first boss win.
- Free picks change rules (`BOON`, levels I and II). Stat upgrades (`UPS` only) are in the shop. Pairs (`p:xx`) only show when both heroes are on the team. Each finished run unlocks 2 of 10 more (`META.unl`), given retroactively.
- Boss reward: 1 of 3 relics, plus Ode, then Fathom, then a weapon you lack. Phase `prize`, saved, so a reload keeps it. Relics stay in `META.relics`, one per run for 2 budget.
- Events: 3 a run, before normal fights, phase `tale`, saved so a reload does not reroll. Always a way to walk away.
- Wagers: levels before normal fights, stake 25, win 100. State shows in the fight.

## Phase 1 rules
- Point cap: 5, +3 while Vigil stands, +1 with three Spare Keys, never above 8. Points already held are kept if Vigil falls.
- Vigil (Storm, lantern, they/them): never moves turns or raises plain ATK, that is Hex. Skill: +60% skill damage and +40% CRIT DMG on skills for 2 turns (3 with Small Hours). Ultimate: 3 points, +1 per perfect combo since the last one, up to 5. A perfect combo gives the next skill 30% CRIT DMG.
- Maul (Flame, gauntlets): the skill charges the basic and keeps the turn. `ch` charges, `paid` points spent, `gave` free skills used. Escape or Undo returns them. `REND` holds each stage. A charged Rend is skill damage (`skilled()`) and sends the crow once.
- Second weapons: Lights Out, Second Helping. Every two heroes have one pair, 28 in all.
- `forecast(n, act)` is the turn order, `act` the move being pointed at. A new move that drains Cadence or moves turns must be added to `drains` or `forecast`; `rules_c.py` catches it if not.
- Joining and buying a hero are pop-ups (`meet`, `forSale`). `ROLE` has the one-line description.
- Hard: enemies 20% more HP and 35% more ATK, budget 9, nobody joins free, someone always for sale from the second shop. First weapons cost nothing everywhere.
- Hungry Edge heals 9% of crits, extra healing becomes a shield up to 12% HP. Ode: every third parry in a row gives the team a 5% shield, no stacking. Bastion's shield: 11% HP + 60% DEF. Old numbers stay in `RULE_OLD` for `golden.py`.
- Shared things have no bells: coins, not chimes. Bells belong to the Belfry only. Ids kept their old names (`toll`, `mute`), because saves use them.

## Controls (chosen by the user)
- WASD and arrows only ever move: menus, targets, choosing an ally. Never bind anything else to them.
- Q basic, E skill (E again confirms an ally, Q or Escape backs out), 1-3 ultimates (4 is free), Space parry, F dodge, I enemy info, C characters. No Shift: it triggers Sticky Keys on Windows.
- Defend signals: white circle either, red triangle dodge only, gold diamond parry. The ring on the target closes at the moment of impact.
- Enemy info pauses, and will not open while defending. `FMOVES` describes the attacks; `rules.py` compares it with the real plans.

## Lessons
- `RUN.teach` holds what has been learned, null when off. On for a slot's first run, or once from How to play (`META.teach`). `META.noTeach` is set by Skip.
- One lesson per turn, in `TURNS`. Defending: the first of each kind stops the fight (`hold`), the next is slowed (`speed`). The game-time parry window never changes. Missed lesson hits are free, up to 3.
- `combat.js` calls `coach` only when `teaching()`.

## Layout
- The shop is three rows: route, middle, bottom bar. Only the middle scrolls. The price is part of the item. Tall layout below an aspect ratio of 1.3.

## Accounts and saves
- Supabase project `Last-Cadence` (ref pfkprpzdbxhzytgbpjle, org Zealous_Projects_Co), through the Composio Supabase connection that can see it. Never touch the other project there.
- Supabase logs in by email, so the login address is `<username>@players.last-cadence.invalid`. Email confirmation is off for that reason. The key in `cloud.js` is the public one.
- Saves go to localStorage first, then online. Each save has a `rev`; `save_slot` refuses a save based on an old one, and the game asks which to keep. `SEAT` is the slot this tab plays.
- `runs` holds every finished run and cannot be edited or deleted by players.
- Not built: the optional recovery email and password reset. They need a domain in Resend. The signup form says passwords cannot be reset yet.
- `vercel.json` publishes only index.html. Agreed with the user:
- Username and password, plus a clearly optional recovery email. Guest play stays, and a guest save moves into an empty slot on login.
- 3 save slots per account, each a separate playthrough with its own unlocks. Never silently overwrite a newer save from another device.
- No leaderboard planned, but something similar may come: keep an unverified record of every finished run, separate from saves.

## Phase 2 and later, agreed so far (not built, wait for the go-ahead)
- Theme: The Last Evening. The world stopped in its final hour and everyone kept doing their job until they became it. Each area is one hour, one light, one main colour plus gold.
- Area 2, the Glass Conservatory: Shearbill, Douser, Glazier, elites The Topiary and The Head Gardener, boss The Perennial. All art is locked, in `docs/concepts/conservatory`.
- The same version also needs: more skill point items, relics and the like; shopkeeper dialogue that means something; a new shopkeeper for each area, a different person (decided), in the style of the Belfry's (dark robe, hidden face, glowing eyes, odd hat), not a bright friendly villager, not weird or dystopian (pictures first). Ideas, not approved yet, are in `docs/next-version.md`.
- At least 4 areas in the end. One after noon must be evening, maybe as a choice between two evening areas. Later, but do not forget it.

## Decided by the user
- Teams of 3. Parry streaks and +1 skill point for a perfect combo are approved.
- Each boss gets one ultimate that rewards parrying; dodging it still costs some damage.
- All 6 weapons need visibly different looks, not only the swords.
- Mix of single-target, splash (main target plus partial damage to neighbours) and AoE attacks.
- Start a run with 2 characters; the third joins after 2 normal battles.
- Elite every 5 levels, boss every 15-20. Shop after every battle: better after elites, best after bosses.
- Shops sell upgrades for currency: weapon chest, new character, party heal, stat boosts for the next battle.
- Each area has its own background and theme, same art style.
- No starter characters carried over as a free unlock. After the first run, a cost budget limits what characters and weapons you can bring, plus an optional hard mode.
- Healer comes with this area. Later: another buffer, sub-DPS, character synergies.

## Approved design
Confirmed by the user. These were starting points; `foes.js`, `data.js` and `run.js` hold the tuned numbers.
- Streak drains 6, 9, 12 Cadence and resets on hit.
- Gold flash for the parry ultimate (Final Peal): parry no damage, dodge about 35%, miss full.
- 15 levels per area: elites at 5 and 10, boss at 15. Start with Vesper and Bastion, Hex joins after level 2. Save between levels.
- Free pick of 1 from 3 upgrades after each fight, on top of the shop.
- Cost budget of 13 (9 in hard mode) for 2 starters and weapons (characters 3-5, second weapons 1-3); run finds ignore it.
- Areas: Drowned Belfry (built, boss is the Bellwarden). Later: Glass Conservatory (greens, enemies heal each other), Silent Theatre (cold blue and gold, fake-out attacks).
- Bastion's basic splashes about 50%; Faultline becomes AoE.
- Normal enemies, damage is roughly what Vesper takes, no damage reduction before Falter:

| Enemy | HP | Speed | Cadence | Damage | Role |
|---|---|---|---|---|---|
| Clapper: hopping one-eyed iron clapper | 350 | Fast | 30 | 55 x2 | Teaches parrying; sometimes delays hit 2 |
| Drowned Ringer: hooded, drags rope and anchor | 800 | Slow | 60 | 140, half to neighbours | Neighbouring enemies take 25% less |
| Cantor: floating cracked mask in choir robes | 400 | Medium | 40 | 70 to all, red, every 3rd turn | Song gives an ally +1 hit; kill first |

- Encounters: level 1 two Clappers, level 2 adds a Ringer, Cantors from level 3.
- First elite: Twin Ringers sharing a rope. When one dies, the other gets faster and stronger.
- Healer: Tallow, moss robe and a censer. Restores only recently lost HP, and parries boost the healing. Joins as a recruit; teams stay at 3, so it is a swap. Must not copy Hex's buffer role.
- Defaults the user accepted: fallen heroes return at 20% HP after a fight, duplicate weapons rank up, losing ends the run, level 10 elite is the Precentor with 2 Clappers.
