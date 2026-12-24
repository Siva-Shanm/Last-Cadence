# Last Cadence

2D pixel-art, turn-based roguelike (PokeRogue loop, Star Rail / Expedition 33 combat). "Last Cadence" is a working title; the user rejected "Hollow Toll".

## Status
- Built: one boss fight. Vesper, Bastion and Hex vs the Bellwarden (3 phases), title and loading screens, character window, 2 weapons each.
- Now: build the first roguelike area. The user has approved it, so start without asking again.

## Current task (the user's own words)
> The bellwarden should be the boss of this area by the way. Design actual sprites for a lot of things btw not just text like healing in the shop, a weapon chest, everything should have an actual sprite and should not just be text only. You can introduce the healer character.
>
> Ok now, build the first area with all this. Ensure that it comes out fleshed out and dont rush anything, make sure all the art is well built and the enemies have proper designs.

"All this" means everything under "Decided by the user" and "Approved design" below.

### Suggested order
1. Refactor combat for several enemies: targeting, turn order, Cadence per enemy, clear attacker signals, single / splash / AoE. Keep the Bellwarden fight working throughout.
2. Enemies: Clapper, Drowned Ringer, Cantor, then the Twin Ringers elite. Each needs its own silhouette and idle, wind-up, attack, hit, Falter and death animation.
3. Run loop: 15 levels, rewards, currency, shop, party HP carrying over, saving between levels, Bellwarden at level 15.
4. Parry changes, Final Peal's gold flash, and a distinct look and attack effect for every weapon.
5. Healer.
6. Cost budget and hard mode, which only appear after the first run.
7. Rerun the balance simulation for whole runs, not only single fights.

### Sprites needed
Same in-code pixel style as the characters. No text-only items, and no emoji or stock icons.
- Shop: the shop scene itself, party heal, weapon chest (closed, opening, open), new character, battle boosts, currency
- Every weapon (healer's included) and every upgrade
- Level markers for normal, elite and boss
- Status effects and buffs

Look at screenshots of every sprite at game size before calling it done.

## Working with the user
- Chill tone, short answers, no filler, no emojis. Push back when something is wrong. Never make things up.
- Give each option a confidence score out of 10.
- Recheck code before calling it done.
- Original characters only. No real Pokemon sprites.

## Files
- `src/head.html`: markup and CSS
- `src/logic.js`: clock, sound, pixel rasteriser, character drawing, data, combat, turn loop
- `src/view.js`: WebGL pipeline (three.js r160 plus shaders), HUD, menus, boot
- `build.sh`: joins src/ into `index.html`. Edit src/, never index.html.
- `tests/flow.py`: click-through test. `tests/sim.py`: balance simulation.

Setup: `npm install`, `pip install playwright`, `playwright install chromium`. Then `bash build.sh && python3 tests/flow.py`.
The page loads three.js and Google Fonts from the internet.
Published copy: https://claude.ai/artifact/3WqeFqnWLv8HGGhkUvJ5g2 (private to the user)

## Code notes
- World is 400x225 units. Sprites are drawn in code from poses, with no image files.
- Game time is `now`, advanced by `step(dt)`. Use `wait()` and `tween()`, not setTimeout, for combat.
- Fight state is in `G`. The code assumes exactly one enemy (`G.boss`) and three heroes, so multi-enemy fights need a real refactor: targeting, turn order, Cadence per enemy, attacker signals.
- `EM` lists the colours that glow.

## Combat rules now
- Shared skill points (max 5): basic +1, skill -1. Ultimates can fire between turns.
- Emptying Cadence causes Falter: turn delayed, +20% damage taken, next combo loses its last hit. Bosses take 35% less damage until then.
- Damage = value * 100 / (100 + DEF).
- Parry 0.11s, dodge 0.28s, both plus 0.034s grace. Mistimed parry: +25% damage taken. White flash: either works. Red: dodge only.
- Parry gives 5 energy and drains 6 Cadence. A full parried combo triggers a counter. The user says the timing is fair, so leave it alone.
- Simulated wins out of 30, starting weapons: no defence 5, about a third dodged 14, 30% parry + 40% dodge 28. Second weapon set with no defence: 14 (still too safe).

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
Confirmed by the user. The numbers are starting points, so tune them with the simulator.
- Streak drains 6, 9, 12 Cadence and resets on hit.
- Gold flash for the parry ultimate (Final Peal): parry no damage, dodge about 35%, miss full.
- 15 levels per area: elites at 5 and 10, boss at 15. Start with Vesper and Bastion, Hex joins after level 2. Save between levels.
- Free pick of 1 from 3 upgrades after each fight, on top of the shop.
- Cost budget of 10 for 2 starters and weapons (characters 3-5, weapons 1-4); run finds ignore it; hard mode shrinks it.
- Areas: Drowned Belfry (current look, build this one now, boss is the Bellwarden). Later: Glass Conservatory (greens, enemies heal each other), Silent Theatre (cold blue and gold, fake-out attacks).
- Bastion's basic splashes about 50%; Faultline becomes AoE.
- Normal enemies, damage is roughly what Vesper takes, no damage reduction before Falter:

| Enemy | HP | Speed | Cadence | Damage | Role |
|---|---|---|---|---|---|
| Clapper: hopping one-eyed iron clapper | 350 | Fast | 30 | 55 x2 | Teaches parrying; sometimes delays hit 2 |
| Drowned Ringer: hooded, drags rope and anchor | 800 | Slow | 60 | 140, half to neighbours | Neighbouring enemies take 25% less |
| Cantor: floating cracked mask in choir robes | 400 | Medium | 40 | 70 to all, red, every 3rd turn | Song gives an ally +1 hit; kill first |

- Encounters: level 1 two Clappers, level 2 adds a Ringer, Cantors from level 3.
- First elite: Twin Ringers sharing a rope. When one dies, the other gets faster and stronger.
- Healer: restores only recently lost HP, and parries boost the healing, so defending still matters. Joins the roster as a recruit; teams stay at 3, so it is a swap. Name, look, weapon type, kit and 2 weapons are still to be designed. It should cover stats like the others do and must not copy Hex's buffer role.
