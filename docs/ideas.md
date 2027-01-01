# Ideas and things for later

The one list of everything the user said for "later" or "down the line", and of ideas worth keeping. Add to it in the same turn something is said. When the user asks what to build next, or whether they forgot something, start here. When something is built, move it to the bottom. Rules of what exists are in `CLAUDE.md`.

## Next version: the next area
- The third area. One after noon must be evening, maybe as a choice between two evening areas. At least 4 areas in the end.
- **Music, together with that area** (decided 30 Dec 2026). Samples first, as with the sounds.
- Two possible elites for each elite level, from the start.
- A new shopkeeper in the style of the Belfry's. The Steeper (mushroom hat, tea) was liked for a later area.
- **Decided 1 Jan 2027:** it is a real third area, after the Conservatory. An alternate area comes later; when and where is still open.
- **The user's plan for the whole game (1 Jan 2027): 50 levels.** Third area 26 to 35, then a crossroads between two different areas for 36 to 43, then the final area, 44 to 50.
- **Unlocks should depend less on winning**: most of them on reaching or getting past something, or just on playing runs. Some stay behind a win. Balanced.
- **Theme**: the user picks between the last station (platform at dusk, a train that never left) and the weaving town (looms, cloth across the sky). Wants to see for both: a possible boss, the background, a few enemies and elites. Discuss first, do not draw until told.
- **Run length is fine** (user): 45 minutes to an hour is what the genre is for, it saves anyway, and it could even be longer. Do not shorten runs for that.
- **How enemies should look** (user, said twice now): the worker-and-tool idea may stay, but a good design always wins over a weird or dystopian one that only exists to show the tool.
- Go-ahead to draw both areas, after researching what makes a good enemy design (1 Jan 2027).
- Suggested, no answer yet: the one not picked becomes one of the two crossroads areas. Vesper's touch-up with phase 1, hard mode attacks for all three bosses with phase 2.

### Outside of fights, asked for by the user on 1 Jan 2027 (being discussed, not built)
- **Change the keys** of every control, confirm, back and so on included: literally everything can get a key. Arrows and WASD stay as they are.
- **Trials replace "Practice a boss"**: try any hero, owned or not, in their best team against enemies that suit them, while being taught how that hero works.
- **Boss trial** inside it: practise a boss with any team you choose.
- **Also in, picked by the user**: a defence trainer (any enemy attack on repeat, with slow motion), the book (every hero, enemy, weapon, upgrade and pair, blanks for what is not found yet), controller support, past runs, text size and signal size in the settings.
- Not picked: shorter ultimates once seen, saved teams.
- Suggested, no answer yet: two phases, this first, then the area with the music.

## Down the line, asked for by the user
- **Choose your own difficulty**, like Hades' Pact: stack penalties you pick for better rewards. "Really cool, but definitely down the line."
- **Hard mode with more character**: new boss attacks, maybe a few new enemies, more of everything. Fits together with the one above.
- The Silent Theatre: cold blue and gold, fake-out attacks.
- Something like a leaderboard, maybe. Finished runs are already recorded for it.
- More skins as heroes are added, so the pool does not run dry.
- When there are more heroes: better ones from later places cost more or need more, but are never simply stronger. About 12 heroes in all, each doing something nobody else does. No more pair for every two heroes, 3 or 4 each.
- Optional recovery email and password reset. Waits for the user to have a domain.
- The title "Last Cadence" is still a working title.

## Ideas nobody has decided on
- A touch-up of Vesper's sprite: the user said it is hard to tell that she is a woman. Offered, no answer yet.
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

## Third area: the last station, picked by the user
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
