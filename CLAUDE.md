# Last Cadence

2D pixel-art, turn-based roguelike (PokeRogue loop, Star Rail / Expedition 33 combat). "Last Cadence" is a working title; the user rejected "Hollow Toll".

## Status
- Built: the first area, the Drowned Belfry. 15 levels, 3 normal enemies plus late variants, elites at 5 and 10, the Bellwarden at 15, shop, free picks, saves, Tallow the healer, cost budget, hard mode. The single Bellwarden fight is still there as practice.
- Next: the user replays it with the new keys, defend signals, enemy window and Tallow buff. Then accounts and cloud saves (Supabase), then Vercel, both through Composio; see Planned. Glass Conservatory is not started; ask before starting it.
- There is no shop after the boss yet, because the run ends there until a second area exists.

## Working with the user
- Chill tone, short answers, no filler, no emojis. Push back when something is wrong. Never make things up.
- Give each option a confidence score out of 10.
- Recheck code before calling it done.
- Original characters only. No real Pokemon sprites.

## Files
`build.sh` joins src/ into `index.html` in the order below. Edit src/, never index.html.
- `head.html`: markup and CSS
- `core.js`: clock, sound, pixel rasteriser. `scene.js`: fallback background
- `heroes.js`: hero drawing and weapon sprites. `bellwarden.js`: boss drawing
- `data.js`: heroes, weapons, costs, moves. `foes.js`: enemies (stats, plans, drawing)
- `combat.js`: rules, hero moves, enemy turns, turn loop
- `icons.js`: items, level markers, status icons, shop scene
- `run.js`: route, upgrades, economy, saves, `TUNE` difficulty numbers
- `view.js`: WebGL pipeline, effects, HUD, character window. `camp.js`: shop and start screens. `info.js`: defend signal, enemy window, keyboard movement in menus. `flow.js`: menus and boot

Tests: `npm install`, `pip install playwright==1.63.0` (matches the preinstalled Chromium), then `bash tests/all.sh`.
- `flow.py` practice fight, `run_flow.py` a whole run by clicking, `rules.py` parry and enemy rules, `keys.py` every key and menu movement
- `golden.py` replays 6 seeded fights from before the refactor under `RULE_OLD`. Do not re-record it to make it pass.
- `run_sim.py PARRY DODGE RUNS [first|hard|second]` whole runs, `sim.py` practice boss only
- `shots.py` and `sheet.py` screenshots and sprite sheets
The page loads three.js and Google Fonts from the internet.
Published copy: https://claude.ai/artifact/3WqeFqnWLv8HGGhkUvJ5g2 (private to the user). Only update it when asked.

## Code notes
- World is 400x225 units. Sprites are drawn in code from poses, with no image files.
- Game time is `now`, advanced by `step(dt)`. Use `wait()` and `tween()`, not setTimeout, for combat.
- Fight state is in `G`: `G.foes`, `G.target`, `G.h` by hero id. `G.boss` is just `G.foes[0]`. The team is `IDS`, 2 or 3 heroes, so never assume Bastion or Vesper is there.
- `RUN` is the current run (saved to localStorage), `META` is what carries between runs. `practice` turns run bonuses off.
- `EM` lists the colours that glow.

## Combat rules now
- Shared skill points (max 5): basic +1, skill -1. Ultimates can fire between turns.
- Emptying Cadence causes Falter: turn delayed, +20% damage taken, next combo loses its last hit. Bosses take 35% less damage until then.
- Damage = value * 100 / (100 + DEF).
- Parry 0.11s, dodge 0.28s, both plus 0.034s grace. Mistimed parry: +25% damage taken. White flash: either works. Red: dodge only.
- Parry gives 5 energy and drains 6 Cadence. A full parried combo triggers a counter. The user says the timing is fair, so leave it alone.
- Streak drains 6, 9, 12. A dodge keeps the streak but does not add to it. A hit resets it.
- Gold flash (Final Peal): parry saves everyone, dodge still costs 35%. Red stays dodge only.
- Falter on a one-hit attack halves it, and breaks a Cantor's song. Normal enemies enrage after 8 turns.
- Tallow only restores Ember (recently lost HP): basic 12%, skill 40%, ultimate 50%. Each parry adds 20% to the next heal and each dodge 10%, up to double. 15/45/60 made not defending too viable.
- Simulated full runs won out of 200 by a bot. First run / later runs / hard: no defence 2 / 15 / 0, 40% dodge 32 / 93 / 0, 30% parry + 40% dodge 149 / 179 / 51, 60% parry + 30% dodge 197 / 199 / 180. Starting Tallow with Bastion's second weapon and never defending wins 59, the weak spot to watch.
- Practice Bellwarden wins out of 100, first / second weapons: no defence 13 / 35, 35% dodge 59 / 77, 30% parry + 40% dodge 96 / 100.

## Controls (chosen by the user)
- WASD and arrows only ever move: menus, targets, choosing an ally. Never bind anything else to them.
- Q basic, E skill (E again confirms an ally, Q or Escape backs out), 1-3 ultimates (4 is free), Space parry, F dodge, I enemy info, C characters. No Shift: it triggers Sticky Keys on Windows.
- Defend signals: white circle either, red triangle dodge only, gold diamond parry. The ring on the target closes at the moment of impact.
- Enemy info pauses, and will not open while defending. `FMOVES` describes the attacks; `rules.py` compares it with the real plans.

## Planned: accounts and saves (agreed, not started)
- Supabase username and password, plus a clearly optional recovery email. Guest play stays, and a guest save moves into an empty slot on login.
- 3 save slots per account, each a separate playthrough with its own unlocks. Never silently overwrite a newer save from another device.
- No leaderboard planned, but something similar may come: keep an unverified record of every finished run, separate from saves.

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
- Cost budget of 12 (10 in hard mode) for 2 starters and weapons (characters 3-5, weapons 1-4); run finds ignore it.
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
