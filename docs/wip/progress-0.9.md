# Version 0.9: where the build stands

Read this first if a new session picks 0.9 up. The full list with numbers is `docs/version-0.9.md`, the user approved building it. Delete this folder when 0.9 is done.

**The code so far is in `docs/wip/0.9.patch`, not in `src/`.** Every push to this branch deploys the live site, so half-built code must not go into `src/`. To carry on: `git apply docs/wip/0.9.patch`. Refresh the patch at each milestone: `git add -N src/*.js && git diff -- src build.sh > docs/wip/0.9.patch`. The real files are committed only when all of `bash tests/all.sh` passes.

## Decided since the list was written
- Move upgrades are called **Duskmarks**. "Variations" (too plain) and "Cadenzas" (too much music) were turned down.
- New names stay away from music and are not plain everyday words. Refrains stays.
- After an elite: 2 Duskmarks at random, only for heroes who were in the team that beat it, keep 1, for this run only, free on top of the normal pick and shop. A benched hero keeps theirs. 3 for each hero, 24 in all.
- Ode's skill needs a new name, because "Refrain" is now the sets. "Second Verse" was picked before the no-music rule, so pick something else. The buff id `Refrain` is in `boons.js`, `combat.js`, `icons.js`, `data.js`, `tests/run_sim.py`.
- The user knows some parts may not work out and may be changed or removed. They do not want check-ins: test, commit, then report.

## In the patch, not run or tested yet
- `src/elites.js`: the four new elites (Bellfounder, Clockwinder, Vivarium, Orchid) with drawings, all poses, numbers, plans, rigs and attack effects. First-guess numbers.
- Two possible elites for each elite level in `ROUTE` and `ROUTE2`. `leader()` and `lname()` in `run.js` replace the fixed names. Faces, status icons, enemy window text and shopkeeper hints for the new ones.
- `build.sh` lists `refrain.js` and `recap.js`, which are not written yet.

## Left
1. Elites: run them, look at them, `rules.py`, the Orchid in the turn order preview (`foretell`, `forecast`), `midSave` and `resume` (`fire`, `hour`, `posed`, `stung`, `bare`), the shopkeepers' lines after an elite (they name the old elites), the ending hints by level.
2. `src/refrain.js`: Refrains (steps at 2, 4, 6, 8) and Duskmarks. All off in practice and under `RULE_OLD`. Early runs know only 12 free picks, so some Refrains start nearly empty.
3. Crossroads: a saved phase on the event screen, like `path`. Shopkeeper hints must stay true. The Folded Map Keepsake shows the next enemies, which Crossroads now does too, so it needs a new job.
4. `src/recap.js`: the recap with pictures.
5. A line in `TOOLS` for Duskmarks, a new test suite, `layout.py`, the bot in `run_sim.py`.
6. All tests, then simulations against the numbers in `CLAUDE.md`, then rebalancing. Bosses must stay beatable by ordinary builds without Keepsakes. Tallow without defending must not get better.
7. Docs: `CLAUDE.md`, `ideas.md`, `version-0.9.md`, `next-version.md`. Delete this folder.
