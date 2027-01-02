# Last Cadence

2D pixel-art, turn-based roguelike (PokeRogue loop, Star Rail / Expedition 33 combat). "Last Cadence" is a working title; the user rejected "Hollow Toll".

## Status
- Built: 35 levels in three areas. The Drowned Belfry (1 to 13, elites 5 and 9, the Bellwarden at 13), the Glass Conservatory (14 to 25, elites 17 and 21, the Perennial at 25) and the Violet Terminus (26 to 35, two elites, the Duskwyrm at 35). Music for all of it. Trials for every hero, a boss trial, a defence trainer, the book, shop, free picks, saves, hard mode.
- Updates A and B and phases 1 and 2 of `docs/next-version.md` are built and played. Versions 0.7 and 0.8 are built and played. Version 0.9 is built and played. Versions 0.10, 0.11 and 0.12 (sections below, the newest win) are built, waiting to be played. Next is `docs/ideas.md`, nothing is started.
- Accounts and cloud saves are live on Supabase, the site is on Vercel. Password reset waits for an email domain. 
- No daily run.

## Working with the user
- Chill tone, short answers, no filler, no emojis. Push back when something is wrong. Never make things up.
- Give each option a confidence score out of 10.
- Recheck code before calling it done.
- Every update that adds a currency, an unlock or anything to own also gets a line in `TOOLS` (`tools.js`), so the user can give it to themselves. Asked for by the user, for every update.
- `docs/ideas.md` is the list of everything for later. Whatever the user says for the future, or "down the line", goes in there in the same turn. Read it when they ask what to build next or whether they forgot something, and remind them. Asked for by the user.
- Original characters only. No real Pokemon sprites.
- New names stay away from music: the user finds the game too music themed already. Refrains was agreed before that and stays. No plain everyday words as names either.
- Enemies keep the worker-and-tool idea, but how good the design looks comes first most of the time. Asked for by the user.

## Files
`build.sh` joins src/ into `index.html`, `src/sounds/*.mp3` into `sounds.js` and `src/music/*.mp3` into `music/` (both not in git, Vercel builds them). Edit src/, never index.html.
- `head.html`: markup and CSS
- `core.js`: clock, sound, pixel rasteriser. `scene.js`: fallback background
- `glass.js`: the Conservatory's plants, glasshouse, foes and the Perennial (drawings and poses). `gardeners.js`: their stats, plans and attack effects. `keepers.js`: the Potter and the potting shed
- The Terminus: `station.js` (foes), `duskwyrm.js` and `duskwyrm_ult.js` (the boss), `station_clips.js` (every move as a clip), `station_rules.js` (playing clips, stats, plans), `station_place.js` (background), `porter.js` (shopkeeper and shop)
- `music.js`: which tune plays when. The tunes are written in `docs/concepts/music` (`pieces.py`, `fights.py` for areas' fights and bosses, `train.py` for the Duskwyrm's sounds, `bosses.py` for how bosses arrive and die, `check.py`)
- `entrance.js`: how each boss arrives (`enter`) and goes (`fin`; the Duskwyrm's is in `station_rules.js`)
- `sound.js`: plays the recordings, which piece of a sound belongs to which moment. `skins.js`: the 8 skins. `arms.js`: the 8 newer general weapons and every hero's version of a shared weapon
- `heroes.js`: hero drawing and weapon sprites. `heroes2.js`: Fathom, the crow and Ode. `heroes3.js`: Maul, Vigil and the crystal lion. `bellwarden.js`: boss drawing
- The four of 0.10: `four.js` (drawings, poses, bows, polearms), `four_skins.js`, `four_rules.js` (what they add to the rules), `four_moves.js` (the clip engine: `play(c, name, len, cues)`), then `four_moves2.js` Sagitta, `four_moves3.js` Harrow and Velella, `four_moves4.js` Ocellus
- `data.js`: heroes, weapons, costs, moves. `foes.js`: enemies (stats, plans, drawing)
- `combat.js`: rules, hero moves, enemy turns, turn loop
- `pride.js`: Maul's and Vigil's moves, charging, and `sol`/`solB` (solid shapes drawn over or behind the fighters)
- `boons.js`: free upgrades, pairs, relics, the song and the crow
- `elites.js`: the four newer elites, drawings, plans and attack effects. `refrain.js`: Refrains, Duskmarks and Crossroads, with their pictures. `recap.js`: what a run looked like, written down and shown
- `icons.js`: items, level markers, status icons, shop scene. `icons2.js`: icons for upgrades, pairs, relics and events
- `keep.js`: sparks, Keepsakes, who can turn up, deeds, and `ready()`, which brings old saves up to date. `marks.js`: achievements, Mirrors, buying heroes and the window for all of it. `talk.js`: everything the shopkeepers say
- `run.js`: route, upgrades, economy, saves, `TUNE` difficulty numbers
- `title.js`: the two title pictures. `settings.js`: the settings and pause window. `tools.js`: the testing section in it. `view.js`: WebGL pipeline, effects, HUD, character window. `camp.js`: shop and start screens. `tales.js`: events, wagers, the boss reward. `info.js`: defend signal, enemy window, keyboard movement in menus. `lessons.js`: the tutorial. `controls.js`: every key and the controller. `trials.js`: hero trials, boss trial, defence trainer. `book.js`: the book and past runs. `flow.js`: menus and boot. `cloud.js`: login, save slots, sync, run history
- `supabase/migrations`: the database, already applied to the project

Tests: `npm install`, `pip install playwright==1.63.0` (matches the preinstalled Chromium), then `bash tests/all.sh`.
- `trials.py [FOLDER/] [hero ...]` plays every hero trial, every attack in the trainer, the book and past runs. `controls.py` changed keys and a fake controller. `layout.py text=1.25` the same screens with the largest text
- `flow.py` practice fight, `run_flow.py` a whole first run by clicking, `replay.py` the start screen of a later run, `rules.py` parry and enemy rules, `rules_b.py` every upgrade, pair, relic, event and wager, `rules_c.py` Vigil, Maul, hard mode and the turn order preview against real fights, `rules_d.py` all of phase 2 and saves from before it, `rules_e.py` version 0.7 and part 1 of 0.8, `rules_f.py` every weapon, who owns it, chests, `rules_g.py` everything new in 0.9, `rules_h.py` the four heroes of 0.10 with every move, Duskmark, pair and weapon, and the damage counter, `rules_i.py` everything new in 0.12, `entrance.py` how bosses arrive and go (`grand` is off in every other test but `run_flow.py`), `music.py` the tunes, `tools.py` the testing section, `sounds.py` the recordings, `bosses.py` 18 teams with ordinary builds against all three bosses (a permanent check, `BOSSES=` for one of them, that any team can win), `keys.py` every key and menu movement, `db.py` the migration and its access rules on a local Postgres, `cloud.py` accounts and slots against a fake server
- `cloud.py live` does the same on the real project and leaves `zz_test_` players behind: delete those from auth.users
- `layout.py` every screen at 14 sizes: nothing cut off, covered or overlapping. Add new screens to it. `lessons.py` plays levels 1-3 by following the lessons
- `golden.py` replays 6 seeded fights from before the refactor under `RULE_OLD`. Do not re-record it to make it pass.
- `run_sim.py PARRY DODGE RUNS [first|hard|second|late|tales|pair:hero0,hero1] ['{"atk3":[7,0.3],"path":1,"keep":1,"from":1,"w":{"vesper":3}}']` whole runs (numbers of `TUNE` go at the top level, `"TUNE":{..}` does nothing), `arms_sim.py` every weapon on every hero against both bosses (about 1 minute), `sim.py` practice boss only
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
- Simulated runs (100 each, give or take 5) by a bot that ignores elements, wagers, events and restarts. Percent past the Bellwarden / percent winning at level 25:

| | first run | later runs | hard |
|---|---|---|---|
| no defence | 1 / 0 | 12 / 1 | 0 / 0 |
| 40% dodge | 27 / 1 | 48 / 23 | 1 / 0 |
| 30% parry + 40% dodge | 79 / 54 | 88 / 72 | 39 / 24 |
| 60% parry + 30% dodge | 100 / 99 | 98 / 96 | 89 / 83 |

  Later runs with every Keepsake (but no restarts) and every bond: no defence 44 / 21, 40% dodge 82 / 69, 30% parry + 40% dodge 96 / 93. Tallow with Bastion's second weapon and never defending: 21 / 1, do not let that grow.
- Perennial at full HP, ordinary build, 30% parry + 40% dodge, wins out of 100: Vesper with Bastion and Hex 86, with Hex and Tallow 82, with Hex and Ode 58, with Bastion and Tallow 98. Hard about half that.
- Practice Bellwarden wins out of 100, second weapons: no defence 37, 35% dodge 93, 30% parry + 40% dodge 100.

## Update B rules
- Fathom (Tide): any skill point spent sends the crow after the skill lands: 50% ATK, Waterlogged 2 turns. Dead target: Waterlogged enemies first, then lowest HP, else it stays put. Ultimate, 2 turns: it also dives on every parry and Waterlogged enemies take 20% more. 
- Ode (Echo): starts with 3 notes, max 10, each +3% team damage. Parry +2, dodge +1, a hit costs notes. Unlocked by the first boss win.
- Free picks change rules (`BOON`, levels I and II). Stat upgrades (`UPS` only) are in the shop. Pairs (`p:xx`) only show when both heroes are on the team. Each finished run unlocks 2 of 10 more (`META.unl`), given retroactively.
- Boss reward, after both bosses: 1 of 3 relics, plus Ode, then Fathom, Vigil, Maul, then a weapon you lack. Phase `prize`, saved, so a reload keeps it. Relics stay in `META.relics`, one per run for 2 budget.
- Events: 3 a run, before normal fights, phase `tale`, saved so a reload does not reroll. Always a way to walk away.
- Wagers: levels before normal fights, stake 25, win 100. State shows in the fight.

## Version 0.12 rules (newest)
- `PER` 13, `NOON` 25, `LEVELS` 35. `ready()` moves 25-level saves over: runs finished before stay finished (`m.noon`), a run left at the Perennial's reward goes on. A win is the Duskwyrm.
- From level 26 on a free pick only every second fight (`hasPick`). No choice of ways into the Terminus. Elites: Cindermane and The Lord of Departures, `RUN.rail` says who comes first. Numbers: `hp3`, `atk3`, `elite3`, `boss3Hp`, `boss3Atk` in `TUNE`. It has to stay harder than the Conservatory.
- Foes of the area are clips (`CLIP3`), not poses: `playClip`, `clipTo` puts the blow on the moment the defence is judged, a clip never decides anything. `*` is the Dusk version, recoloured. Her umbrella (Veiled Fencer) soaks 30% until her Cadence is under half.
- The Duskwyrm: phase 2 puts out the clock and it flies (`f.fly`, place `AT3+1`). The Last Departure charges for a turn and can be stopped by a Falter; long the first time in a fight, short after (`f.sung`). Gold.
- Hard: each boss has one more attack from its second phase on (`HARDM`, `rough`). Only in hard runs, never in trials or the trainer.
- Less depends on winning: Ode joins after reaching the Bellwarden 3 times (`GATE`) or beating it, sparks for new levels, achievements for reaching the Terminus.
- Music: `tuneNow()` is the only place that decides. Asked for by the user: every area, future ones too, has its own quiet tune (`belfry`) and its own, far more intense fight tune (`belfry2`, layer 2 for elites), bosses a step above that, all of it dramatic, the title like the end of the world (its clock ticks in real seconds). Fights come in at one of a few places (`DOOR`). A boss starts on layer 1, its second half adds 2. The Duskwyrm is different: silence while it swallows the clock, then a tune of its own in the air (`wyrm2`). Fights are in `fights.py`: the user found the first ones too chill, so a fight has a real kit with a backbeat, guitars, and everything else ducking under the drums. `musLevel` takes 3 to 4 dB off while an enemy attacks, or the defend signals drown. New tune: `TUNES` with its exact loop length, the file has 0.25 s more on both ends. `SET.mus`.
- Bosses, future ones too, have an entrance and an end of their own, each with one recording (`in-<id>`, `end-<id>`) whose times match the code. Asked for by the user. `still()` hides the buttons and stops the music meanwhile, so the tune starts when the fight does. Restarts and resumed fights skip the entrance (`enc.short`).
- Energy: the four heroes of 0.10 had no energy from basic and skill until 0.12 (wrapper at the end of `four_moves4.js`, 20 and 30).
- Ocellus: team parries store 2 attacks, his own 3, and every parry strikes back. Missing must not make him useless: dodges store 1, in the stance a hit or dodge counts half, a mistimed parry costs nothing extra. A whole attack parried in the stance opens his eyes at once. Eyes Open: 500% ATK, 180% more a parry, half to everybody but the target (`OCE.side`). The user found it far too strong at 220% and full damage to all (16k at level 8): compare heroes against groups too, not only bosses. Asked for by the user: about as strong as Maul, mostly a bit stronger.
- Sagitta: energy from skill and free shot, her turn comes 40% sooner when somebody Falters (`SAG.rush`), Briarwork on a Faltered enemy pushes its turn back 15%, twice a Falter (`SAG.nail`). Harrow's arrow makes a Falter last longer (`HAR.slip`), this replaces the older rule that he never does.
- Enemy turns until the win, same two partners, Bellwarden / Perennial / Duskwyrm, 30% parry + 40% dodge: Maul 9 / 10 / 14, Ocellus 9 / 10 / 16, Sagitta 8 / 9 / 8 (Shade beats Flame). 60% + 30%: 8 / 9 / 12, 7 / 8 / 13, 7 / 7 / 7.
- 100 runs each, same bot, percent past the Bellwarden / past the Perennial / winning at level 35. Older tables end at 25.

| | first run | later runs | hard |
|---|---|---|---|
| no defence | 1 / 0 / 0 | 17 / 4 / 2 | |
| 40% dodge | 28 / 8 / 0 | 59 / 35 / 24 | |
| 30% parry + 40% dodge | 90 / 72 / 52 | 91 / 85 / 74 | 49 / 26 / 15 |
| 60% parry + 30% dodge | | 100 / 100 / 96 | 91 / 87 / 67 |

  Never defending, 60 runs, past the Bellwarden / winning: Tallow and Bastion with his signature 28 / 0, Tallow and Velella 22 / 2, do not let that grow. All 18 teams beat the Duskwyrm at 30% + 40%: 33 (Fathom, Vigil, Tallow) to 97 percent of fights.
- The wyrm is redrawn 30 times a second (`b.pic` in `view.js`), it costs four times what the Bellwarden does. Sprites this big flash pale instead of white (`done(2)`).
- Six or more free gifts scroll by themselves (`#cpick`), so the shelf stays in place.

## Version 0.11 rules
- Keys: `ACTS` in `controls.js` is the only list (keyboard, controller, when it applies). Never compare a key anywhere else, ask `useAct` or `keyName(action)`. Changes are in `SET.keys`, per device. Arrows and WASD always move and cannot be given to anything, Escape always backs out. A taken key swaps, or the note says what is in the way.
- Controller: `padPoll` runs once a frame before the game moves. Only tested with a fake one.
- Text size is `--fs` on `:root`: new CSS writes body text as `calc(var(--fs)*18px)`. On screens under 430px the fight itself stays at 1. `SET.sig` scales the defend signals, never the timing.
- Trials (`TRIAL` in `trials.js`): any hero, owned or not. Team from simulating all 220 teams. A new hero needs an entry with goals. `told(hero, move)` hears about every move, `held` lets the last enemy get back up until every goal is done, `need` tops up energy or points. They pay nothing and save nothing. `lent` keeps the player's own practice team as it was.
- Trainer: `drillList(foe)` takes the attacks from `FMOVES`, `f.drill` replaces the plan. It can be left in the middle of an attack, real fights cannot.
- The book: `META.seen` (`f` enemies, `u` upgrades, pairs, relics), written by `see()`, never in practice or skipped runs. Weapons and heroes come from `META.known`. `ready()` fills it in for older saves.
- Past runs: `notePast` keeps 40 a slot on the device, `runs.recap` keeps it online. `snapRun` has everything `recap(won, box, room)` needs. Runs from before have totals only. Apply a migration before the client that needs it goes live: a refused row (400) is dropped.
- Vesper's touch-up: the user turned down both redraws (`touchup.js`). Her original eyes, face and coat stay, only the hair is longer (length 2, in since 0.12).

## Version 0.10 rules
- Twelve heroes, two new weapon types. Polearms: Ocellus and Velella. Bows: Sagitta and Harrow. 3 or 4 pairs for each new hero, not one with everybody. `isFour(id)`. Numbers in `OCE`, `SAG`, `HAR`, `VEL`. All of it is off under `RULE_OLD` (`RULE.arms`).
- Ocellus (he, Echo, parry damage): each parry of the team is stored (`eyes`, his own twice, at most 10). Skill Heavy Lids: a stance (`stance`), enemies aim at him, 40% less damage, and his next basic becomes Eyes Open, bigger for each parry since (`seen`). Ultimate: one strike for each stored parry (`volleys`).
- Sagitta (she, Shade, Falter damage): Cadence she would drain from an enemy in Falter becomes damage (`cadHit`, `sagConv`). Whenever somebody Falters she shoots for free (`G.fair`, `fairGame()`, after the move). Ultimate: Violet Hour (`dusk` on the fighter) for a few turns, other animations and a small damage boost.
- Harrow (he, Iron, Falter support): his skill leaves an arrow in one enemy (`pin`), which adds 40% to every drain. His ultimate takes at most 60% of a full bar (`rowCad`), so it never empties one by itself. Since 0.12 his arrow also makes a Falter last longer.
- Velella (she, Tide, half healer): hits on an enemy in Falter heal whoever lands them (`sips`, `sip()`), 4 times a Falter. Parries fill her glass (`fill`, a fifth each, dodges half) and the skill heals more for it. Ultimate: heals by what it deals. Keep healing tied to parries: flat healing only helps those who never defend.
- Moves are clips drawn on a clock. A clip never decides anything: damage happens in its cues. Ocellus' parries (`warded`) run beside the rules, so the parry timing is untouched, and he skips most of the shared parry flash.
- A hit marked `quick` is one of many small ones: quiet sound, small number.
- Damage counter: `tally(v)` adds up everything one attack did to all enemies, `G.act` says which attack, `showTally()` draws it top right.
- `HIRE`: Ocellus 35 after 100 parries, Sagitta 35 after 30 Falters, Harrow 30 after 5 elites, Velella 25 after reaching the Conservatory.
- The bots play them by `BOT4` in `tests/harness.py`. A bot that renewed Ocellus' stance instead of attacking made him look half as strong as he is: check the bot before the hero.
- `run_sim.py` also takes `"hard":1` with pairs, and `"OCE":{..}` and so on to try numbers. `TEAMS="a+b+c" bosses.py` tests single teams.
- 100 runs each, same bot, past the Bellwarden / winning. First run: no defence 0 / 0, 40% dodge 24 to 46 / 1 to 11, 30% parry + 40% dodge 77 to 89 / 60 to 74, the same as 0.9 measured on the same day. Later runs 19 / 4, 43 / 30, 94 / 83. Hard 54 / 30. Bastion and Velella never defending 18 / 6, Tallow and Velella 21 / 5, do not let that grow.

## Version 0.9 rules
- Refrains (`REFRAIN`): every free upgrade belongs to one of five. `refHas(k)` counts, level II as two, pairs not at all. `ref(k, n)` asks for a step (2, 4, 6, 8). A new upgrade in `BOON` has to go into one.
- Duskmarks (`DUSK`): after an elite, 2 at random for heroes who were in the team that beat it, keep 1 for this run. `RUN.omen` is the offer (blocks the climb, saved), `RUN.dusk` what you have. `dusk(id)` has it, `dm(id)` has it and the hero stands. Every new hero needs three.
- Both are off in practice and for `golden.py`. Whatever deals damage, drains Cadence or moves turns is in `foretell`, `drains` and `forecast`; `rules_c.py` and `rules_e.py` roll them at random. Ultimates that hit take their numbers from `ULTS`.
- Crossroads: `RUN.roads` is rolled when the shop opens, phase `cross`, then `RUN.next` and `RUN.road` (what it pays). Not for elites, bosses, levels 1 and 2, the first after the Bellwarden, or lesson fights. Always easy against going the harder way wins about equally often: check with `"road":0` and `"road":1` in `run_sim.py`. The Folded Map shows a third road. Shopkeepers only warn about enemies on every road (`onAll`).
- Two elites for each elite level: Twin Ringers or Bellfounder, Precentor or Clockwinder, Topiary or Vivarium, Head Gardener or Orchid. `leader(enc)` names them, never the level. Hooks: `tip(f)` on Falter, `look1` picks a pose, `soak`, `might`, `sting`.
- Recap: `RUN.rec` (see the top of `recap.js`), under 6 KB. `G.rec` is the current fight, `G.move` the name of the attack that is running.
- Ode's skill is called Twicetold, so Refrain means one thing.
- 100 runs each, same bot, percent past the Bellwarden / percent winning. First run: no defence 1 / 0, 40% dodge 30 / 6, 30% parry + 40% dodge 90 / 73. Later runs: 20 / 2, 60 / 42, 89 / 80. Hard 30% parry + 40% dodge 49 / 22. Tallow and Bastion with signatures, never defending: 15 / 1. The older tables here are from before the enemies got stronger to match.

## Version 0.8 rules
- Weapons have types, two heroes share each (`TYPE`): Blades Vesper and Fathom, Gauntlets Bastion and Maul, Staves Hex and Ode, Lanterns Tallow and Vigil. A hero has five: 1 signature (`SIG`), the general one they start with (`GEN`), their partner's, and 2 newer ones. Places 0 and 1 are what old saves mean, 2 is the partner's, 3 and 4 the newer ones. Hex and Vigil have the signature at 0, everyone else at 1.
- Never ask for a slot number. `wears(c,'jade')` for a fighter, `arm('veil')` for anyone standing, `armed(id,w)` by hero id. `RULE.arms` is off in `RULE_OLD`, for `golden.py`.
- General effects (`GENERAL`) never name a hero's move and use the hero's main stat (Bastion DEF, Tallow HP). A new one that deals damage, drains Cadence or moves turns goes into `foretell`, `drains` or `forecast`.
- `owns(map,i,k)`: a general weapon found by one belongs to both, once both are known. Deeds earn the signature. Signatures should not be weaker than the starting weapon: `arms_sim.py` shows it.
- Chests: two different things, take one (`RUN.loot`, saved, the climb waits for it). Events still give one thing.
- Heroes for sparks (`HIRE`): Fathom 20 after any run, Vigil 30 after 20 perfect combos, Maul 45 after reaching level 20. Ode is the Bellwarden's reward. Tickets and bonds are gone, old ones were paid back.
- Mirrors: 4 shards make one (1 a boss, 2 in hard), or 30 sparks, 5 more for each one bought. One gives a random skin you do not own. Skins change looks only. `META.mir`, `META.skins`.
- Damage is always a whole number. Hard only: Twin Ringers hit 15% softer, and the Perennial's first attack cannot defeat anyone from full HP.
- Sounds: every hero, future ones too, has their own ultimate sound. `sounds.py` renders every recording and measures it: 0.8 first shipped with all of them silent, because only the timing was tested. No skill point sound, no element sounds. The impact has to land on the hit at every attack speed.
- Testing section of the settings (`TOOLS`): adds sparks, Mirrors, heroes, weapons, coins and so on to the real save. Only with the `skip` flag and a slot. The first step keeps a copy (`before`, per slot, this device only) for the undo, which works from the title. A run changed this way (`RUN.test`) is not sent to `runs`.
- The user dislikes joke names. Weapon names are locked, ids stay when a name changes.
- 100 to 300 runs each, same bot as in the table above, percent past the Bellwarden / percent winning: later runs no defence 12 / 1, 40% dodge 57 / 27, 30% parry + 40% dodge 91 / 78. Hard 30% parry + 40% dodge 51 / 25. All about the same as before the weapons, hard slightly easier. Tallow and Bastion with signatures, never defending: 21 / 0.

## Version 0.7 rules
- 25 levels: `PER` 13, `LEVELS` 25, `ELITES`. Runs are `v:2`; `relay()` moves a 30-level run over (`OLD30`) and `META.lay` marks a slot that was moved. Never change the numbers without a new map.
- Vesper, Bastion, Hex and Tallow turn up in runs. Fathom, Vigil and Maul are bought with sparks. Ode is still the Bellwarden's reward. Once met, everyone turns up in runs.
- 22 Keepsakes for about 170 sparks, mostly new options. Hard ignores those in `SOFT` and pays double sparks. A finished run pays 1 for every 4 levels, 6 more for winning.
- Achievements: `FEATS`, checked by `feat(kind, value)`. Not in practice or skipped runs.
- Restarts: 2 a run, 1 in hard, +1 with Second Wind. Also offered after a defeat. A fight left halfway goes on from the same turn (`RUN.mid`, saved by `midSave` at the start of every turn), so leaving is no free restart. A new number or flag on a fighter is saved by itself; anything else has to be added to `midSave` and `resume`.
- Turn order: `foretell()` says who a move is sure to defeat (no lucky crits), crossed out in the order. A new or changed move must be added there; `rules_e.py` compares it with real fights.
- Maul's ultimate: +4% damage for each skill point the team used this fight (`G.used`), at most 80%. Feedback: a hit costs 3 notes, a parry on a full song hits the attacker for 90% ATK (`BLAST`).
- The thin heroes got more HP and DEF, and `TUNE.hardy` (20% max HP) past the Bellwarden for everyone but Bastion and Tallow. Old numbers are in `RULE_OLD.st`.
- The pot before a boss heals to full at the normal price. For teams without a defender or healer (`bold()`): Second Breath, Light Armour, Victory Lap, and Field Dressing.
- Bosses are tuned for ordinary builds, not scaled to the player: Vesper, Bastion, Hex and Tallow must always be able to win without Keepsakes.
- `SET` holds the settings of this device (`lastcadence.settings`), not of the save. Attack speed never changes a defence. Title: The Road Out until a run is finished, then The Last Fire. Heroes not met yet are shadows.
- No loading screen: a short fade. What it said is the Story tab of the character window.
- First start asks: account (recommended) or guest, and says a guest save can be lost. One reminder after the first run.
- Skipping ahead: only accounts with `skip` in Supabase `app_metadata` (set for the user's own). Such a run (`RUN.skip`) changes nothing outside itself.
- `Escape` in a fight: `preventDefault` before opening the window, or the browser closes it again at once.

## Phase 1 rules
- Point cap: 5, +3 while Vigil stands, +1 with three Spare Keys, never above 8. Points already held are kept if Vigil falls.
- Vigil (Storm, lantern, they/them): never moves turns or raises plain ATK, that is Hex. Skill: +60% skill damage and +40% CRIT DMG on skills for 2 turns (3 with Small Hours). Ultimate: 3 points, +1 per perfect combo since the last one, up to 5. A perfect combo gives the next skill 30% CRIT DMG.
- Maul (Flame, gauntlets): the skill charges the basic and keeps the turn. `ch` charges, `paid` points spent, `gave` free skills used. Escape or Undo returns them. `REND` holds each stage. A charged Rend is skill damage (`skilled()`) and sends the crow once.
- Every two heroes have one pair, 28 in all.
- `forecast(n, act)` is the turn order, `act` the move being pointed at. A new move that drains Cadence or moves turns must be added to `drains` or `forecast`; `rules_c.py` catches it if not.
- Joining and buying a hero are pop-ups (`meet`, `forSale`). `ROLE` has the one-line description.
- Hard: enemies 20% more HP and 35% more ATK, budget 9, nobody joins free, someone always for sale from the second shop. First weapons cost nothing everywhere.
- Hungry Edge heals 9% of crits, extra healing becomes a shield up to 12% HP. Ode: every third parry in a row gives the team a 5% shield, no stacking. Bastion's shield: 11% HP + 60% DEF. Old numbers stay in `RULE_OLD` for `golden.py`.
- Shared things have no bells: coins, not chimes. Bells belong to the Belfry only. Ids kept their old names (`toll`, `mute`), because saves use them.

## Phase 2 rules
- `isBoss`, `isElite`, `kindOf`, `areaOf`. The Bellwarden counts as a win right away (`META.wins`), a finished run is `META.full`, and `META.runs` goes up only when the run ends.
- After the Bellwarden: relic (worn at once, or a swap), a hero who comes along (hard: only remembered), everyone healed, the best shop, then phase `path`. Long Gallery: small groups, 10% heal after fights. Overgrown Wing: more enemies, 50% more coins, one more free pick, free chest after elites. Bots win both about equally often.
- The next fight (`RUN.next`) is rolled when the shop opens, so shopkeeper hints are always true.
- `setPlace(n)` swaps light, background and embers. Every boss-specific thing hangs on its `FOE` entry (`ph, at, soak, drained, down, up, next, wake, words, big`), the Bellwarden is the default.
- Perennial: five petals follow her Cadence, each soaks 10%. Gold is about 1 attack in 6 in the area (`rules_d.py` keeps it between 10 and 25%). `META.gold` marks the one-time gold card.
- Sparks: `SPARK` for reaching a level the first time, 1 for each elite passed again, 3 for the Bellwarden.
- `META.old` marks slots from before phase 2. `RUN.cast` is at most 4 new faces a run.
- Deeds (`DEED`) earn the existing second weapons. Goals were set from simulated fights: rare in a normal fight, likely in a boss fight.
- Dialogue: `KEEPER[area]`, two short sentences at most, one piece of story a run (`META.tell`). Potter and Verger know each other.
- `spent(n)` is called for every skill point used, `canSpend()` says if a skill is possible (Open Tab goes to -2).

## Controls (chosen by the user)
- WASD and arrows only ever move: menus, targets, choosing an ally. Never bind anything else to them.
- Q basic, E skill (E again confirms an ally, Q or Escape backs out). These are the defaults, all but the arrows can be changed, 1-3 ultimates (4 is free), Space parry, F dodge, I enemy info, C characters, Escape steps back or opens the menu. No Shift: it triggers Sticky Keys on Windows.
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
- `vercel.json` publishes index.html, sounds.js and music/. Agreed with the user:
- Username and password, plus a clearly optional recovery email. Guest play stays, and a guest save moves into an empty slot on login.
- 3 save slots per account, each a separate playthrough with its own unlocks. Never silently overwrite a newer save from another device.
- No leaderboard planned, but something similar may come: keep an unverified record of every finished run, separate from saves.

## Later, agreed so far (not built, wait for the go-ahead)
The full list is `docs/ideas.md`. Every area, future ones too, has two possible elites for each elite level.
- Theme: The Last Evening. The world stopped in its final hour and everyone kept doing their job until they became it. Each area is one hour, one light, one main colour plus gold.
- Polearms, bows and the four heroes are built (0.10). Their design notes: `docs/version-0.10.md`, drawings in `docs/concepts/weapons` and `docs/concepts/falter`.
- Each area has a new shopkeeper, a different person, in the style of the Belfry's (dark robe, hidden face, glowing eyes, odd hat), never a bright friendly villager. The user liked the Steeper (mushroom hat, tea) for a later area: drawing in `docs/concepts/conservatory/keepers.js`.
- At least 4 areas in the end. One after noon must be evening, maybe as a choice between two evening areas. Later, but do not forget it.

## Decided by the user
- Teams of 3. Parry streaks and +1 skill point for a perfect combo are approved.
- Each boss gets one ultimate that rewards parrying; dodging it still costs some damage.
- All 6 weapons need visibly different looks, not only the swords.
- Mix of single-target, splash (main target plus partial damage to neighbours) and AoE attacks.
- Start a run with 2 characters; the third joins after 2 normal battles.
- 12 to 13 levels an area, two elites and a boss each. Shop after every battle: better after elites, best after bosses.
- Shops sell upgrades for currency: weapon chest, new character, party heal, stat boosts for the next battle.
- Each area has its own background and theme, same art style.
- Every hero, present and future, has their own ultimate sound (`docs/concepts/sounds/`).
- No starter characters carried over as a free unlock. After the first run, a cost budget limits what characters and weapons you can bring, plus an optional hard mode.
- Healer comes with this area. Later: another buffer, sub-DPS, character synergies.

## Approved design
Confirmed by the user. These were starting points; `foes.js`, `data.js` and `run.js` hold the tuned numbers.
- Streak drains 6, 9, 12 Cadence and resets on hit.
- Gold flash for the parry ultimate (Final Peal): parry no damage, dodge about 35%, miss full.
- Start with Vesper and Bastion, Hex joins after level 2. Save between levels.
- Free pick of 1 from 3 upgrades after each fight, on top of the shop.
- Cost budget of 13 (9 in hard mode) for 2 starters and weapons (characters 3-5, second weapons 1-3); run finds ignore it.
- Areas: Drowned Belfry, Glass Conservatory and Violet Terminus (built). Later: Silent Theatre (cold blue and gold, fake-out attacks).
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
- Defaults the user accepted: fallen heroes return at 20% HP after a fight, duplicate weapons rank up, losing ends the run, the second elite is the Precentor with 2 Clappers.
