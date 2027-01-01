/* ---------- the defend signal: drawn in pixels over everything, so it never sinks into the sun ---------- */
/* Shape says the same thing as colour: white circle, red triangle, gold diamond. A ring closes on each target and lands with the hit. */
const SIGC=[['#ffffff','#a9b4ff'],['#ff3b2e','#ffd0c4'],['#ffc21f','#fff3b0']],SIGN=['Parry or dodge','Dodge only','Parry it'];
const sgc=mk(),sg=sgc.getContext('2d');let gloom=0;
function sigPath(g,type,X,Y,r){g.beginPath();if(type===0)g.arc(X,Y,r,0,7);else if(type===1){g.moveTo(X-r*1.1,Y-r*.8);g.lineTo(X+r*1.1,Y-r*.8);g.lineTo(X,Y+r*1.15);g.closePath()}else{g.moveTo(X,Y-r*1.2);g.lineTo(X+r*1.2,Y);g.lineTo(X,Y+r*1.2);g.lineTo(X-r*1.2,Y);g.closePath()}}
function sigBadge(g,type,X,Y,r){const[c,c2]=SIGC[type];g.lineJoin='miter';sigPath(g,type,X,Y,r);g.strokeStyle='#170a18';g.lineWidth=Math.max(4,r*.75);g.stroke();g.fillStyle='#170a18';g.fill();g.strokeStyle=c;g.lineWidth=Math.max(2,r*.3);g.stroke();sigPath(g,type,X,Y,r*.5);g.fillStyle=type?c2:c;g.fill()}
const sigUrl={};function sigIcon(type){if(sigUrl[type])return sigUrl[type];const c=mk(20,20);sigBadge(c.getContext('2d'),type,10,type===1?9:10,6);return sigUrl[type]=c.toDataURL()}
function drawSignal(ox,oy,z){const s=sig;if(!s||!react.on)return;const k=clamp((now-s.t)/(s.ti-s.t),0,1),[c,c2]=SIGC[s.type];
 const d=Math.hypot(view.w,view.h)/2,e=x.createRadialGradient(view.w/2,view.h/2,d*.5,view.w/2,view.h/2,d);e.addColorStop(0,c+'00');e.addColorStop(1,c+(calm||SET.soft||!s.type?'60':'a8'));x.fillStyle=e;x.fillRect(0,0,view.w,view.h);
 sg.clearRect(0,0,W,H);
 for(const o of s.tg)if(o.alive){const X=Math.round(o.x),Y=Math.round(o.y-24),B1=SET.sig,r=(s.tg.length>1?lerp(34,15,k):lerp(56,20,k))*(1+(B1-1)*.55);for(const[a,b]of[['#170a18',3+4*B1],[c,3*B1]]){sigPath(sg,s.type,X,Y,r);sg.strokeStyle=a;sg.lineWidth=b;sg.stroke()}}
 for(const o of s.at)sigBadge(sg,s.type,clamp(Math.round(o.x),22*SET.sig,W-22*SET.sig),clamp(Math.round(o.y),24*SET.sig,H-60),(15+8*(1-Math.min(1,k*3)))*SET.sig);
 x.imageSmoothingEnabled=false;x.drawImage(sgc,ox,oy,W*z,H*z)}

/* ---------- enemy window ---------- */
/* What each foe can do. tests/rules.py checks these against the real plans, so they cannot drift apart. */
const FMOVES={
 bell:f=>[...[...MOVES[f.phase],...rough('bell',f.phase)].map(m=>({...m,t:m.t||(m.mf?'If the last hit lands it can Muffle: 25% less ATK for 2 turns.':'')})),...(f.phase===3?[{n:'Final Peal',team:1,h:[[1.4,2,1.9,2]],t:'Charges for a turn first. Make it Falter in time and the attack is cancelled.'}]:[])],
 clapper:f=>[{n:'Double Toll',h:[[.62,0,1],[.5,0,1,f.v?1:0]],t:'Two quick headbutts.'},{n:'Late Toll',h:[[.62,0,1],[1.05,0,1,f.v?1:0]],t:'Hangs in the air before the second hit. Wait for the flash.'}],
 ringer:f=>[f.v?{n:'Double Anchor',splash:1,h:[[1,0,.62],[.85,0,.62]],t:'Two slow swings.'}:{n:'Anchor Drop',splash:1,h:[[1.05,0,1]],t:'One slow, heavy swing.'},{n:'Shelter',t:'Always on. Enemies beside it take 25% less damage until it Falters.'}],
 cantor:f=>[{n:'Hymn',t:`Gives ${f.v?'every ally':'one ally'} an extra hit on its next attack. Falter breaks the song.`},{n:'Thin Note',h:[[.8,0,.75]],t:'Used when there is nobody to sing for.'},{n:'Open Throat',team:1,h:[[1.1,0,1,1]],t:'Every third turn.'}],
 treble:f=>f.solo||!partner(f)?[{n:'Half-Muffled',h:[[.5,0,.42],[.34,0,.42],[.34,0,.42],[.92,0,.6]],t:'Three fast hits, then a late one.'}]:[{n:'Change Ringing',h:[[.6,0,.45],[.55,1,.55],[.42,0,.45],[.8,1,.55]],t:'The twins take turns hitting.'},{n:'Rope Snap',team:1,h:[[1.05,0,.55,1]],t:'Every third turn.'},{n:'Single Pull',h:[[.7,0,.6],[.55,0,.6]],t:'Used while Tenor has Faltered.'}],
 tenor:f=>f.solo||!partner(f)?[{n:'Hammer and Rope',h:[[.7,0,.6],[.95,0,.8]],t:'The second hit is slower.'},{n:'Ground Bass',team:1,h:[[1.1,0,.6,1]],t:'Every other turn.'}]:[{n:'Tenor Behind',splash:1,h:[[1,0,.95]],t:'One slow, heavy fist.'}],
 precentor:()=>[{n:'Downbeat',h:[[.6,0,.55],[.45,0,.55],[.9,0,.7]],t:'Two quick hits, then a late one.'},{n:'Full Chorus',team:1,h:[[.75,0,.36],[.55,0,.36],[1,0,.55,1]],t:'Every fourth turn.'},{n:'Cue',t:'Every Clapper strikes at once, with an extra hit.'},{n:'Call the choir',t:'Brings back a fallen Clapper.'}],
 shearbill:f=>[{n:'Clean Cut',h:[[.6,0,.8],[1.05,0,1.2,2]],t:'The second snip hangs, then turns gold.'},{n:'Quick Trim',h:f.v?[[.55,0,.8],[.42,0,.8],[.6,0,.7,1]]:[[.55,0,1],[.42,0,1]],t:f.v?'Two quick snips and a red one.':'Two quick snips.'},{n:'Long Snip',h:[[.6,0,.9],[1.1,0,1.1]],t:'Hangs in the air before the second snip.'}],
 douser:f=>[{n:'Watering',t:`Heals ${f.v?'every hurt enemy for 12%':'the most hurt enemy for 18%'} of its max HP. Not on the turn after a Falter.`},{n:'Splash Zone',splash:1,h:[[.85,0,.95]],t:'One slow slosh.'},{n:'Downpour',team:1,h:[[1.1,0,.62]],t:'A white hit on everyone.'},{n:'Tip Over',t:'When it Falters, the enemies beside it lose 15 Cadence.'}],
 glazier:f=>[{n:'Loose Panes',h:[[.75,0,.7],[.5,0,.7]],t:'Throws two panes of glass.'},{n:'Burning Glass',team:1,h:f.v?[[1.25,0,.7,1],[.75,0,.5,1]]:[[1.25,0,.95,1]],t:'Every other turn.'+(f.v?' The beam sweeps back.':'')}],
 topiary:f=>f.bare?[{n:'Bare Branches',h:[[.48,0,.45],[.36,0,.45],[.9,0,.75,1]],t:'Two quick hits, then a red one.'},{n:'Stampede',team:1,h:[[.95,0,.7,1]],t:'Every other turn.'}]:[{n:'Antlers Down',splash:1,h:[[1,0,1]],t:'One heavy charge.'},{n:'Hooves',h:[[.6,0,.5],[.5,0,.5],[1,0,.7,2]],t:'The last stamp is gold.'},{n:'Rut',h:[[.7,0,.75],[.95,0,.75]],t:'The second hit is late.'}],
 headgardener:()=>[{n:'Deadheading',h:[[.7,0,.6],[.5,0,.6],[1,0,.65]],t:'Three cuts, the last one late.'},{n:'Edging',splash:1,h:[[.95,0,.95]],t:'Used when nobody needs planting.'},{n:'The Long Sweep',team:1,h:[[1.15,0,.8,2]],t:'Every fourth turn. One parry saves everyone.'},{n:'Hard Prune',h:[[.6,0,.5],[.42,0,.5],[.85,0,.7,1]],t:'Two quick cuts, then a red one.'},{n:'Replant',t:'Brings back a fallen helper at 60% health.'}],
 founder:()=>[{n:'Ladle Swing',splash:1,h:[[1,0,.95]],t:'One slow, heavy swing.'},{n:'Two Moulds',h:[[.7,0,.6],[.95,0,.7]],t:'The second hit is late.'},{n:'The Pour',team:1,h:[[1.15,0,.62,1]],t:'Every third turn. Molten metal over the whole floor.'},{n:'Furnace',t:'Always on. 12% more damage for each turn it takes, up to 60%. Falter puts it out.'}],
 winder:f=>HOURS.slice(1).map((m,i)=>({...m,t:i+1===(f.hour||0)%5+1?'Next.':''})),
 vivarium:f=>f.bare?[{n:'Overgrowth',team:1,h:[[.9,0,.4],[.6,0,.45,1]],t:'Every other turn. The second hit is red.'},{n:'Runners',h:[[.5,0,.48],[.36,0,.48],[.9,0,.66]],t:'Two quick hits, then a late one.'}]:[{n:'Slow Lunge',splash:1,h:[[1.05,0,.95]],t:'One slow, heavy hit.'},{n:'Feelers',h:[[.6,0,.55],[.95,0,.85,2]],t:'The second hit is gold.'},{n:'Broken Gutter',team:1,h:[[1.1,0,.55]],t:'A white hit on everyone.'},{n:'Shell',t:'Takes half damage until it Falters. Breaks for good at half health.'}],
 orchid:()=>[{n:'Pose',t:`Every other turn. No attack, but each move that hits it brings the next strike ${n0(STING*100)}% of a turn closer.`},{n:'Snap Shut',h:[[.5,0,.72],[.32,0,.72]],t:'Two very quick hits.'},{n:'Long Reach',splash:1,h:[[1,0,1.2,2]],t:'One heavy gold hit.'},{n:'Petal Storm',team:1,h:[[.95,0,.5],[.6,0,.5,1]],t:'The second hit is red.'}],
 perennial:f=>[...PMOVES[f.phase],...rough('perennial',f.phase),{n:'Petals',t:`Always on. ${panes(f)} of 5 are up, and each one soaks 10% of the damage. Draining Cadence breaks them.`},...(f.phase===3?[{n:'Closed Bloom',team:1,h:[[1.6,2,1.9,2]],t:'Charges for a turn first. Make her Falter in time and it is cancelled.'}]:[])]};
Object.assign(FMOVES,ACT3,{duskwyrm:f=>[...WYRM[f.phase],...rough('duskwyrm',f.phase),...(f.phase===3?[DEPART]:[])]});
const BLURB={duskwyrm:'The last train, awake. Takes 35% less damage until it Falters. At 60% HP it swallows the clock and takes to the air.',bell:'The boss of the belfry. Takes 35% less damage until it Falters, and learns new attacks at 60% and 25% HP.',perennial:'The glasshouse itself, awake. Her petals soak up damage until her Cadence is drained, and she learns new attacks at 60% and 25% HP.'};
let foeAt=null;const espr=new Spr(FW,FH),ebell=new Spr(W,H);
function hitNote(f,m){if(!m.h)return'';const l=alive(),d=l.map(c=>stat(c,'def')),dm=(mu,df)=>f.atk*mu*might(f)*100/(100+df),sum=df=>n0(m.h.reduce((a,h)=>a+dm(h[2],df),0)),a=sum(Math.max(...d)),b=sum(Math.min(...d));
 return`<span class="hits">${m.h.map(h=>`<img src="${sigIcon(h[3]||0)}" alt="${SIGN[h[3]||0]}" title="${SIGN[h[3]||0]}">`).join('')}</span><small>${m.team?'Hits everyone':m.splash?'One hero, half to those beside them':'One hero'} · ${a===b?a:a+' to '+b} damage${m.h.length>1?' if every hit lands':''}</small>`}
/* how each hero's element does against this foe */
const matchups=f=>`<div class="mu">${alive().map(c=>{const v=versus(DEF[c.id].el,f.d.el);return`<span>${elTag(DEF[c.id].el).replace(EL[DEF[c.id].el].n,DEF[c.id].name)} ${v>0?'<b class="up1">▲ strong</b>':v<0?'<b class="dn1">▼ weak</b>':'even'}</span>`}).join('')}</div>`;
function foeWin(){const l=foes();if(!l.includes(foeAt))foeAt=l[0];const f=foeAt,d=f.d;
 $('ec').innerHTML=l.map((o,i)=>`<button aria-pressed="${o===f}" data-f="${i}">${o.name}${o.tag?' '+o.tag:''}</button>`).join('')+'<button id="ex">Close</button>';$('en').textContent=f.name;
 const st=foeStates(f);
 $('ed').innerHTML=`<p>${BLURB[f.id]||d.info}${f.v?' '+d.vinfo:''}${d.elite&&!d.soak?' Takes 15% less damage until it Falters.':''}</p><dl>${[['Element',elTag(d.el)],['HP',n0(f.hp)+' / '+n0(f.max)],['Cadence',f.falter?'Faltered':n0(f.cad)+' / '+n0(f.maxCad)],['ATK',n0(f.atk*might(f))],['DEF',n0(f.def)],['SPD',n0(spdOf(f))]].map(a=>`<div><dt>${a[0]}</dt><dd>${a[1]}</dd></div>`).join('')}</dl>${st.length?'<h3>Right now</h3><ul class="now">'+st.map(a=>`<li>${stat1(...a)}<span>${SDEF[a[0]][0]}</span></li>`).join('')+'</ul>':''}${matchups(f)}<h3>Attacks</h3>${FMOVES[f.id](f).map(m=>`<div class="mv"><b class="h3">${m.n}</b>${hitNote(f,m)}${m.t?`<span>${m.t}</span>`:''}</div>`).join('')}<p class="key">${[0,1,2].map(i=>`<span><img src="${sigIcon(i)}" alt="">${SIGN[i]}</span>`).join('')}</p><p><small>Damage is before shields. ${d.boss?'':`Enrages after ${RAGE} turns and hits harder every turn after that.`}</small></p><h3>Elements</h3><div class="elw">${wheel(d.el)}<p>Each beats the next one round. Strong hits do 25% more damage and drain 50% more Cadence. Weak hits do 20% less. It never changes the damage you take.</p></div>`}
function foePortrait(t){const g=$('ecv').getContext('2d'),f=foeAt;if(!f)return;g.clearRect(0,0,130,110);
 if(f.d.boss){ebell.clear();drawBoss(ebell,t);ebell.done();g.drawImage(ebell.c,...f.d.crop,0,0,130,110);return}
 if(f.d.clip){const s=BIG3[2];/* borrowed between two frames */g.drawImage(pic3(f.id,f.v,t),AX-65,AY-102,130,110,0,0,130,110);return}
 drawFoe({...f,spr:espr,po:{...fpose(f,'idle')},glint:0,flash:0,tip:{},hand:{}},t);g.drawImage(espr.c,-23,-14)}
function openFoes(){if(!G.on||loading||$('foe').open)return;if(react.on){say('Finish defending first',.8);return}if(!foes().length||!coach.ok('info'))return;foeAt=tgt();coach.did('info');foeWin();paused=true;$('foe').showModal();$('foe').scrollTop=0}
$('foe').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='ex')return $('foe').close();foeAt=foes()[+b.dataset.f];keep($('foe'),foeWin)};
$('foe').addEventListener('close',()=>{paused=false});

/* ---------- moving round menus with arrows or WASD ---------- */
const DIR={arrowup:[0,-1],w:[0,-1],arrowdown:[0,1],s:[0,1],arrowleft:[-1,0],a:[-1,0],arrowright:[1,0],d:[1,0]};
let byKey=false;addEventListener('pointerdown',()=>byKey=false,true);
const buttons=r=>[...r.querySelectorAll('button:not([disabled]),input')].filter(b=>b.getClientRects().length);
const mid=b=>{const r=b.getBoundingClientRect();return[(r.left+r.right)/2,(r.top+r.bottom)/2,r.width/2,r.height/2]};
function navRoot(){const o=[...document.querySelectorAll('dialog[open]')].pop();return o||['over','start','menu','camp','tale'].map($).find(e=>!e.hidden&&e.getClientRects().length)||null}
function focusOn(b){byKey=true;b.focus({focusVisible:true});b.scrollIntoView({block:'nearest',inline:'nearest'})}
/* the nearest button that way: distance along the direction, plus a heavy price for drifting off to the side */
function nav(root,[dx,dy]){const l=buttons(root);if(!l.length)return;const cur=document.activeElement;if(!l.includes(cur))return focusOn(l[0]);const[x0,y0,w0,h0]=mid(cur);let best=null,bs=1e9;
 /* along the shelf, left and right go item by item and never jump out of the row early */
 if(dx&&cur.parentElement.id==='cstock'){const r=l.filter(b=>b.parentElement===cur.parentElement&&Math.abs(mid(b)[1]-y0)<h0),n=r[r.indexOf(cur)+dx];if(n)return focusOn(n)}
 /* sideways: something in the same row wins over anything above or below it */
 for(const row of dx?[1,0]:[0])if(!best)for(const b of l)if(b!==cur){const[x1,y1,w1,h1]=mid(b),along=dx?(x1-x0)*dx:(y1-y0)*dy,gap=dx?Math.max(0,Math.abs(y1-y0)-h0-h1):Math.max(0,Math.abs(x1-x0)-w0-w1),side=dx?Math.abs(y1-y0):Math.abs(x1-x0);if(along<=4||row&&gap>0||(dx?gap>0&&along<w0:gap>0&&along<h0))continue;const v=along+gap*4+side*.3;if(v<bs){bs=v;best=b}}
 if(best)focusOn(best);else if(root.id!=='menu'&&dy&&root.scrollHeight>root.clientHeight+4)root.scrollBy(0,dy*90);else if(root.id==='menu')focusOn(dy>0?l[0]:l[l.length-1])}
/* redrawing a screen throws its buttons away: put keyboard focus back on the same one, or the closest */
function keep(root,fn){const a=document.activeElement,in0=root.contains(a)&&a.tagName==='BUTTON',at=in0&&mid(a),k=in0&&(a.id?'#'+a.id:[...a.attributes].filter(t=>t.name.startsWith('data-')).map(t=>`[${t.name}="${t.value}"]`).join(''));fn();
 if(!in0||!byKey||root.contains(document.activeElement)&&!document.activeElement.disabled)return;const s=k&&root.querySelector(k);if(s&&!s.disabled)return focusOn(s);const l=buttons(root);if(l.length)focusOn(l.map(b=>[b,mid(b)]).sort((p,q)=>Math.hypot(p[1][0]-at[0],p[1][1]-at[1])-Math.hypot(q[1][0]-at[0],q[1][1]-at[1]))[0][0])}
