/* ---------- what the four newest heroes add to the rules. combat.js calls these; their moves are in four_moves.js ---------- */
const standing=i=>{const c=G.h[i];return c&&c.alive&&RULE.arms?c:null};
/* a hit on an enemy in Falter heals whoever landed it while Velella stands, a few times for each Falter */
function sip(c,f){const v=standing('velella');if(!v||!c.alive||!(f.sips>0)||stat(c,'hp')-c.hp<1&&!armed('velella','siphon'))return;const n=stat(c,'hp')*VEL.sip,was=c.hp;f.sips--;heal(c,n,v);let got=c.hp-was;
 if(armed('velella','siphon')){const o=alive().filter(a=>a!==c&&stat(a,'hp')-a.hp>=1).sort((a,b)=>a.hp/stat(a,'hp')-b.hp/stat(b,'hp'))[0];if(o){const w=o.hp;heal(o,n,v);got+=o.hp-w}}
 deed('velella',got);const s=spot(f);motes([s.cx,s.cy],()=>[c.x,c.y-26],['#ff9a86','#ffd8cc','#8ceadb'],5)}
/* Velella's glass: each parry of the team since her last skill is a fifth, a dodge half of that. The fuller it is, the more the skill heals */
const cupHeal=c=>stat(c,'hp')*(VEL.heal+VEL.per*VEL.cup*c.fill),cupUp=n=>{const v=standing('velella');if(v)v.fill=Math.min(1,v.fill+n/VEL.cup)};
/* every parry: Bloodlotus opens, Ocellus stores it */
function onParry4(f,tg){cupUp(1);for(const c of alive())if(wears(c,'lotus'))c.petal=Math.min(5,c.petal+1);
 const o=standing('ocellus');if(!o)return;const own=tg.includes(o),was=o.eyes;o.eyes=Math.min(OCE.max,o.eyes+(own?OCE.own:1));if(o.stance){o.seen=Math.min(OCE.top,o.seen+1);if(own&&duo('ej'))heal(o,stat(o,'hp')*.04,G.h.velella)}if(own)warded(o,f);if(o.eyes>=OCE.max&&was<OCE.max){deed('ocellus');pop(o.x,o.y-70,'All ten stored','#c9a8ff',22,1.2)}}
/* the start of a hero's turn */
function turn4(u){u.tn++;if(!RULE.arms)return;if(wears(u,'rounds')&&u.tn%3===0){point1();pop(u.x,u.y-70,'+1 skill point','#ff9a45',20,1.1)}if(wears(u,'widow'))for(const f of G.foes)if(f.web===1+ALL.indexOf(u.id))f.web=0}
/* Meridian: is this attack a fourth one? ask: only look, count nothing */
function fourth(u,k,ask){if(!RULE.arms||!wears(u,'quarter')||k==='skill')return 0;if(ask)return(u.att+1)%4===0?1:0;u.att++;return u.att%4===0?1:0}
/* what Harrow's ultimate asks of one enemy, never most of a full bar */
const rowCad=f=>Math.min(HAR.ultCad+PAUSE(),f.maxCad*HAR.cap);
/* Ocellus' ultimate comes in up to 5 waves, two stored parries each, and then the last blow */
const volleys=c=>{const a=stat(c,'atk'),n=c.eyes,k=Math.ceil(n/2),l=[];for(let i=0;i<k;i++)l.push(a*OCE.cut*n/k);l.push(a*OCE.base);return l};
Object.assign(ULTS,{ocellus:c=>stat(c,'atk')*(OCE.base+OCE.cut*c.eyes),sagitta:c=>stat(c,'atk')*SAG.rain,harrow:c=>stat(c,'atk')*HAR.ult,velella:c=>stat(c,'atk')*VEL.ult});
const arrows=c=>SAG.n+(dusk('s2')?2:0)+(duo('hs')&&c.buffs.some(b=>b.n==='Quicken')?2:0);
/* Sagitta's free shots, for everybody who fell since the last time */
async function fairGame(){const c=standing('sagitta');if(!c){G.fair=[];return}
 while(G.fair.length&&!over()){const f=G.fair.shift();if(!f.falter||f.hp<=0||!c.alive)continue;for(let i=0;i<(duo('sr')&&f.pin>0?2:1);i++){if(f.hp<=0)break;G.act++;await freeShot(c,f)}if(duo('es')&&standing('ocellus')){const o=G.h.ocellus;o.eyes=Math.min(OCE.max,o.eyes+1)}if(duo('vs')&&f.hp>0)f.mark=(f.mark||0)+1;if(dm('r3')&&f.pin>0){point1();pop(spot(f).cx,spot(f).ty+14,'+1 skill point','#f0905a',20,1.1)}}}
