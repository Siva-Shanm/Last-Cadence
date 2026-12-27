# Sound samples

First round of new combat sounds, made offline and mastered. Nothing here is in the game yet. The user has not picked a parry yet: Steel, Heavy or Crystal.

- `eng.py`: the engine (recordings, modelled metal, shaped air, sub, reverb, mastering). `make.py`: one recipe per sound, writes `out/*.wav`.
- `rec.py` plays a real fight and writes frames and the time of every sound, `old.py` renders the current sounds, `mixf.py` mixes a fight, `page.py` builds the listening page.
- Needs numpy, scipy, soundfile and pyloudnorm, and the packs below unpacked into `src/<page name>/` next to the scripts. `rec.py` and `old.py` import `tests/harness.py`.

## Recordings, all CC0 on opengameart.org/content/...
`fantasy-weapons-and-apparel-sfx-library` (Vehicle), `75-cc0-breaking-falling-hit-sfx` and `100-cc0-metal-and-wood-sfx` (rubberduck), `37-hitspunches` (Independent.nu), `50-rpg-sound-effects` (Kenney), `12-wet-towel-hittingfallingpunching-floor-sounds` (qubodup), `glass-break` (Till Behrend)

## Rules
- Impact sounds: click, body, material, sub, sparks, room. Hurt never rings, a parry always does.
- The attack cue climbs and stops at the moment of impact. It never changes the parry window.
- `share()` measures the balance, `want` in `master()` sets it. Too much below 120 Hz disappears on laptops.
- A new hit turns the tail of the last one down by 7 dB.
