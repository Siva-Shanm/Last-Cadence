# Version 0.9: what goes in

Built. Numbers that changed while balancing are noted at the end.

## Crossroads
Before a normal fight, choose 1 of 2 roads. Each shows its enemies and what it pays: which Refrain the free pick comes from, and on the harder road something extra (coins, a heal, or a third upgrade to pick from). Elites, bosses and the first two levels have no choice.

## Duskmarks (move upgrades)
After each elite: 2 at random, only for heroes who were in the team that beat it. Keep one, for this run only. Three for each hero. A benched hero keeps theirs. (Variations and Cadenzas were turned down as names.)

| Hero | Changes | What it does |
|---|---|---|
| Vesper | Needlepoint | Strikes twice for 60% instead of once for 100%. |
| | Open Seam | When the third hit uses up the Seam, it bursts for 120% ATK. |
| | Last Word | If it defeats an enemy, half her energy comes back. |
| Bastion | Hold the Line | A shield that breaks hits the attacker for 120% DEF. |
| | Faultline | 60% more damage to enemies in Falter. |
| | Passive | After a perfect combo, the next Knuckle Down hits every enemy in full. |
| Hex | Static | Jumps to a second enemy at half strength, slow included. |
| | Quicken | That ally's next basic attack gives 1 more skill point. |
| | Overture | Also pushes every enemy back 15% of a turn. |
| Tallow | Snuff | Hits and heals twice on an enemy in Falter. |
| | Rekindle | That ally's next attack deals 25% more damage. |
| | Passive | At five parries, the next heal also burns every enemy for 12% of Tallow's max HP. |
| Fathom | Cast Off | On a Waterlogged enemy, the crow follows at half strength. |
| | Haul In | Neighbours get Waterlogged too. |
| | Passive | The crow also hits a second enemy for half. |
| Ode | Grace Note | While the song is full, it hits every enemy. |
| | Skill | For 2 turns, getting hit costs no notes. |
| | Passive | The song holds 14 notes, but starts empty. |
| Vigil | Lamplight | 10% more damage for each skill point the team holds. |
| | Burning Late | The other ally gets half of it. |
| | Overtime | The next skill drains double Cadence. |
| Maul | Rend | Fully charged, the target takes 15% more damage from the team for 2 turns. |
| | Dig In | Each charge used means 8% less damage taken until his next turn. |
| | The Whole Pride | If it makes an enemy Falter, Maul acts again. |

## Refrains
Every free pick belongs to one Refrain. A level II upgrade counts as two. Pairs do not count. Steps at 2, 4, 6 and 8.

| Refrain | Upgrades in it | 2 | 4 | 6 | 8 |
|---|---|---|---|---|---|
| Parry | Third Strike, Wound Spring, Long Riposte, Red Ribbon | Parries drain 1 more Cadence | Counters hit 20% harder | The first hit you take each fight does not break the streak | A second hero joins each counter for half damage |
| Dodge | Side Step, Slipstream, Light Feet, Thick Walls, Last Light | Dodges give 2 energy | After a dodge, the next hit on that hero deals 15% less | Dodging a whole combo gives 1 skill point | Dodging a whole combo triggers a counter at half strength |
| Ultimate | Afterword, Curtain Call, Grand Pause, Bitter Medicine, Weather Vane | Ultimates deal 6% more | Start each fight with 10 energy | An ultimate gives the others 8 energy | The first damaging ultimate of each fight strikes again at half strength |
| Falter | Open Door, Dominoes, Long Silence, Finishing Note, First Impression | Enemies in Falter take 5% more | Making an enemy Falter gives 1 skill point | Falter delays 10% longer | An enemy's first Falter costs it 10% of its max HP, bosses 4% |
| Skill | On the House, Double Step, Full House, Last Match, Loose Change | Skills deal 5% more | Start each fight with 1 more point | Every fifth point spent comes back | Every eighth point spent makes the next skill 50% stronger |

- Nobody needs step 8. A run with several Refrains at 2 and 4 has to do about as well as one that goes all in.
- Ode's skill is called Refrain today. It is Twicetold now, so the word means one thing.

## Elites
Each elite level rolls one of two. Drawings: `docs/concepts/elites`.

| Level | Now | New | How it fights |
|---|---|---|---|
| 5 | The Twin Ringers | The Bellfounder, Flame | Gets hotter every turn and hits harder for it. Making it Falter puts the furnace out. Pours molten metal over the whole team: red. |
| 9 | The Precentor | The Clockwinder, Echo | Strikes the hour: one hit, then two, then three, up to five, so you always know what comes next. Falter sets it back to one. |
| 17 | The Topiary | The Vivarium, Tide | Hides in its shell and soaks damage until you drain its Cadence. At half health the glass breaks and the garden comes out: faster, and it lashes at everyone. |
| 21 | The Head Gardener | The Orchid, Storm | Poses as a flower for a turn, then strikes from the pose, sometimes gold. Hitting it while it poses makes it strike sooner. |

## Recap after a run
- A picture of what beat you, and the attack that did it.
- The team's HP over the levels as a graph, with the worst fight marked.
- The three attacks that cost the most HP, each with its enemy's portrait.
- Each hero's portrait with bars for damage, parries and dodges, plus healing and shields where they have any.
- The build: weapons, relic, move upgrades and Refrains as icons.

## Rebalancing
Everything above made the player stronger: without changes a team that never defends got past the Bellwarden 23 to 29 times out of 100, up from 12. So enemies, elites and bosses got more HP and damage (`TUNE` in `run.js`), until the results were close to 0.8 again. The numbers are in `CLAUDE.md`.

- The harder road: 70% more coins, 20% healed after the fight, or one more upgrade to pick from.
- The new elites were too easy at first. The Bellfounder, the Clockwinder and the Vivarium hit much harder now.
- Always the easy road or always the harder one: about the same number of wins.
