# Sound samples

New sounds, made offline and mastered. The chosen ones are in the game, in `src/sounds/`. The rest here are samples.

- Round 1 (`make.py`): the user chose Steel for the parry. Attack cue, counter, dodge, heavy hit, Falter, petal, support move, lunge and turn are fine and stay.
- Round 2 (`make2.py`): Steel closer to Sekiro, hurt two half steps lower, new sounds for the rest of the game. The user chose Razor for the blade and Snap for the crit. Rejected: skill point gained (`point`) and the element layers (`el-*`). Do not bring them back.
- Round 3 (`make3.py`): one ultimate per hero, in pieces (`open`, each hit, `end`). They replace `ultstart`, `lastword` and `faultline`. All eight are locked by the user. Every future hero needs one too.

- Round 4 (`make4.py`, `mix4.py`): the ultimates of Ocellus, Sagitta, Harrow and Velella in pieces, placed on the concept clips from `../falter`. Waiting for the user's word. Needs the same packs plus `large-wings-flap`. `LEAD4` holds the impacts.

## Attack speed (agreed direction, not built)
`step()` runs the game at 1.5x or 2x only while `G.busy` and not `react.on`, and hit stops (`freeze`) are never sped up.
- Pitch never changes. A sound of your own move is placed so its impact lands on the game's moment. If there is too little time before it, its first part is cut, never the hit.
- Its tail gets shorter from 80 ms after the impact: `exp(-t*(speed-1)/0.4)`. See `tail()` and `place()` in `mixu.py`.
- Your own moves: blade, crit, heavy, counter, lunge, support, ultimates, heal, shield up, crow, Maul's charges, enemy defeated, boss phase, and Falter caused by a move.
- Never changes: attack cue, parry, mistimed parry, dodge, hurt, shield hit, Falter caused by a parry, enemy turn, ultimate ready, menus, shop, chest, victory, defeat, achievements.
- The pieces must be fired by the move itself, because the number of dives, blows and lamps depends on the fight. `LEAD` in `make3.py` holds where each impact sits.

- `eng.py`: the engine (recordings, modelled metal, shaped air, sub, reverb, mastering). `make.py`: one recipe per sound, writes `out/*.wav`.
- `rec.py` plays a real fight and writes frames and the time of every sound, `old.py` renders the current sounds, `mixf.py` mixes a fight, `page.py` builds the listening page.
- Needs numpy, scipy, soundfile and pyloudnorm, and the packs below unpacked into `src/<page name>/` next to the scripts. `rec.py` and `old.py` import `tests/harness.py`.

## Recordings, all CC0 on opengameart.org/content/...
`fantasy-weapons-and-apparel-sfx-library` (Vehicle), `75-cc0-breaking-falling-hit-sfx` and `100-cc0-metal-and-wood-sfx` (rubberduck), `37-hitspunches` (Independent.nu), `50-rpg-sound-effects` (Kenney), `12-wet-towel-hittingfallingpunching-floor-sounds` (qubodup), `glass-break` (Till Behrend).

Round 2 adds `80-cc0-rpg-sfx`, `80-cc0-creature-sfx`, `40-cc0-water-splash-slime-sfx`, `25-cc0-bang-firework-sfx`, `100-cc0-sfx-2` (rubberduck), `electricity-game-sound-pack` (faxcorp), `large-wings-flap` (AntumDeluge), `crow-caw` (zeroisnotnull)

## Rules
- Impact sounds: click, body, material, sub, sparks, room. Hurt never rings, a parry always does.
- The attack cue climbs and stops at the moment of impact. It never changes the parry window.
- `share()` measures the balance, `want` in `master()` sets it. Too much below 120 Hz disappears on laptops.
- A new hit turns the tail of the last one down by 7 dB.
- The moment of impact inside a file: blade 100 ms, crit 200, Faultline 200, ultimate start 450, crow 520, Last Word 620 and 900, lion 700. The game has to start them that much earlier, so a crit must be rolled before the swing or lose its first 200 ms.
- Shared sounds use plucked strings, coins, wood and paper, never bells.
