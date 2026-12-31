# Ideas and things for later

The one list of everything the user said for "later" or "down the line", and of ideas worth keeping. Add to it in the same turn something is said. When the user asks what to build next, or whether they forgot something, start here. When something is built, move it to the bottom. Rules of what exists are in `CLAUDE.md`.

## Next version (1.0 or 0.10), being discussed. Do not build before the user says so
Said by the user on 31 Dec 2026, after playing 0.9 (Refrains and Crossroads checked, one new elite met, no complaints about the balance):
- **Three heroes built around Falter**: a DPS, a support, and a half healer, half support. All three have to add damage somehow. Needs balancing.
- **A parry DPS** with parries of their own.
- **Total damage**: one number in the top right corner for everything a single attack did to all enemies together. A small thing, could come before the version.

Decided by the user since (31 Dec 2026):
- Duskmarks are fine for now, the recap is good.
- The damage counter comes with the next version, which is built in one phase. Kits are discussed first.
- Falter DPS: expect a lot of trial and error on the kit.
- Falter support: makes Falter easier to reach, and maybe makes the team hit harder. Lots of tests.
- Half healer: heals when the team hits Faltered enemies. The ultimate is an attack. Also gives a small Falter buff, without being a full support.
- Parry DPS: a polearm user for sure. New animations for the parries and the counters, done really well. The ultimate works off the number of parries stored, or something like it. The parry timing stays as it is.

Decided on 31 Dec 2026, second round:
- Parry DPS: a man, polearm. Needs damage besides the ultimate. He releases his parry stance with an attack of its own: a pose holding the polearm out, all of it visible, glowing or enhanced, then an attack that shatters or splits the screen. The parry and counter animations have to be far more cinematic than the first ideas.
- Falter DPS: a woman. No cracks (the user does not like them).
- Falter support: a man. Kit is fine, balance it once it is in the game.
- Half healer: a woman, with a siphoning weapon that is a polearm. Kit works.
- Enemies must not Falter too often. Balancing is a must.

Polearms are now full (parry DPS, half healer). The Falter DPS and the support need a new type between them.

Third round: the user loves the kits of the parry DPS and the Falter DPS below (the second has to be balanced well). No great hammers and no pistols.

Kits. Agreed in idea, all numbers are starting points. The 15% rule at the end is still only a suggestion:
- Parry DPS (Echo). Every team parry stores 1, his own 2, up to 10. Skill: a stance, enemies aim at him until his next turn. That turn his basic is replaced by the release: 150% ATK to every enemy, +25% for each parry since the stance began, works with none. It does not use up the stored parries, the ultimate does. Ultimate: echoes of himself, one strike for each stored parry. Counters hit harder.
  Pictures: a parry freezes for a moment in dark shapes with only blade and sparks lit; on the last hit of a combo he slides the enemy's weapon down the shaft and throws it off; the counter is a line of light across the screen, he is already behind them, the damage lands late. Only the last parry of a combo gets the long version, gaps between hits can be 0.36 s. Must not move the parry timing.
- Falter DPS (Shade), from Super Break and Boothill in Star Rail and the stagger of Final Fantasy XIII. Cadence she would drain from an enemy already in Falter becomes damage instead (today `drain()` throws it away). When an enemy Falters, whoever caused it, she fires one free shot, once per Falter. Skill: several quick hits that drain; if the enemy Falters halfway, the rest already count. Ultimate: 2 turns in which she drains and converts more and her skill reaches every enemy.
- Falter support (Iron). Skill: all Cadence drain on one enemy is 40% stronger for 2 turns. Passive: the team deals 15% more to Faltered enemies. Ultimate: hits everyone and drains a lot. Never makes Falter longer.
- Half healer (Tide). Hits on Faltered enemies heal whoever landed them, a limited number of times per Falter. Skill: small heal, and that ally's hits drain a little more for 2 turns. Ultimate: hits everyone, heals the team for part of the damage, more on Faltered enemies. The hollow weapon fills with light as she siphons. Never defending must not get stronger: Falter can be reached without defending.
- Against constant Falter: each time an enemy recovers in the same fight, its Cadence comes back 15% bigger. Today it always comes back the same. Would touch every team, so simulate first.

Decided: **bows** for the Falter DPS (short, fast) and the support (a greatbow taller than he is, asymmetrical like a yumi, the arrow stays in the marked enemy). Not to be drawn before the user says so.

Looks, answered by the user on 31 Dec 2026. Drawings still wait for their word. Every hero needs one big shape of their own (like the crow, wings, ring and mane). **Every DPS, now and later, has to be really flashy: "that's the point".** The other two a bit calmer.
- Parry DPS: ivory and ink, tall and lean, blindfolded (user: great), calm, long black hair tied high, coat hanging off one shoulder. Shape: a faint second self just behind him. A slim glaive with ten marks along the shaft that light up, one for each stored parry. Ultimate: shattering and splitting, made by the echoes of himself, not a copy of Acheron's. Idea: every echo cuts one line that stays in the picture, on his last cut the whole picture slides apart along all of them. Stays lilac.
- Falter DPS: deep violet and copper, an elegant hunter who stands tall. She does NOT crouch. Clearly a woman. One very long braid. Half mask with horns, full mask in the ultimate: the user is not sure about the horned half mask and decides from the drawing, so draw one without it too. Short black bow curved like horns, arrows of violet light. The animations have to pull out all the stops.
- Support: silver and burnt orange, tall with wide shoulders, never short. Only slightly old, black hair with grey in it, a scar. One heavy side with a huge shoulder plate, one bare arm, long scarf. Shape: the greatbow.
- Half healer: jellyfish look, pearl, sea green and coral, a wide sheer hood and trailing strands. Kind face, creepy weapon. Hollow glass blade that fills up. The user decides from the drawing.
- The user also said it is hard to tell that Vesper is a woman. A touch-up of her sprite was offered, not agreed.

After the Falter DPS's ultimate, while her bow burns: slightly different animations and a small damage boost (user, 31 Dec 2026). The parry DPS is approved.

**Drawn, the user still has to pick:** (31 Dec 2026: parry DPS is version B, redrawn with ankle-long hair and a clearer blindfold; the support was made leaner and more human, he looked like a beast) two versions of each in `docs/concepts/falter` (`new-heroes.png`, the drawings are `heroes.js`, the moving versions `loops.js`). Working names suggested: Talion (parry DPS), Sagitta (Falter DPS), Harrow (support), Velella (half healer). Signature weapon for the parry DPS, two ideas in `signature.js`: the eye (two blades as lids, opens when he parries, ten barbs light up for stored parries) and the echo blade (half steel, half light, the echo swings round on the release). After the pick: the ultimates as clips.

Picked: the eye as the parry DPS's signature weapon (user: peak). Moves of the parry DPS and the Falter DPS are drawn as clips in `docs/concepts/falter/kits.js` (record with `kits.py`, page with `kitpage.py`): basic, skill, counter or free shot, ultimate, and her two turns after the ultimate, where she floats, the mask stays shut and one shot is three. Waiting for the user's word on them, on her mask (A drawn), and on names. Suggested: Quietus, Requite or Revenant for him, Gloam, Harrier or Sagitta for her. Talion is out, it is the hero of Shadow of Mordor. Weapons: Second Sight or Sleepless for his, Duskthorn or Hindmoon for hers.

Second round of the clips, after the user's notes (everything not named there is approved): the parry DPS's ultimate ends in a cold stance, back to the enemies, two fingers on the blindfold, and they drop when the blade moves. His parries are three different moves (beaten up, turned over in a jump, bitten by the eye). In the skill's stance he lets go of the weapon, it stands behind him and parries by itself, every parry leaves an echo standing, and the release is a great eye that shuts on the enemies. The Falter DPS's skill leaves three arrows stuck that the last two set off; after the ultimate it is twelve arrows waiting in the air. Her braid is a rope simulation (`ropeOf` in `kits.js`), and the game has to use that too, never fixed shapes. In a fight the first parries of a combo must stay short and may not cover the defend signals.

The user approved the second round of clips ("everything is fine"). Open, only being discussed, do not draw yet: the parry DPS's ultimate should be less like Acheron's without changing all of it. Suggested: (1) the shards do not fall, each one holds an echo in the middle of a parry, they hang in the air during the cold stance and fly into the enemies when he flicks the blade; (2) no black shapes on one colour, but the world as a blind man knows it: dark, with only the outlines a ripple of sound has just passed over; (3) the cut to the shatter is a blink, lids closing over the whole screen.

Drawn at the user's request: ideas 1 and 2 together, as `parry-ultimate-echo` in `kits.js`. The version before it stays untouched as `parry-ultimate`, in case the user wants it back, so do not delete it. Page with both: `ultpage.py`. **Picked: the new one, `parry-ultimate-echo`** (user, 31 Dec 2026). In the game it has to be shorter than the clip, about 6 to 7 seconds, and it shows as many echo shards as parries are stored.

Moves of the Falter support and the half healer are drawn too, in `kits2.js` (page: `kitpage2.py`). **Locked by the user (31 Dec 2026): both looks in version A, all seven moves, and the names Harrow (support) and Velella (half healer).** Both ultimates have to be shorter in the game than in the clips, and Harrow's should drain a lot but not empty every full bar. **Names, decided by the user: Ocellus (parry DPS), Sagitta (Falter DPS), Harrow, Velella.**
- Support: one heavy shot. Skill: the arrow stays in the enemy, every hit drives it deeper, the extra drain shows in orange on the bar. Ultimate: he plants the bow, it grows, and one arrow drags the whole row along.
- Healer: she stabs and drinks, the glass fills. Skill: a small jellyfish swims to an ally, heals, and melts into their weapon. Passive: whoever hits an enemy in Falter is healed. Ultimate: the sea comes in, a great jellyfish drinks from all of them, and small ones heal the team.

**Weapons, names and sounds, locked by the user (31 Dec 2026).** Drawings in `docs/concepts/weapons/bows.js`, sounds in `docs/concepts/sounds/make4.py`. Effects are first guesses, in `bowpage.py`, and still have to be simulated.
- Bows (Sagitta, Harrow): Shrikewing, Lodestar, Widowsilk, Winterbourne. Briarwake was turned down, do not bring it back.
- Polearms (Ocellus, Velella): Gravewind, Cinderhook, Meridian, Bloodlotus. Swallowtail was turned down.
- Signatures: Ocellus Second Sight, Sagitta Duskthorn, Harrow Ironbough, Velella Ebbglass.
- All four ultimate sounds.

Still missing before the build, suggested to the user, no answer yet:
- Skins, drawn in `docs/concepts/falter/skins.js`: Sagitta Foxfire Huntress and Harrow Wyrmslayer (the dragon skull is a helm) were shown and the user had no complaints. Ocellus: the user picks between `parry` Hundred-Eyed Oracle (white robe, gold ring of eyes; "not bad, but I still prefer the original") and `parry2` Viridian Regent (his own shape and hair, a peacock train of ten eyes, one lit for each stored parry, a fan when the weapon opens). Velella Nacre Empress (pearl shell, white gown, black hair), waiting for the user's word. Her Abyssal Empress (dark blue, lights) was turned down, never bring it back. They use the same poses and options as the heroes. Pictures and videos: `skins.py`, page: `skinpage.py`.
- Unlocks, sparks plus a goal: Ocellus 35 after 100 parries, Sagitta 35 after 30 Falters, Harrow 30 after beating 5 elites, Velella 25 after reaching the Conservatory.

Order, decided by the user: the damage counter and all four heroes are built in one phase. Phases only if the new area came with them; it does not, it is the version after. 3 or 4 pairs each. Drawings before building.

## With the next area (the version after)
- The third area. One after noon must be evening, maybe as a choice between two evening areas. At least 4 areas in the end.
- **Music, together with that area** (decided 30 Dec 2026). Samples first, as with the sounds.
- Two possible elites for each elite level, from the start.
- A new shopkeeper in the style of the Belfry's. The Steeper (mushroom hat, tea) was liked for a later area.
- Polearms (Gravewind, Cinderhook, Meridian) with 2 new heroes who use them, on the back at rest. Each with their own ultimate sound and a skin.
- Suggested, not decided: runs should not just get 12 levels longer. The new area could be an alternative to the Conservatory.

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
