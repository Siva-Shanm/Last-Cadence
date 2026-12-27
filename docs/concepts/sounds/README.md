# Sound samples

New sounds, made offline and mastered. Nothing here is in the game yet.

- Round 1 (`make.py`): the user chose Steel for the parry. Attack cue, counter, dodge, heavy hit, Falter, petal, support move, lunge and turn are fine and stay.
- Round 2 (`make2.py`): Steel closer to Sekiro, new blade (Razor or Deep cut), new crit (Snap or Execution), hurt two half steps lower, and new sounds for the rest of the game. The user has not answered yet.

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
