# Ideas and things for later

The one list of everything the user said for "later" or "down the line", and of ideas worth keeping. Add to it in the same turn something is said. When the user asks what to build next, or whether they forgot something, start here. When something is built, move it to the bottom. Rules of what exists are in `CLAUDE.md`.

## Next: what comes after the Terminus
- **The user's plan for the whole game (1 Jan 2027): 50 levels.** 26 to 35 is built (0.12). Then a crossroads between two different areas for 36 to 43, then the final area, 44 to 50. When and where exactly is decided later.
- The weaving town is meant for that crossroads. The Steeper (mushroom hat, tea) is free for a later area.
- **Crazy attack animations for bosses**, asked for by the user for "later, not yet". The third boss is built now, so remind them: all three bosses, the Bellwarden and the Perennial too.
- The Terminus has only two elites drawn, one for each elite level in a random order. Every other area has two for each level, so two more are missing.
- New areas get their music right away (`docs/concepts/music`).
- **How enemies should look** (user, said twice): the worker-and-tool idea may stay, but a good design always wins over a weird or dystopian one that only exists to show the tool.
- **Run length is fine** (user): 45 minutes to an hour is what the genre is for. Do not shorten runs for that.
- A real controller has never been tested, only a fake one.

### Outside of fights, asked for by the user on 1 Jan 2027 (built in 0.11)
- **Change the keys** of every control, confirm, back and so on included: literally everything can get a key. Arrows and WASD stay as they are.
- **Trials replace "Practice a boss"**: try any hero, owned or not, in their best team against enemies that suit them, while being taught how that hero works.
- **Boss trial** inside it: practise a boss with any team you choose.
- **Also in, picked by the user**: a defence trainer (any enemy attack on repeat, with slow motion), the book (every hero, enemy, weapon, upgrade and pair, blanks for what is not found yet), controller support, past runs, text size and signal size in the settings.
- Not picked: shorter ultimates once seen, saved teams.

## Down the line, asked for by the user
- **Choose your own difficulty**, like Hades' Pact: stack penalties you pick for better rewards. "Really cool, but definitely down the line."
- **Hard mode with more character**: one new attack for each boss is in (0.12). Still open: a few new enemies, more of everything. Fits together with the one above.
- The Silent Theatre: cold blue and gold, fake-out attacks.
- Something like a leaderboard, maybe. Finished runs are already recorded for it.
- More skins as heroes are added, so the pool does not run dry.
- When there are more heroes: better ones from later places cost more or need more, but are never simply stronger. About 12 heroes in all, each doing something nobody else does. No more pair for every two heroes, 3 or 4 each.
- Optional recovery email and password reset. Waits for the user to have a domain.
- The title "Last Cadence" is still a working title.

## Ideas nobody has decided on
- Trials: short handmade fights from the title, with a fixed team, a ready build and one odd rule. Left out of 0.9 by the user, suggested again once the numbers have settled.
- Traits on normal enemies that change how you fight them, not only their HP. Good for hard mode.
- Endless mode. Weak while there are few enemies.
- From an older round, parked: weapon forks, cursed bargains, ghost team, a collection book.

## Said no to
- Great hammers and pistols as weapon types.
- Team attack when every enemy is in Falter (does not fit this game). Daily run, more skill point sounds, element sounds, bonds, tickets for heroes, scaling bosses to the player, joke names, different moves for extra copies of a hero.
- Rejected drawings are listed in `docs/next-version.md`.

## Built
- Everything up to version 0.8, the testing section of the settings.
- 0.9: Duskmarks (move upgrades), Refrains (upgrade sets), a second elite for each elite level, Crossroads, the recap after a run, rebalancing. Details in `version-0.9.md`. The user expects that some of it may still be changed or removed after playing.
- 0.10: Ocellus, Sagitta, Harrow and Velella, polearms and bows, their skins and sounds, the damage counter. Details in `version-0.10.md`.
- 0.11: everything outside fights (keys, controller, trials, trainer, book, past runs, text size).
- 0.12: the Violet Terminus (levels 26 to 35), music for everything, Vesper's longer hair, Ocellus, Sagitta and Harrow reworked, a hard mode attack for each boss, unlocks that depend less on winning.

## Third area: the last station, built in 0.12 as the Violet Terminus
Pictures, source and how to render: `docs/concepts/areas` (`show.py OUTDIR [clip]`). All names below are working titles.
- How they were designed: outline first, one thing to look at, few colours, and only then a hint of the job. Checked in the real fight view, not on an empty page.
- The last station (sunset violet, the sun is the station clock): hare with ticket ears, owl with signal arms for wings and lamps for eyes, pack ox. Elites: the iron courser, the stationmaster with a departure board for a cape. Boss: the train.
- The weaving town (later in the evening, full moon): yarn spider, cloth koi, needleback. Elites: the woven peacock (fan colour is its element), the two dancers on one cloth. Boss: the one who weaves the evening.
- Ideas for the fights: the owl raises the arm of the attack that is coming, the needleback punishes attacks while its needles are up, the dancers fall out of step when one of them Falters.
- The one that is not picked is meant for the crossroads, levels 36 to 43.
- Picked: the last station. Kept: the hare, both elites (courser, stationmaster). The owl and the ox are rejected, do not bring them back.
- Second round (`round2.py OUTDIR [clip]`, `station2.js`, `town2.js`): the user likes all four new ones (hound, umbrella fencer, iron rhino, barrier guard), so all stay beside the hare. Both bosses reworked at the user's request, each with a second half: the train with claws and a burning mane, the weaver with a needle, strings and open eyes.
- Moves are drawn for all five common enemies, both elites and the train (`anim.js`, recorded by `moves.py OUTDIR [ids] [sheet] [only=a+b]`): two attacks each, hit, Falter, defeat. The train has three attacks on the ground, then swallows the station clock, the station goes dark and it flies for the second half (asked for by the user), with two attacks in the air. When it dies the clock gets its light back. Move names are placeholders.
- The train's ultimate is drawn (`ult.js`, `moves.py OUTDIR train only=ult`, stills with `ultstill.py`), asked for by the user in the style of Honkai: Star Rail: the clock opens as an eye, its hand reaches twelve, the train comes head on through nothing, the name, a gold signal (so it is the boss ultimate that rewards parrying), a dark frame, the carriages going past, back to the station. About 9 seconds. "The Last Departure" is a placeholder. To decide when building: a warning one turn ahead, and a short version after the first time in a fight.
- Shopkeeper: three drawn (`keepers3.js`, `keepers3.py OUTDIR [clip]`), the user picked the pile of luggage. The Steeper stays free for a later area. The birdcage was not picked, but not rejected either. The ultimate is approved.
- The weaver has no moves yet, and the second half drawn for her is only new colours and open eyes, so it does not meet the boss rule below. Redo it when the weaving town is built.
- The weaving town goes to the crossroads, levels 36 to 43.
- **The station should be harder than the Conservatory** (user, 1 Jan 2027). Check with `run_sim.py`.
- Phase 1 (outside fights) is built as 0.11 (1 Jan 2027). Vesper's touch-up: original eyes and face, only longer hair. Two lengths drawn in `docs/concepts/vesper`, waiting for a pick. Bring for the area: a list of names, music samples.

## Bosses, a rule from the user (from the third area on, every boss)
- The second half has to differ a lot from the first: another shape, pose, place or light, not the same drawing in other colours.
- Later, not yet: crazy attack animations for bosses. Remind them when the third area's boss is being built, and for the two older bosses too.

## Music, from the user
- 2 Jan 2027: boss music was too chill. Every boss needs music that suits it and feels like a fight, and the train's second half has to get more intense. Built the same day (`fights.py`), waiting to be heard by the user.
- 3 Jan 2027: every area, future ones too, has its own music, and its fights have their own tune, far more intense than the quiet one. Bosses a step above that. All of it dramatic, the title too: the end of the world, not simply sad. Built for the three areas, waiting to be heard by the user.

## Bosses, from the user
- 3 Jan 2027: every boss, future ones too, has its own defeat sound, and its own entrance with an animation and a sound, so it does not just appear. Built for the three bosses, waiting to be seen by the user.
