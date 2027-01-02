/* ---------- combat: heroes against a list of foes ---------- */
/* counter: damage and Cadence drain. el: strong damage, strong Cadence drain, weak damage. The current rules. RULE_OLD restores the first prototype's, which tests/golden.py checks against. */
const RULE={streak:[6,9,12],perfectSP:1,gold:.35,halfHit:true,counter:[1.5,15],whole:true,el:[1.25,1.5,.8],shield:[.11,.6],edge:[.09,.12],arms:true,st:null};
const RULE_OLD={streak:[6,6,6],perfectSP:0,gold:0,halfHit:false,counter:[1.2,12],whole:false,el:null,shield:[.1,.5],edge:[.06,0],arms:false,st:{vesper:{hp:900,def:50},hex:{hp:950,def:60},fathom:{hp:950,def:55},ode:{hp:980,def:65},vigil:{hp:1050},maul:{hp:1000,def:60}}};
const G={foes:[],h:{},target:null,sp:3,streak:0,flame:0,notes:0,on:false,busy:false,active:null,log:{parry:0,dodge:0,hurt:0,turns:0,perfect:0},get boss(){return this.foes[0]}};
let parts=[],pops=[],fx=[],shake=0,cam={x:200,y:112,z:1},ultQ=[],pick=null,fightId=0,sig=null,onEnd=null,encounter=null,diff={hp:1,atk:1};

/* ---------- stats, including weapon ranks, run upgrades and battle boosts ---------- */
const wp=c=>DEF[c.id].W[gear[c.id]],wears=(c,w)=>wp(c).id===w;
/* somebody standing carries it. arms is off for the first prototype's rules */
const arm=w=>RULE.arms&&alive().some(c=>wears(c,w)),carrier=w=>alive().find(c=>wears(c,w));
const rankOf=(id,k)=>RUN&&!practice?RUN.rank[id+k]||0:0;
const up=id=>RUN&&!practice?RUN.ups[id]||0:0;
const boost=id=>RUN&&!practice&&RUN.boosts.includes(id)?1:0;
const weaponStat=(id,k,s)=>{const b=DEF[id].W[k].b[s]||0;return b>0?b*(1+.5*rankOf(id,k)):b};
/* 5, +3 while Vigil stands, +1 with three Spare Keys, never more than 8 */
const spMax=()=>Math.min(SP_TOP,SP_BASE+(G.h.vigil&&G.h.vigil.alive?3:0)+(up('key')>2?1:0))-(RUN&&!practice&&RUN.capd||0);
/* Open Tab lets a team owe two points */
const canSpend=()=>G.sp>0||rel('tab')&&G.sp>-2;
/* already counts the flame */
const mend=(c,k)=>stat(c,'hp')*MEND[k]*(G.flame||0);
/* past the Bellwarden the climb has made the thin ones tougher */
const HARDY=['bastion','tallow'],hardy=c=>RUN&&!practice&&RUN.past&&!HARDY.includes(c.id)?TUNE.hardy:0;
const MODS={hp:c=>12*up('oak')+hardy(c)+statKeep('coat')-(rel('shield')?10:0)-(RUN&&!practice?15*(RUN.scar||0):0),atk:()=>10*up('whet')+statKeep('edge')+25*boost('tonic')+40*boost('pepper'),def:()=>14*up('rivet')+30*boost('broth')-20*boost('pepper')};
const FLAT={spd:()=>6*up('boots')+12*boost('draught'),cr:()=>8*up('eye'),cd:()=>18*up('thread')};
function stat(c,k){const d=DEF[c.id];let v=(RULE.st&&RULE.st[c.id]&&RULE.st[c.id][k]||d.st[k])+weaponStat(c.id,gear[c.id],k)+(FLAT[k]?FLAT[k]():0),m=0;
 for(const b of c.buffs){if(k==='atk'||k==='spd')m+=b[k]||0;else v+=b[k]||0}
 const run=MODS[k]?MODS[k](c):0;return k==='atk'||k==='spd'?v*(1+(m+run)/100):v*(1+run/100)}

/* ---------- making fighters ---------- */
const SLOT=[{x:142,y:186},{x:98,y:198},{x:58,y:184}];
const FSLOT=[[],[{x:300,y:186}],[{x:258,y:180},{x:326,y:190}],[{x:240,y:178},{x:296,y:192},{x:350,y:178}]];
const c0={};for(const i of ALL)c0[i]=sprFor(i);
const bspr=new Spr(W,H),fsprs=[0,1,2].map(()=>new Spr(FW,FH));
function mkHero(id,slot=0){const h=SLOT[slot],c={id,buffs:[],x:inX(h.x),y:h.y,hx:inX(h.x),hy:h.y,shield:0,shT:0,e:40,dist:10000,flash:0,po:{...POSE[id].idle},alive:true,flow:0,edge:0,pulled:false,ref:false,spring:0,ch:0,paid:0,gave:0,vis:{},/* the four: stored parries, the stance and parries since it began, Violet Hour turns, petals, attacks and turns counted, how full the glass is */eyes:0,stance:0,seen:0,dusk:0,petal:0,att:0,four:0,tn:0,fill:0,warded:false,ember:0,emT:0,spr:c0[id]};c.hp=stat(c,'hp');return c}
function mkFoe(id,slot,n,v){const d=FOE[id],s=(d.boss?{x:305,y:186}:FSLOT[n][slot]),hp=n0(d.hp*(v?1.25:1)*diff.hp),cad=d.cad*(rel('mute')?1.15:1);
 return{foe:true,id,d,v:!!v,name:v?d.vname:d.name,tag:'',slot,hp,max:hp,cad,maxCad:cad,atk:d.atk*(v?1.1:1)*diff.atk,def:d.def,spd:d.spd,dr:d.dr||1,alive:true,phase:1,falter:false,dist:10000,slow:0,wet:0,mark:0,ground:0,/* Harrow's arrow, Widowsilk, Winterbourne, sips left */pin:0,web:0,chill:0,sips:0,charge:0,mv:0,cut:false,late:0,song:0,rage:0,turns:0,solo:false,flash:0,x:d.boss?s.x:inX(s.x),y:s.y,hx:d.boss?s.x:inX(s.x),hy:s.y,gy:s.y,po:d.boss?{}:{...FP[id].idle},tip:{x:s.x-14,y:s.y-30},hand:{x:s.x-10,y:s.y-30},spr:d.clip?BIG3[slot]:fsprs[slot],seed:slot*1.7}}
const BELL={foes:['bell'],intro:'The Bellwarden wakes'};
function reset(enc=BELL){fightId++;hold=false;speed=1;if(coach.clear)coach.clear();waits=[];tweens=[];parts=[];pops=[];fx=[];ultQ=[];clearShapes();hint=null;sel=false;pick=null;sig=null;freeze=0;cam={x:200,y:112,z:1};encounter=enc;
 G.h={};IDS.forEach((i,k)=>G.h[i]=mkHero(i,k));
 G.foes=enc.foes.map((e,k)=>{const v=e.endsWith('*'),f=mkFoe(v?e.slice(0,-1):e,k,enc.foes.length,v);if(f.d.look1)f.po={...fpose(f,'idle')};return f});G.act=0;
 const seen={};for(const f of G.foes){const same=G.foes.filter(o=>o.id===f.id);if(same.length>1){seen[f.id]=(seen[f.id]||0)+1;f.tag=['','I','II','III'][seen[f.id]]}}
 Object.assign(B,{sway:0,lean:0,gl:[0,0],dy:0,shut:0,cut:0,dim:1});still(0);B.f=REST.map(p=>({...p}));setPlace(enc.place||0);if(G.boss.d.wake)G.boss.d.wake(G.boss);G.target=G.foes[0];G.sp=3;G.streak=0;G.trial=G.drill=null;G.flame=0;G.brim=G.echoed=G.held=G.slab=G.heavy=0;G.notes=G.h.ode&&!dusk('o3')?SONG.start:0;G.basics=0;G.skills=0;G.used=0;G.deeds={};G.ul=null;G.fury=0;G.perf=0;G.keen=0;G.by=null;G.free=0;G.saved=false;G.hush=G.letter=false;G.moon=0;react.soft=false;G.bet=null;G.stepped=false;G.posted=false;G.fair=[];G.tally={n:0,t:-9,act:0};if(G.h.ocellus&&RULE.arms&&armed('ocellus','eye'))G.h.ocellus.eyes=OCE.start;BIRD.on=false;BIRD.id++;G.active=null;G.busy=false;G.on=false;
 G.log={parry:0,dodge:0,hurt:0,turns:0,perfect:0};G.rec=newRec();G.move='';Object.assign(react,{on:false,src:[],tg:[]})}
const react={on:false,tg:[],src:[],press:null,lock:0,gold:false};

/* a boss's numbers for the phase it is in */
const phs=f=>(f.d.ph||PH)[f.phase];
/* ---------- who is standing, who is next to whom ---------- */
const alive=()=>IDS.map(i=>G.h[i]).filter(c=>c.alive);
const foes=()=>G.foes.filter(f=>f.alive);
const beside=(list,u)=>{const i=list.indexOf(u);return[list[i-1],list[i+1]].filter(Boolean)};
const guarded=f=>beside(foes(),f).some(o=>(o.id==='ringer'||o.id==='warden')&&!o.falter);
const partner=f=>G.foes.find(o=>o!==f&&o.alive&&(o.id==='treble'||o.id==='tenor'));
function tgt(){if(!G.target||!G.target.alive)G.target=foes()[0]||G.foes[0];return G.target}
function aim(f){if(f&&f.alive&&G.on&&!G.busy&&pick){G.target=f;ui()}}
function cycle(d){const l=foes();aim(l[(l.indexOf(tgt())+d+l.length)%l.length])}
const spdOf=u=>u.foe?(u.d.boss?phs(u).spd:u.spd*(1+(u.solo?.3:0)))*(u.slow>0?.85:1):stat(u,'spd');

/* ---------- effects ---------- */
/* the Topiary without its leaves has its own poses */
/* look1: a foe that stands differently in some states says which pose it wants */
const fpose=(c,n0)=>{const n=c.d.look1?c.d.look1(c,n0):n0;return c.bare?{...FP[c.id]['b'+n]||FP[c.id][n],an:1}:FP[c.id][n]};
/* Ocellus in his stance and Sagitta after her ultimate stand differently */
const standAs=(c,n)=>n==='idle'&&c.stance?'stance':n==='idle'&&c.dusk>0?'hover':n;
const pose=(c,n,d=.14,e='out')=>c.foe&&c.d.clip?clipPose(c,n,d):tween(c.po,c.foe?fpose(c,n):POSE[c.id][standAs(c,n)]||POSE[c.id][n],d,e);
const rest=(f,d=.3)=>{if(!f.d.boss&&f.alive)pose(f,f.falter?'falter':'idle',d)};
const pop=(x,y,s,c='#fff6ea',z=30,d=.95)=>pops.push({x:x+rnd(6,-6),y,s,c,z,t:now,d});
function burst(x,y,c,n=16,v=90,g=160){for(let i=0;i<n;i++){const a=rnd(6.28),s=rnd(v,v*.2);parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-20,g,l:rnd(.6,.2),c:Array.isArray(c)?c[i%c.length]:c,s:Math.random()>.6?2:1})}}
const quake=v=>{if(!calm&&SET.shake)shake=Math.max(shake,v)};
const look=(x,y,z,d=.35)=>calm?Promise.resolve():tween(cam,{x,y,z},d,'io');
const home=()=>look(200,112,1,.4);
let sayT=0;function say(s,d=1.3){$('say').textContent=s;sayT=now+d}
const fxAdd=(k,o)=>fx.push({k,t:now,d:.4,...o});
/* where numbers, sparks and slashes land on a foe */
const spot=f=>f.d.at?f.d.at():f.d.boss?{px:B.x-14,py:96,bx:B.x-24,by:118,sx:B.x-33,sy:140,cx:B.x,cy:110,ty:76}:{px:f.x-2,py:f.y-f.d.tall*.62,bx:f.x-8,by:f.y-f.d.tall*.5,sx:f.x-4,sy:f.y-f.d.tall*.45,cx:f.x,cy:f.y-f.d.tall*.5,ty:f.y-f.d.tall-12};
const energy=(c,v)=>{if(!c.alive)return;const m=DEF[c.id].maxE,was=c.e;c.e=Math.min(m,c.e+v*stat(c,'er')/100*(rel('glass')?.8:1));if(was<m&&c.e>=m&&G.on)snd('ultready',{g:-6})};

/* ---------- Cadence and Falter ---------- */
/* Harrow's arrow makes every drain on that enemy bigger, whoever it comes from */
const pinned=f=>f.pin>0?1+HAR.mark:1;
function drain(f,v){if(f.falter||f.hp<=0)return;if(f.pin>0){const w=v*HAR.mark;f.more=(now-(f.moreT??-9)<.8?f.more||0:0)+Math.min(w,Math.max(0,f.cad-v));f.moreT=now;deed('harrow',Math.min(w,f.cad));v+=w}f.cad=Math.max(0,f.cad-v);if(f.cad<=0)falter(f);else if(f.d.drained)f.d.drained(f)}
/* how far a Falter throws an enemy back. Harrow's arrow makes it last longer */
const slip=f=>{const b=G.h.bastion;return(f&&f.pin>0&&RULE.arms?HAR.slip:0)+3000*(1+(b&&b.alive?stat(b,'dis')/100:0))*(1+.25*up('silence'))*(ref('falter',6)?1.1:1)};
function falter(f){const d=slip(f),s=spot(f);f.falter=true;f.nail=0;f.sips=VEL.sips+(armed('velella','siphon')?4:0)+(dusk('j1')?2:0)+(duo('rj')?2:0);feat('fell');if(dm('r3')&&f.pin>0){point1();pop(s.cx,s.ty+14,'+1 skill point','#f0905a',20,1.1)}if(G.h.sagitta&&G.h.sagitta.alive&&!G.fair.includes(f))G.fair.push(f);if(G.active===f){f.late+=d;f.cut=true}else f.dist+=d;
 if(f.charge){f.charge=0;say(`Falter! ${f.d.big} cancelled`,1.8)}
 else if(f.id==='cantor'&&G.foes.some(o=>o.song)){for(const o of G.foes)o.song=0;say('Falter! The song breaks',1.6)}
 else say(f.d.boss?'Falter!':f.name+' Falters!',1.5);
 if(up('breath'))for(const a of alive())heal(a,stat(a,'hp')*.04*up('breath'));if(up('opening'))for(const a of alive())energy(a,up('opening')>1?22:14);
 if(ref('falter',4)){point1();pop(s.cx,s.ty+14,'+1 skill point','#ff8a5c',20,1.1)}if(ref('falter',8)&&!f.spilt){f.spilt=1;const v=Math.min(f.hp-1,n0(f.max*(f.d.boss?.04:.1)));if(v>0){f.hp-=v;pop(s.px,s.py,v,'#ff8a5c',34)}}
 SFX.falter();freeze=.12;quake(f.d.boss?9:6);burst(s.cx,s.cy,['#ffe9a6','#ff7a45','#fff6ea'],f.d.boss?50:26,f.d.boss?170:130);fxAdd('ring',{x:s.cx,y:s.cy,c:'#fff6ea',d:.6,r:f.d.boss?120:60});
 if(f.d.down)f.d.down(f);else if(f.d.boss)for(const i of[0,1])tween(B.f[i],{x:REST[i].x,y:182},.4,'in');else pose(f,'falter',.3);if(f.d.tip)f.d.tip(f)}

/* ---------- damage to foes ---------- */
/* n skill points just went into a move */
function spent(n){G.used+=n;feat('spent',n);if(G.h.vigil&&G.h.vigil.alive)deed('vigil',n);if(G.bet)for(let i=0;i<n;i++)betEvent('skill');if(rel('pawn'))G.fury=Math.min(10,G.fury+n)}
/* a hit that belongs to a skill. A charged Rend counts, the crow and Double Step do not */
const skilled=(c,o)=>G.by===c&&!o.crow&&!o.extra;
/* Bloodtithe: what does not fit turns into a small shield */
function feast(c,v){const h=v*RULE.edge[0],spare=h-(stat(c,'hp')-c.hp);heal(c,h);if(RULE.edge[1]&&spare>=1){c.shield=Math.max(c.shield,Math.min(stat(c,'hp')*RULE.edge[1],c.shield+spare));c.shT=2}}
/* crit rate and crit damage of one hit */
function critOf(c,o){let cr=stat(c,'cr')+(o.cr||0),cd=stat(c,'cd');if(wears(c,'reprise'))cr+=c.edge*20;if(c.id==='vesper'){cr+=c.flow*25;if(duo('vo')&&G.notes>=songMax())cr=Math.max(cr,100)}if(o.over)cd+=Math.max(0,cr-100)*2;if(skilled(c,o)){for(const b of c.buffs)cd+=b.scd||0;if(G.keen)cd+=30}if(c.four){cr=Math.max(cr,100);cd+=40}return[cr,cd]}
const seamed=(f,o)=>f.mark>0&&!o.sets&&!o.splash;
/* what one hit comes to. Changes nothing, so foretell() can ask it too */
function dmgOf(c,f,val,o,crit,cd){const raw=val+(seamed(f,o)?stat(G.h.vesper,'atk')*.4:0)+(f.falter&&c.id==='sagitta'?stat(c,'atk')*sagConv(c)*cadHit(c,f,o,crit)*pinned(f)/(RULE.el&&versus(DEF[c.id].el,f.d.el)>0?RULE.el[1]:1):0),mu=RULE.el?versus(DEF[c.id].el,f.d.el):0;return n0(raw*100/(100+f.def)*(mu>0?RULE.el[0]:mu<0?RULE.el[2]:1)*(crit?1+cd/100:1)*(f.falter?1.2*(1+.2*up('band')):f.d.soak?f.d.soak(f):f.dr)*(guarded(f)?.75:1)*bonus(c,f,o)*armsUp(c,f,o))}
/* what the weapon in hand adds to one hit */
function armsUp(c,f,o){return(f.falter&&wears(c,'jade')?1.3:1)*(c.heat&&!o.counter&&wears(c,'furnace')?1+.12*c.heat:1)*(c.lit?1.15:1)*(f.hp>=f.max&&wears(c,'shrike')?1.35:1)*(f.hp<f.max*.4&&wears(c,'overdue')?1.3:1)*(c.petal&&wears(c,'lotus')?1+.06*c.petal:1)*(f.web&&f.web!==1+ALL.indexOf(c.id)?1.1:1)*(c.dusk>0&&c.id==='sagitta'?1+SAG.dmg:1)*(c.id==='maul'&&f.pin>0&&duo('mr')&&G.ul!==c&&!o.counter?1.25:1)*(f.falter&&G.h.harrow&&G.h.harrow.alive?1+HAR.pas:1)*refBonus(c,f,o)}
/* and to the Cadence it drains */
const armsCad=(c,v,o)=>!RULE.arms||!v?v:(G.heavy&&skilled(c,o)?2:1)*(v+(wears(c,'undertow')&&!o.splash?4:0))*(wears(c,'pride')&&(skilled(c,o)||G.ul===c)?1.5:1)*moreCad(c);
/* Borrowed Tide on whoever has it, and Violet Hour on Sagitta */
const moreCad=c=>(c.buffs.some(b=>b.tide)?1+VEL.cad:1)*(c.dusk>0&&c.id==='sagitta'?1+SAG.up:1);
/* all the Cadence one hit asks for, before the arrow in the enemy */
const cadHit=(c,f,o,crit)=>armsCad(c,(o.cad||0)+(crit&&!o.splash&&wears(c,'lode')?6:0),o)*(RULE.el&&versus(DEF[c.id].el,f.d.el)>0?RULE.el[1]:1);
function deal(c,f,val,o={}){if(!f||f.hp<=0){c.roll=undefined;c.cued=0;return}const[cr,cd]=critOf(c,o);if(G.keen&&skilled(c,o))G.keen=2;if(G.heavy&&skilled(c,o))G.heavy=2;if(glowing(c,o))c.glow=2;let burst1=false;
 const roll=c.roll===undefined?Math.random()*100:c.roll,crit=roll<cr,mu=RULE.el?versus(DEF[c.id].el,f.d.el):0,v=dmgOf(c,f,val,o,crit,cd);if(!o.counter)sting(f);if(seamed(f,o)&&!(o.crow&&duo('vf')))burst1=!--f.mark&&dm('v2');feat('blow',v);if(f.falter&&up('spoils')&&!o.splash&&c.spoil!==G.act){c.spoil=G.act;energy(c,up('spoils')>1?8:5)}if(mu>0&&up('vane')&&!o.splash)energy(c,up('vane')>1?9:5);recH(c.id,'d',Math.min(v,f.hp));tally(v);const was=f.falter;if(was&&c.id==='sagitta'&&o.cad)deed('sagitta',cadHit(c,f,o,crit)*pinned(f));f.hp=held(f,Math.max(0,f.hp-v));if(was)sip(c,f);if(wears(c,'widow'))f.web=1+ALL.indexOf(c.id);
 if(!o.splash){if(crit){if(c.id==='vesper')deed('vesper');c.edge=0;if(c.id==='vesper')energy(c,5);if(wears(c,'tithe'))feast(c,v)}else if(wears(c,'reprise'))c.edge=Math.min(4,c.edge+1)}if(c.heat&&!o.counter)c.hot=1;
 const s=spot(f);f.flash=now+.07;pop(s.px,s.py,crit?v+'!':v,crit?'#ffd15c':'#fff6ea',(crit?46:32)*(o.splash?.8:1));if(mu)pop(s.px,s.py+15,mu>0?'Strong':'Weak',mu>0?EL[DEF[c.id].el].c:'#b7a5ad',20,.8);burst(s.bx,s.by,[DEF[c.id].col,'#fff6ea'],o.big?40:o.quick?5:16,o.big?190:110);c.roll=undefined;landed(c,crit,o);freeze=o.big?.13:o.quick?.012:.055;quake(o.big?10:4);
 if(f.d.jolt)f.d.jolt(o.big);else if(f.d.boss){B.lean=o.big?22:9;tween(B,{lean:0},.5)}else if(f.hp>0&&!f.falter)pose(f,'hit',.05).then(()=>f.alive&&rest(f));
 drain(f,cadHit(c,f,o,crit));if(f.hp<=0)kill(f,c);else if(f.d.hurt)f.d.hurt(f);if(burst1&&f.hp>0){const v=G.h.vesper;pop(s.cx,s.ty,'The Seam bursts','#f0668c',22,1.1);fxAdd('ring',{x:s.cx,y:s.cy,c:'#f0668c',d:.4,r:44});hit1(v,f,stat(v,'atk')*1.2,{sets:1,extra:1})}}
/* main target plus partial damage to the living neighbours */
function splash(c,f,val,frac,o={}){const near=beside(foes(),f);deal(c,f,val,o);frac+=.15*up('shot');for(const n of near)deal(c,n,val*frac,{...o,cad:(o.cad||0)*frac,splash:1})}
/* everything standing; Cadence drain on the others is halved so one ultimate can't break a whole group for free */
function aoe(c,f,val,o={}){for(const n of[f,...foes().filter(x=>x!==f)])deal(c,n,val,n===f?o:{...o,cad:(o.cad||0)*.5,splash:1})}
/* everything one attack did, to all enemies together: the number in the top right corner */
function tally(v){const t=G.tally;if(t.act!==G.act){t.act=G.act;t.n=0;t.h=0;t.id=0}t.n+=v;t.h++;t.t=now}
function kill(f,c){if(!f.alive||f.d.boss)return;if(c&&up('trophy'))heal(c,stat(c,'hp')*.1*up('trophy'));const near=beside(foes(),f);f.alive=false;f.song=0;f.mark=0;f.falter=false;if(f.id==='cantor')for(const o of G.foes)o.song=0;
 const s=spot(f);SFX.kill();burst(s.cx,s.cy,f.d.bits,34,120);fxAdd('ring',{x:s.cx,y:s.cy,c:'#ff7a45',d:.5,r:46});pose(f,'dead',.35).then(()=>tween(f.po,{die:1},.7,'in'));
 const p=(f.id==='treble'||f.id==='tenor')&&partner(f);if(p){p.solo=true;p.atk*=1.35;say(p.name+' takes up the rope',2);SFX.bell();const q=spot(p);fxAdd('ring',{x:q.cx,y:q.cy,c:'#ff4a3a',d:.7,r:70});if(!p.falter)pose(p,'wind',.2).then(()=>rest(p,.5))}
 if(up('toll'))for(const o of near)drain(o,up('toll')>1?28:18);tgt()}

/* ---------- healing: Ember is HP lost in the last two turns. Tallow heals a big share of it, and a little of anything older ---------- */
function heal(c,v,by=c){if(!c.alive)return;v=Math.min(n0(v),stat(c,'hp')-c.hp);if(v>=1){recH(by.id,'e',v);c.hp+=v;c.ember=Math.min(c.ember,stat(c,'hp')-c.hp);pop(c.x,c.y-50,'+'+n0(v),'#9be88f',26)}}
const flameMult=()=>(1+.2*G.flame)*(armed('tallow','twin')?1.6:1);
/* flat: healing that needs no Ember. healing() is what it would come to, for the buttons */
const healing=(c,frac,flat=0)=>Math.min(stat(c,'hp')-c.hp,Math.min(c.ember,c.ember*frac*flameMult())+flat);
const worst=()=>alive().sort((a,b)=>a.hp/stat(a,'hp')-b.hp/stat(b,'hp'))[0];
function rekindle(c,frac,flat=0){if(!c.alive||(flat?stat(c,'hp')-c.hp:c.ember)<1)return 0;const v=healing(c,frac,flat),hot=Math.min(v,c.ember*frac*flameMult()),left=c.ember-v;heal(c,v,G.h.tallow||c);if(c.ember<0)c.ember=0;c.ember=Math.max(0,Math.min(left,stat(c,'hp')-c.hp));fxAdd('ember',{x:c.x,y:c.y,d:.8});/* only the Ember part, or every small heal would keep the shield up for good */if(duo('bt')&&hot>=2){c.shield+=hot/3;c.shT=Math.max(c.shT,2)}if(v>0)deed('tallow',v);return v}
/* Twinpyre: every heal costs Tallow 5% of current HP, which becomes Ember like any other loss */
function candleCost(c){if(!armed('tallow','twin'))return;const v=n0(c.hp*.05);if(c.hp-v<1)return;c.hp-=v;c.ember+=v;c.emT=2;pop(c.x+10,c.y-40,v,'#ffb05c',20)}
/* Silverwyrm's second strike: at whoever else has the least HP left, or at the same one again */
const wyrmAim=f=>foes().filter(o=>o!==f&&o.hp>0).sort((a,b)=>a.hp-b.hp)[0]||(f.alive&&f.hp>0?f:null);
/* everyone's Ember comes back a little */
const stoke=k=>{for(const a of alive())if(a.ember>=1){const v=a.ember*k,l=a.ember-v;heal(a,v);a.ember=Math.min(l,stat(a,'hp')-a.hp)}};
const buff=(c,b)=>{c.buffs=c.buffs.filter(x=>x.n!==b.n);c.buffs.push(b)};
const pull=(c,p)=>{if(c.pulled||!c.alive)return false;c.pulled=true;c.dist=Math.max(0,c.dist-10000*p);return true};

/* ---------- hero moves ---------- */
const front=(f,k=0)=>f.d.boss?236+k:f.x-(f.d.wide||16)-26+k*.4;
const lane=(f,y=182)=>f.d.boss?y:f.y+2;
const dash=async(c,x,y=182)=>{SFX.whoosh();pose(c,'wind',.16);look(260,120,1.3);await tween(c,{x,y},.24,'io')};
const back=async c=>{pose(c,'idle',.25);home();await tween(c,{x:c.hx,y:c.hy},.28,'io')};
const slash=(x,y,r,a0,a1,c)=>fx.push({k:'arc',x,y,r,a0,a1,c,t:now,d:.22});
const wc=c=>WFX[c.id][gear[c.id]];
/* each weapon leaves its own mark on what it hits */
const mark=(c,f,big)=>{const s=spot(f);fxAdd(wc(c).k,{x:s.sx,y:s.sy,c:wc(c).c,c2:wc(c).c2,d:big?.6:.38,r:big?46:28})};
const ultIntro=async(c,d,n=40,v=80)=>{pose(c,'cast',.2);uls(c,'open')||SFX.cast();fxAdd('dark',{d});look(c.x,c.y-30,1.9,.4);burst(c.x,c.y-30,[wc(c).c,wc(c).c2],n,v,-60)};
const DO={
 vesper:{async basic(c){const f=tgt(),s=spot(f);swing(c,f,.375);await dash(c,front(f),lane(f));await wait(.08);pose(c,'strike',.07);await wait(.05);fxAdd('beam',{x:c.x+14,y:c.y-34,x1:s.sx+24,c:wc(c).c2,d:.16});mark(c,f);if(dusk('v1')){deal(c,f,stat(c,'atk')*.6,{cad:5});await wait(.13);if(f.hp>0){SFX.whoosh();fxAdd('beam',{x:c.x+14,y:c.y-28,x1:s.sx+24,c:wc(c).c,d:.16});mark(c,f);deal(c,f,stat(c,'atk')*.6,{cad:5})}}else deal(c,f,stat(c,'atk'),{cad:10});c.flow=0;energy(c,20);await wait(.28);await back(c)},
  async skill(c){const f=tgt(),s=spot(f);await dash(c,front(f,2),lane(f));pose(c,'slash',.07);await wait(.05);slash(s.sx,s.sy,34,-2.2,.9,wc(c).c);SFX.whoosh();await wait(.12);pose(c,'wind',.1);swing(c,f,.2);await wait(.14);pose(c,'strike',.06);await wait(.05);slash(s.sx+8,s.sy,40,2.4,-.8,wc(c).c2);mark(c,f,1);deal(c,f,stat(c,'atk')*1.6,{cad:15,sets:1});c.flow=0;if(f.alive){f.mark=3;if(duo('vg')&&c.buffs.some(b=>b.n==='Burning Late'))f.mark=5;pop(s.cx,s.ty,`Open Seam: ${f.mark} hits`,'#f0668c',22,1.2)}energy(c,30);await wait(.3);await back(c)},
  async ult(c){const f=tgt(),s=spot(f);await ultIntro(c,1.6);await wait(.65);look(270,120,1.35,.2);pose(c,'wind',.08);await tween(c,{x:Math.min(376,f.x+45),y:f.d.boss?184:f.y+3},.12,'in');
   for(let i=0;i<6;i++){slash(s.cx+rnd(16,-16),s.sy-20+rnd(22,-22),rnd(60,34),rnd(6),rnd(6)+2.4,i%2?wc(c).c2:wc(c).c);uls(c,'cut-'+(i%3+1),{in:.045,g:-3+i*.4})||SFX.whoosh();await wait(.07)}
   uls(c,'end',{in:.26});pose(c,'strike',.05);await wait(.25);mark(c,f,1);deal(c,f,ULTS.vesper(c),{cad:25+PAUSE(),big:1,over:1});c.flow=0;if(dusk('v3')&&f.hp<=0&&!over()){c.e=Math.min(DEF.vesper.maxE,c.e+DEF.vesper.maxE/2);pop(c.x,c.y-60,'Half her energy back','#f0668c',22,1.2)}if(duo('vt'))rekindle(c,1);await wait(.5);await back(c)}},
 bastion:{async basic(c){const f=tgt(),s=spot(f);swing(c,f,.41);await dash(c,front(f,8),f.d.boss?190:f.y+4);await wait(.1);pose(c,'strike',.07,'in');await wait(.06);fxAdd('ring',{x:s.sx+10,y:s.sy,c:wc(c).c2,d:.25,r:26});mark(c,f);{const v=15*(1+stat(c,'dis')/100);if(G.slab){G.slab=0;fxAdd('ring',{x:s.sx,y:f.d.boss?186:f.y,c:'#ffd98a',d:.5,r:150,flat:1});quake(7);aoe(c,f,S.bas(c),{cad:v})}else splash(c,f,S.bas(c),.5,{cad:v})}energy(c,20);await wait(.3);await back(c)},
  async skill(c){pose(c,'cast',.18);look(110,150,1.35);await wait(.25);pose(c,'slash',.08,'in');await wait(.08);snd('shieldup')||SFX.heavy();quake(5);const v=S.shield(c);for(const a of alive()){a.shield=Math.max(a.shield,v);a.shT=2;fxAdd('ring',{x:a.x,y:a.y-22,c:'#ffd98a',d:.5,r:32});pop(a.x,a.y-52,'Shield '+n0(v),'#ffd98a',22);if(armed('bastion','mercy'))heal(a,stat(c,'hp')*.02,c)}energy(c,30);await wait(.6);pose(c,'idle',.3);await home()},
  async ult(c){const f=tgt();await ultIntro(c,1.5);await wait(.6);look(250,130,1.2,.3);pose(c,'wind',.1);const x=Math.min(235,Math.min(...foes().map(o=>o.x))-26);uls(c,'end',{in:.36});tween(c,{x},.36,'lin');await tween(c,{y:100},.2,'out');await tween(c,{y:192},.14,'in');pose(c,'slash',.05);fxAdd('crack',{x,y:192,d:1.2});for(let i=0;i<5;i++)burst(x+10+i*(f.d.boss?18:32),192,['#4a1d3c','#ffd98a','#a63f5e'],10,150);
   for(const o of foes())o.ground=2;for(const o of foes())mark(c,o,1);aoe(c,f,ULTS.bastion(c),{cad:45*(1+stat(c,'dis')/100)+PAUSE(),big:1});if(duo('vb'))for(const o of foes()){o.mark=3;pop(spot(o).cx,spot(o).ty,'Shared Seam','#f0668c',22,1.2)}await wait(.6);await back(c)}},
 hex:{async basic(c){const f=tgt(),s=spot(f);pose(c,'wind',.16);look(200,112,1.1);await wait(.2);pose(c,'strike',.07);SFX.cast();const o={x:c.x+24,y:c.y-36};fxAdd('orb',{o,c:wc(c).c,d:.32});swing(c,f,.31);await tween(o,{x:s.sx+13,y:s.sy-15},.3,'in');mark(c,f);const o2=dusk('h1')&&other(f);deal(c,f,stat(c,'atk')*.8,{cad:8});if(o2&&o2.hp>0){const p=spot(o2);fxAdd('beam',{x:s.sx,y:s.sy-10,x1:p.sx,c:wc(c).c2,d:.2});mark(c,o2);hit1(c,o2,stat(c,'atk')*.4,{cad:4,splash:1});if(o2.hp>0&&Math.random()<S.slow(c)){o2.slow=2;pop(p.cx,p.ty,'Slowed','#5fd0bb',20,1.1)}}if(Math.random()<S.slow(c)&&f.hp>0){f.slow=2;deed('hex');pop(s.cx,s.ty,'Slowed','#5fd0bb',22,1.2)}else pop(s.cx,s.ty,'Not slowed','#cba9b4',20,1);energy(c,20);await wait(.25);pose(c,'idle',.25);await home()},
  async skill(c,t){pose(c,'cast',.2);SFX.cast();look((c.x+t.x)/2,150,1.4);await wait(.35);fxAdd('orb',{o:t,oy:-24,c:wc(c).c,d:.3});fxAdd('ring',{x:t.x,y:t.y-22,c:'#d6fff0',d:.5,r:34});fxAdd(wc(c).k,{x:t.x,y:t.y-24,c:wc(c).c,c2:wc(c).c2,d:.6,r:34});const ok=pull(t,1);if(ok)t.first=now;if(t.id==='vesper'&&duo('vh'))t.flow=3;if(t.id==='maul'&&duo('hm'))t.ch=Math.min(3,t.ch+1);if(duo('ht'))rekindle(t,.25);buff(t,{n:'Quicken',t:2,atk:S.qa(c),spd:S.qs()});pop(t.x,t.y-54,ok?'Acts next':'Boosted','#5fd0bb',24);burst(t.x,t.y-10,['#5fd0bb','#d6fff0'],24,60,-120);energy(c,30);if(armed('hex','hour'))c.late+=2000;if(dusk('h2'))t.plus=1;await wait(.5);pose(c,'idle',.25);await home()},
  async ult(c){await ultIntro(c,1.3,50,90);await wait(.7);look(100,150,1.4,.3);uls(c,'end',{in:.21});await wait(.2);SFX.bell();if(dusk('h3'))for(const o of foes()){o.dist+=1500;pop(spot(o).cx,spot(o).ty,'Pushed back','#5fd0bb',20,1.1);if(!o.d.boss){tween(o,{x:o.hx+10},.12).then(()=>o.alive&&tween(o,{x:o.hx},.3,'io'))}}if(duo('ho'))sing1(SONG.max);for(const a of alive())if(a!==c){const ok=pull(a,.5);a.buffs=a.buffs.filter(b=>!b.bad);buff(a,{n:'Overture',t:2,cr:20,cd:40});fxAdd('ring',{x:a.x,y:a.y-22,c:'#d6fff0',d:.6,r:40});fxAdd(wc(c).k,{x:a.x,y:a.y-24,c:wc(c).c,c2:wc(c).c2,d:.7,r:40});pop(a.x,a.y-54,ok?'Pulled forward':'Boosted','#5fd0bb',22);burst(a.x,a.y-10,['#5fd0bb','#d6fff0'],24,60,-120)}await wait(.7);pose(c,'idle',.25);await home()}},
 tallow:{async basic(c){const f=tgt(),s=spot(f);swing(c,f,.41);await dash(c,front(f,4),lane(f,188));await wait(.08);pose(c,'strike',.1,'in');await wait(.08);slash(s.sx-6,s.sy,32,2.6,-.4,wc(c).c);mark(c,f);const twice=dusk('t1')&&f.falter,wild=dusk('t3')&&G.flame>=5;deal(c,f,S.snuff(c),{cad:10});if(twice&&f.hp>0){await wait(.14);slash(s.sx-6,s.sy,32,-.4,2.6,wc(c).c2);mark(c,f);deal(c,f,S.snuff(c),{cad:0})}let any=rekindle(worst(),EMBER.basic,mend(c,'basic'));if(twice)any+=rekindle(worst(),EMBER.basic,mend(c,'basic'));if(any){G.flame=0;if(wild)wildfire(c);if(duo('to'))sing1(2)}energy(c,20);await wait(.3);await back(c)},
  async skill(c,t){pose(c,'cast',.22);snd('heal')||SFX.cast();look((c.x+t.x)/2,150,1.4);await wait(.35);fxAdd('ember',{x:t.x,y:t.y,d:1});fxAdd('ring',{x:t.x,y:t.y-22,c:wc(c).c2,d:.5,r:32});burst(t.x,t.y-8,['#ffb05c','#e6ffb8'],22,50,-120);const full=G.flame>=5,v=rekindle(t,EMBER.skill,mend(c,'skill'));G.flame=0;if(dusk('t2')){t.glow=1;pop(t.x,t.y-68,'Next attack +25%','#ffb05c',20,1.1)}if(full&&dusk('t3'))wildfire(c);if(v){candleCost(c);if(duo('to'))sing1(2)}else pop(t.x,t.y-54,stat(t,'hp')-t.hp<1?'Already full':'No Ember','#cba9b4',22);if(full&&duo('tg')){point1();pop(c.x,c.y-62,'+1 skill point','#ffd98a',20,1.1)}energy(c,30);await wait(.55);pose(c,'idle',.25);await home()},
  async ult(c){await ultIntro(c,1.4);await wait(.65);look(200,130,1.05,.3);pose(c,'slash',.1);uls(c,'hit',{in:.13})||SFX.bell();const f=tgt();for(const o of foes()){const s=spot(o);fxAdd('pillar',{x:s.cx,y:o.d.boss?186:o.y,c:'#ff9a45',d:.7});mark(c,o,1)}await wait(.12);aoe(c,f,ULTS.tallow(c),{cad:20+PAUSE(),big:1});await wait(.3);uls(c,'heal');if(dusk('t3')&&G.flame>=5)wildfire(c);let any=0;for(const a of alive()){fxAdd('pillar',{x:a.x,y:a.y,c:wc(c).c,d:.7});any+=rekindle(a,EMBER.ult,mend(c,'ult'))}G.flame=0;if(any){candleCost(c);if(duo('to'))sing1(2)}await wait(.6);pose(c,'idle',.25);await home()}},
 fathom:{async basic(c){const f=tgt(),s=spot(f);swing(c,f,.375);await dash(c,front(f),lane(f));await wait(.08);pose(c,'strike',.07);await wait(.05);slash(s.sx-2,s.sy,30,1.4,-1,wc(c).c);mark(c,f);const wet=dusk('f1')&&f.wet>0;deal(c,f,stat(c,'atk')*.9,{cad:10});energy(c,20);await wait(.28);await back(c);if(wet&&!over())await sendCrow(f,.5)},
  async skill(c){const f=tgt(),s=spot(f);pose(c,'slash',.14);look(230,125,1.2);await wait(.16);pose(c,'strike',.08);SFX.whoosh();const o={x:c.x+20,y:c.y-34};fxAdd('line',{o,h:c,c:'#b4c4e2',d:.62});swing(c,f,.17);await tween(o,{x:s.sx,y:s.sy},.16,'in');mark(c,f,1);if(dusk('f2'))for(const o of beside(foes(),f)){o.wet=CROW.turns;fxAdd('spray',{x:spot(o).sx,y:spot(o).sy,c:'#63e4ff',c2:'#e8feff',d:.4,r:22})}deal(c,f,stat(c,'atk')*1.4,{cad:15});if(f.alive&&f.hp>0){f.wet=CROW.turns;if(!f.d.boss){const X=f.x;tween(f,{x:X-14},.12).then(()=>tween(f,{x:f.hx},.3,'io'))}pop(s.cx,s.ty,'Waterlogged','#63e4ff',22,1.1)}pose(c,'wind',.12);tween(o,{x:c.x+18,y:c.y-30},.22,'out');energy(c,30);await wait(.34);pose(c,'idle',.25);home();await wait(.1)},
  async ult(c){const f=tgt();await ultIntro(c,1.7,44,90);SFX.caw();await wait(.6);look(270,120,1.15,.3);BIRD.id++;Object.assign(BIRD,{on:true,al:1,mode:'dive',ang:18,x:c.x-20,y:c.y-70});await tween(BIRD,{x:120,y:16},.2,'out');SFX.whoosh();
   for(const[k,o]of foes().entries()){if(k>2)break;const s=spot(o);BIRD.ang=Math.atan2(s.sy-BIRD.y,s.sx-BIRD.x)*57.3;uls(c,'dive-'+(k+1),{in:.14,g:-1});await tween(BIRD,{x:s.sx,y:s.sy},.13,'in');fxAdd('spray',{x:s.sx,y:s.sy,c:'#63e4ff',c2:'#e8feff',d:.6,r:46});SFX.whoosh();BIRD.ang=-60;await tween(BIRD,{x:s.sx+20,y:s.sy-70},.1,'out')}
   BIRD.on=false;for(let i=0;i<4;i++)fxAdd('wave',{x:120,y:120,x1:360,c:i&1?'#e8feff':'#63e4ff',d:.4+i*.08,r:30+i*10});uls(c,'end',{in:.19});await wait(.18);aoe(c,f,ULTS.fathom(c),{cad:20+PAUSE(),big:1});for(const o of foes()){o.wet=CROW.turns}buff(c,{n:'Hunt',t:G.active===c?3:2});pop(c.x,c.y-60,'The crow is hungry','#63e4ff',22,1.3);await wait(.55);pose(c,'idle',.25);await home()}},
 ode:{async basic(c){const f=tgt(),s=spot(f);pose(c,'wind',.16);look(210,112,1.1);await wait(.18);pose(c,'strike',.08);SFX.sing();const o={x:c.x+30,y:c.y-40};fxAdd('orb',{o,c:wc(c).c2,d:.3});swing(c,f,.29);await tween(o,{x:s.sx+2,y:s.sy},.28,'in');mark(c,f);if(dusk('o1')&&G.notes>=songMax()){fxAdd('ring',{x:s.sx,y:s.sy,c:'#d2c2ff',d:.5,r:130});aoe(c,f,stat(c,'atk')*.9,{cad:10})}else deal(c,f,stat(c,'atk')*.9,{cad:10});sing1(1);energy(c,20);await wait(.28);pose(c,'idle',.25);await home()},
  async skill(c){pose(c,'cast',.2);SFX.sing();look(110,145,1.35);await wait(.3);buff(c,{n:'Twicetold',t:G.active===c?3:2});sing1(3);for(const a of alive()){if(a!==c)energy(a,12);fxAdd(wc(c).k,{x:a.x,y:a.y-26,c:wc(c).c,c2:wc(c).c2,d:.7,r:34});burst(a.x,a.y-12,['#d2c2ff','#fff8ff'],14,50,-110)}say(`Twicetold: ${n0((songMult()-1)*100)}% more damage`,1.4);energy(c,30);await wait(.6);pose(c,'idle',.25);await home()},
  async ult(c){const f=tgt();await ultIntro(c,1.6,50,90);await wait(.6);look(230,125,1.1,.3);for(let i=0;i<3;i++){uls(c,'wave-'+(i+1),{g:-1})||SFX.sing();for(let k=0;k<2;k++)fxAdd('wave',{x:c.x+20,y:c.y-40,x1:370,c:k?'#d2c2ff':'#ffd98a',d:.5,r:24+i*12+k*8});await wait(.17)}
   pose(c,'strike',.08);uls(c,'end');for(const o of foes())mark(c,o,1);aoe(c,f,ULTS.ode(c),{cad:20+PAUSE(),big:1});sing1(songMax());buff(c,{n:'Encore',t:G.active===c?3:2});await wait(.6);pose(c,'idle',.25);await home()}}};
/* Grand Pause: more Cadence drained by an ultimate */
const PAUSE=()=>up('pause')?up('pause')>1?26:16:0;

/* run.js and marks.js replace these: saving in the middle of a fight, and counting for achievements */
let midSave=()=>{},feat=()=>{};
/* lessons.js replaces these; without a lesson running they do nothing */
let teaching=()=>false,coach={};
/* trials.js: told hears about every hero's move before it happens, graded about every defence in the trainer */
let told=()=>{},graded=()=>{},tooLate=()=>{},held=(f,v)=>v;
/* ---------- defending in real time ---------- */
const PW=.11,DW=.28,GR=.034;
function press(k){if(!react.on||paused||coach.drill&&!coach.press(k)||now<react.lock)return;react.press={k,t:now};react.lock=now+.42;
 for(const c of react.tg)if(c.alive){if(k==='parry')pose(c,'guard',.05);else{pose(c,'wind',.06);tween(c,{x:c.hx-22},.09).then(()=>c.alive&&tween(c,{x:c.hx},.2,'io'))}}}
/* type: 0 white (parry or dodge), 1 red (dodge only), 2 gold (parry it; dodging still costs some HP) */
function judge(ti,type){const p=react.press;react.press=null;if(!p)return'hit';const e=ti-p.t;if(p.k==='parry')return type!==1&&e<=PW?'parry':'miss';return e<=DW?'dodge':'hit'}
function hurt(c,mult,miss,f){let v=f.atk*mult*100/(100+stat(c,'def'))*(miss&&!(c.stance&&RULE.arms)?1.25:1)*(RULE.arms?(f.dull>0?.9:1)*(react.soft?.75:1)*(c.hp<stat(c,'hp')*.4&&arm('hearth')?.8:1):f.slow>0&&G.h.hex&&G.h.hex.alive&&armed('hex','thunder')?.92:1)*might(f)*(rel('rope')?1.15:1)*(G.sp<0?1.3:1)*(react.team&&up('wall')?up('wall')>1?.65:.8:1)*(c.dug?1-.08*c.dug:1)*(c.sly?.85:1)*(f.chill?.75:1)*(c.stance?1-OCE.calm:1)*(c.stance&&dusk('e2')?.65:1);if(c.sly)c.sly=0;if(c.petal&&wears(c,'lotus'))c.petal--;v=n0(v);
 if(rel('anchor')&&!c.warded){c.warded=true;pop(c.x+8,c.y-58,'No damage','#ffd98a',22);return}
 const shd=c.shield>0;if(shd){const a=Math.min(RULE.whole?Math.ceil(c.shield):c.shield,v);c.shield=Math.max(0,c.shield-a);v-=a;recH(G.h.bastion?'bastion':c.id,'s',a);if(G.h.bastion)deed('bastion',a);pop(c.x+8,c.y-58,'Blocked '+n0(a),'#ffd98a',20);drain(f,G.h.bastion?S.line(G.h.bastion):8);if(c.shield<=0&&dm('b1')&&!G.snap&&f.hp>0){G.snap=1;const b=G.h.bastion;mark(b,f);hit1(b,f,stat(b,'def')*1.2,{counter:1})}if(duo('bh'))f.slow=Math.max(f.slow,2);if(duo('bf')&&!G.posted){G.posted=true;sendCrow(f)}}
 if(wears(c,'titan')&&RULE.arms&&(!shd||c.id!=='bastion'))drain(f,10);
 if(!(shd&&duo('bo'))&&!react.soft)sing1(-3);
 if(up('last')&&!G.saved&&v>=c.hp){G.saved=true;v=Math.max(0,Math.floor(c.hp)-1);if(up('last')>1)c.hp=v+n0(stat(c,'hp')*.25);pop(c.x,c.y-66,'Last Light','#ffd98a',28,1.4)}
 if(c.safe)v=Math.min(v,Math.max(0,Math.floor(c.hp-c.safe)));v=Math.min(v,Math.ceil(c.hp));c.hp=Math.max(0,c.hp-v);recHurt(c,f,v);if(v>0&&G.bet)betEvent('hurt');G.log.hurt+=v;c.flash=now+.08;if(v>0){pop(c.x,c.y-46,v,'#ff8a78',32);c.ember+=v;c.emT=arm('ember')?4:2}energy(c,8+(up('bitter')?up('bitter')>1?16:9:0));pose(c,'hit',.05).then(()=>c.alive&&react.on&&pose(c,'idle',.3));
 if(c.hp>0&&boost('dress')&&!c.dressed&&c.hp<stat(c,'hp')*.35){c.dressed=true;heal(c,stat(c,'hp')*.25)}
 if(c.hp<=0){c.alive=false;c.shield=0;c.ember=0;c.buffs=[];pose(c,'down',.4);pop(c.x,c.y-30,'Down','#ff6a5a',34,1.4);if(c.id==='vesper')for(const o of G.foes)o.mark=0}}
function debuff(c){if(!c.alive)return;const ch=1.1*(1-stat(c,'res')/100);if(Math.random()<ch){buff(c,{n:'Muffled',t:2,atk:-25,bad:1});pop(c.x,c.y-62,'Muffled','#cba9b4',20,1.2)}else{pop(c.x,c.y-62,'Shrugged off','#d6fff0',20,1.2);if(c.id==='hex'&&!c.ref){c.ref=true;if(G.sp<spMax())G.sp++}}}

const FLASH=[{c:'#ffffff',s:'glint'},{c:'#ff4a3a',s:'red'},{c:'#ffc93c',s:'gold'}];
/* how each kind of foe moves through one hit: wind-up, flash, slam, recoil */
const RIG={
 bell:{slam:f=>phs(f).slam,from:(f,h)=>h[1]===2?B.f:[B.f[h[1]]],
  wind(f,h){const arm=h[1],arms=arm===2?[0,1]:[arm];for(const i of arms)tween(B.f[i],{x:arm===2?B.x+(i?30:-60):(i?300:262),y:arm===2?38:70+i*8},h[0]*.6);tween(B,{lean:10},h[0]*.6)},
  flash(f,h,type){const arms=h[1]===2?[0,1]:[h[1]];for(const i of arms){B.gl[i]=type+1;fxAdd(type===2?'gold':'star',{o:B.f[i],c:FLASH[type].c,d:type===2?.34:.2})}},
  hit(f,h,tg,team,sl){const p=team?{x:0,y:190}:{x:tg[0].x+14,y:tg[0].y-24},arms=h[1]===2?[0,1]:[h[1]];tween(B,{lean:-16},sl,'in');for(const i of arms)tween(B.f[i],team?{x:190+i*34,y:186}:p,sl,'in')},
  end(){B.gl=[0,0]},parried(f,h,tg){const p={x:tg[0].x+14,y:tg[0].y-24};if(h[1]<2)tween(B.f[h[1]],{x:p.x+60,y:p.y-34},.2)},
  rest(f){if(!f.falter)for(const i of[0,1])tween(B.f[i],{...REST[i]},.4);tween(B,{lean:0},.4)}},
 /* walks up and hits */
 melee:{slam:f=>f.d.slam||.24,from:(f,h)=>[(h[1]===1&&partner(f)||f).tip],
  wind(f,h,tg){const a=h[1]===1&&partner(f)||f,r=a.d.reach;pose(a,h[0]>=.9&&FP[a.id].hang?'hang':'wind',h[0]*.55);tween(a,{x:Math.min(a.hx,tg[0].x+r+44),y:lerp(a.hy,tg[0].y,.7)},h[0]*.7,'io');if(a!==f)tween(f,{x:Math.min(f.hx,tg[0].x+f.d.reach+70)},.25)},
  flash(f,h,type){const a=h[1]===1&&partner(f)||f;a.glint=type+1;fxAdd(type===2?'gold':'star',{s:1,o:a.tip,c:FLASH[type].c,d:.2})},
  hit(f,h,tg,team,sl){const a=h[1]===1&&partner(f)||f;pose(a,'strike',sl,'in');tween(a,{x:tg[0].x+a.d.reach,y:tg[0].y},sl,'in');SFX.whoosh()},
  end(f,h){const a=h[1]===1&&partner(f)||f;a.glint=0},parried(f,h){const a=h[1]===1&&partner(f)||f;tween(a,{x:a.x+26},.2);if(!a.falter)pose(a,'hit',.08)},
  rest(f){for(const a of[f,partner(f)])if(a&&a.alive&&(a===f||f.id==='treble'||f.id==='tenor')){rest(a);tween(a,{x:a.hx,y:a.hy},.4,'io')}}},
 /* stays back and sings */
 cast:{slam:f=>f.d.slam||.3,from:f=>[f.tip],
  wind(f,h){pose(f,'wind',h[0]*.6);tween(f,{x:f.hx-10},h[0]*.6)},
  flash(f,h,type){f.glint=type+1;fxAdd(type===2?'gold':'star',{s:1,o:f.tip,c:FLASH[type].c,d:.22})},
  hit(f,h,tg,team,sl){pose(f,'strike',.08);const c=h[3]===1?'#ff4a3a':'#ffe9a6';if(team)for(let i=0;i<3;i++)fxAdd('wave',{x:f.tip.x,y:f.tip.y+8,x1:70,c,d:sl+i*.09,r:20+i*8});else{const o={x:f.tip.x,y:f.tip.y};fxAdd('orb',{o,c,d:sl+.03});tween(o,{x:tg[0].x+6,y:tg[0].y-24},sl,'in')}},
  end(f){f.glint=0},parried(){},rest(f){rest(f);tween(f,{x:f.hx},.4,'io')}}};

/* a whole combo dodged */const slipped=c=>{if(up('coat'))c.spring=Math.max(c.spring||0,up('coat')>1?4:2)};
function parried(c,first){if(c.id==='vigil')lampRing(c);/* Ocellus draws his own */if(c.id!=='ocellus'||!RULE.arms){fxAdd('ring',{x:c.x+16,y:c.y-26,c:'#fff6ea',d:.3,r:40});fxAdd('star',{o:{x:c.x+16,y:c.y-26},c:'#fff6ea',d:.25})}burst(c.x+16,c.y-26,['#fff6ea',DEF[c.id].col,'#ffd15c'],c.id==='ocellus'?7:26,190);if(first)pop(c.x+10,c.y-56,G.streak>1?'Parry x'+G.streak:'Parry','#fff6ea',30);energy(c,5);if(c.id==='vesper')c.flow=Math.min(3,c.flow+1)}
async function strike(f,h,tg,m,weak){const[wind,,mult,t0]=h,type=t0===2&&!RULE.gold?1:t0||0,rig=RIG[f.d.rig],sl=rig.slam(f,h),team=m.team;
 rig.wind(f,h,tg);await wait(wind);
 if(!alive().length||f.hp<=0)return false;const ti=now+sl;rig.flash(f,h,type);sig={type,t:now,ti,tg,at:rig.from(f,h)};react.type=type;if(teaching())coach.hit(type,ti);SFX.warn(type,sl+GR);rig.hit(f,h,tg,team,sl);
 await wait(sl);await wait(GR);rig.end(f,h);sig=null;const pk=react.press,r=judge(ti,type);if(rig.hold)await rig.hold(f,h,r);if(G.drill)graded(r,type,pk?ti-pk.t:null,pk&&pk.k);const free=!!coach.drill&&coach.result(r),k=weak?.5:1;
 const dmg=(c,i,miss)=>hurt(c,mult*k*(m.splash&&i?.5:1),miss,f);
 if(r==='parry'){react.lock=0;SFX.block(type,G.streak+1);freeze=.09;quake(5);const v=(RULE.streak[Math.min(G.streak,2)]+3*up('peg')+(ref('parry',2)?1:0))*(rel('crack')?2:1)+(f.pin>0&&armed('harrow','greatbow')?7:0)+(up('hinge')&&f.cad<f.maxCad/2?up('hinge')>1?7:4:0);G.streak++;if(m.big)feat('stand');G.flame=Math.min(5,G.flame+1);G.log.parry++;for(const c of tg)recH(c.id,'p',1);feat('parry');feat('streak',G.streak);for(const a of alive())if(wears(a,'furnace'))a.heat=Math.min(5,(a.heat||0)+1);tg.forEach((c,i)=>parried(c,!i));rig.parried(f,h,tg);drain(f,v);onParry(f,tg);if(RULE.arms)onParry4(f,tg)}
 else if(r==='dodge'){react.lock=0;G.log.dodge++;for(const c of tg)recH(c.id,'g',1);feat('dodge');G.flame=Math.min(5,G.flame+.5);cupUp(.5);if(RULE.arms)slipped4(tg);SFX.dodge();pop(tg[0].x-8,tg[0].y-52,'Dodge','#cba9b4',24);if(up('cloak'))for(const c of tg)energy(c,4*up('cloak'));onDodge(f,tg,type);if(G.bet)betEvent('dodge');if(type===2&&!free)tg.forEach(c=>c.alive&&hurt(c,mult*k*RULE.gold,false,f));if(team)quake(4)}
 else{react.soft=!!G.hush&&!free;if(react.soft){G.hush=false;pop(tg[0].x-8,tg[0].y-74,'Hushed','#d2c2ff',20,1)}else if(ref('parry',6)&&!G.held&&!free&&G.streak){G.held=1;pop(tg[0].x-8,tg[0].y-74,'Streak kept','#fff0c8',20,1)}else G.streak=0;SFX.ouch(r==='miss'?'miss':tg.every(c=>c.shield>0)?'shield':'hit',team);freeze=.07;quake(team?9:6);if(r==='miss')pop(tg[0].x,tg[0].y-66,type===1?"Can't parry red":'Mistimed','#ff8a78',20,1.1);if(free)pop(tg[0].x,tg[0].y-50,'No damage, just practice','#9be88f',20,1.4);tg.forEach((c,i)=>{if(c.alive){if(!free)dmg(c,i,r==='miss');burst(c.x+6,c.y-24,['#ff6a5a','#fff6ea'],14,120)}});react.soft=false;if(RULE.arms&&!free)slipped4(tg,1)}
 if(rig.land)rig.land(f,h,tg,r,team);if(team)fxAdd('ring',{x:206,y:190,c:type===2?'#ffc93c':'#ff7a45',d:.5,r:190,flat:1});
 return r}

/* ---------- a foe's turn ---------- */
async function foeTurn(f){const short=f.falter,d=f.d;G.act++;f.bared=0;
 if(f.falter){f.falter=false;f.cad=f.maxCad;f.more=0;if(arm('winter'))f.chill=1;say(f.name+' finds its rhythm');if(d.up)d.up(f);else if(d.boss)for(const i of[0,1])tween(B.f[i],{...REST[i]},.4);else rest(f,.35);await wait(d.boss?.7:.45)}
 const m=f.drill||d.plan(f,short);G.move=m.n||'';f.cur=m;f.ci=0;
 G.stepped=G.posted=G.snap=false;react.team=!!m.team;
 if(m.act){await m.act(f);await endFoe(f);return}
 let hits=m.h,weak=false;
 if(f.song){f.song=0;const l=hits[hits.length-1];hits=[...hits,[.62,l[1],l[2],l[3]]]}
 if(short){if(hits.length>1)hits=hits.slice(0,-1);else weak=RULE.halfHit}
 const cs=alive(),lure=cs.find(c=>c.stance),main=m.team?cs[0]:lure||cs[Math.random()*cs.length|0],tg=m.team?cs:m.splash?[main,...beside(cs,main)]:[main];
 say(m.n+(m.team?' · hits everyone':' · '+DEF[tg[0].id].name+(m.splash&&tg.length>1?' and neighbours':'')),1.6);SFX.bell();const pr=(f.id==='treble'||f.id==='tenor')&&hits.some(h=>h[1]===1)&&partner(f);if(teaching())await coach.foe(hits);else if(!practice&&RUN&&!META.gold&&hits.some(h=>h[3]===2))await goldCard();Object.assign(react,{on:true,tg,src:pr?[f,pr]:[f],press:null,lock:0});ui();
 if(!m.team)look(clamp((tg[0].x+f.x)/2-14,130,220),128,f.d.rig==='cast'?1.06:1.22);await wait(.35);
 /* hard mode: her very first attack hurts, but nobody who was at full HP falls to it */if(RUN&&!practice&&RUN.hard&&(f.id==='perennial'||f.id==='duskwyrm')&&!f.turns)for(const c of tg)if(c.hp>=stat(c,'hp')-1)c.safe=n0(stat(c,'hp')*.1);
 let clean=true,whole=true,slid=true;f.cut=false;let landed='hit';
 for(const h of hits){if(!tg.some(c=>c.alive))break;landed=await strike(f,h,tg.filter(c=>c.alive),m,weak);if(landed!=='parry')clean=false;if(landed!=='dodge')slid=false;if(landed!=='parry'&&!(landed==='dodge'&&h[3]===1))whole=false;if(f.cut||f.hp<=0)break}
 if(G.bet&&whole&&hits.some(h=>h[3]!==1))betEvent('whole');
 if(m.mf&&(landed==='hit'||landed==='miss'))debuff(tg[0]);
 react.on=false;react.src=[];for(const c of tg)c.safe=0;ui();RIG[d.rig].rest(f);if(teaching())coach.combo(clean,hits);
 const c=tg.find(x=>x.alive);
 if(clean&&c&&f.hp>0){const s=spot(f);G.log.perfect++;feat('perfect');if(arm('ember'))stoke(.15);if(arm('moon')&&G.moon<3){G.moon++;for(const a of alive()){heal(a,stat(a,'hp')*.08);fxAdd('ring',{x:a.x,y:a.y-22,c:'#dfe2f8',d:.5,r:34})}}if(G.bet)betEvent('counter');await wait(.12);say(RULE.perfectSP?'Perfect! Counter, +1 skill point':'Counter!');if(RULE.perfectSP)point1();if(G.h.vigil&&G.h.vigil.alive){G.perf++;G.keen=1}if(dm('b3'))G.slab=1;if(up('metro'))for(const a of alive())energy(a,8*up('metro'));
  const own4=c.id==='ocellus',wide4=own4&&c.stance&&RULE.arms;if(wide4){/* a whole attack parried in the stance: his eyes open right there, instead of a counter */const t0=G.target;G.target=f;await eyesOpen(c);if(t0&&t0.alive)G.target=t0;c.spring=0}else{if(packed){snd('counter',{in:own4?CT4.snap:d.boss?.29:.55});c.cued=1}if(own4){/* one line through everything, and the hit comes late */play(c,'oce-counter',CT4.len,[],{n:c.eyes});await wait(CT4.snap)}else{if(!d.boss)await wait(.25);await dash(c,front(f,4),lane(f));pose(c,'strike',.06);await wait(.05);slash(s.sx+4,s.sy,40,-2.2,1,DEF[c.id].col)}mark(c,f);const cv=best(c)*RULE.counter[0]*(rel('rope')?2:1)*(ref('parry',4)?1.2:1)*(c.id==='ocellus'?OCE.counter:1);if(up('riposte')){for(const o of beside(foes(),f))hit1(c,o,cv*(up('riposte')>1?1:.5),{splash:1,counter:1})}deal(c,f,cv,{cad:RULE.counter[1]*(arm('siege')?2:1),counter:1});c.spring=0}if(up('teeth')&&f.hp>0)f.bared=1;if(up('ranks'))for(const a of alive()){a.shield=Math.max(a.shield,stat(a,'hp')*(up('ranks')>1?.08:.05));a.shT=Math.max(a.shT||0,2)}await wait(wide4?.1:own4?CT4.len-CT4.snap:.3);if(!own4)await back(c);if(ref('parry',8)&&f.hp>0)await strikeBack(alive().filter(a=>a!==c).sort((a,b)=>best(b)-best(a))[0],f,.5)}
 else if(slid&&c&&hits.length&&f.hp>0){slipped(c);if(ref('dodge',6)){point1();pop(c.x,c.y-70,'+1 skill point','#8fd8ff',20,1.1)}if(ref('dodge',8))await strikeBack(c,f,.5,'Counter')}
 for(const a of alive())pose(a,'idle',.3);await wait(.3);home();await endFoe(f)}
async function endFoe(f){const bs=G.h.bastion;f.chill=0;if(f.pin>0&&!--f.pin)f.more=0;if(f.slow>0)f.slow--;if(f.dull>0)f.dull--;if(f.torn>0)f.torn--;if(f.wet>0)f.wet--;if(f.ground>0&&f.hp>0){f.ground--;const s=spot(f);fxAdd('crack',{x:240,y:192,d:.8});pop(s.cx,f.d.boss?150:f.y-10,'Cracked ground','#f2ad4a',20,1);drain(f,12*(1+stat(bs,'dis')/100))}
 f.turns++;if(!f.d.boss&&!G.trial&&f.turns>=RAGE&&f.hp>0){f.rage++;const s=spot(f);pop(s.cx,s.ty,'Enraged','#ff6a5a',24,1.2)}
 await wait(.25);f.dist=10000+f.late;f.late=0;if(f.d.boss)B.glow=f.charge?1:.4}
const RAGE=8;
async function phase(){const b=G.foes.find(f=>f.d.boss);if(!b)return;const p=b.hp/b.max>.6?1:b.hp/b.max>.25?2:3;if(b.hp<=0||p<=b.phase)return;const P1=(b.d.ph||PH)[p].cad;b.cad=b.falter?0:b.cad/b.maxCad*P1;b.phase=p;b.maxCad=P1;b.mv=0;SFX.boom();look(300,110,1.4);say('Phase '+p+b.d.words[p],2);const go=b.d.next&&b.d.next(b);burst(B.x,110,['#ff7a45','#ffe9a6'],60,180);quake(10);if(b.d.scene)await go;await wait(b.d.scene?.4:1.5);await home()}

/* ---------- turn loop ---------- */
const BASIC={vesper:c=>stat(c,'atk'),bastion:S.bas,hex:c=>stat(c,'atk')*.8,tallow:S.snuff,fathom:c=>stat(c,'atk')*.9,ode:c=>stat(c,'atk')*.9,vigil:c=>stat(c,'atk')*.7*(dusk('g1')?1+.1*Math.max(0,G.sp):1),maul:c=>stat(c,'atk'),ocellus:c=>stat(c,'atk')*(c.stance?oceRel(c):1),sagitta:c=>stat(c,'atk')*.9,harrow:c=>stat(c,'atk'),velella:c=>stat(c,'atk')*.9};
const ask=()=>new Promise(r=>{pick=r;ui()});let askFn=ask;
const units=()=>[...alive(),...foes()];
const next=()=>{const us=units();let u=us[0];for(const v of us){const a=v.dist/spdOf(v),b=u.dist/spdOf(u);if(a<b-1e-9||(Math.abs(a-b)<1e-9&&(v.first||0)>(u.first||0)))u=v}return u};
/* what a move will do to the turn order, worked out ahead: Cadence it drains, and whoever it pulls forward. tests/order.py compares this with the real thing */
let hint=null;
function drains(u,k){const f=tgt(),l=new Map,el=(id,o)=>{const m=RULE.el?versus(DEF[id].el,o.d.el):0;return m>0?RULE.el[1]:1},add=(o,v,id=u.id)=>{if(o&&o.alive&&o.hp>0)l.set(o,(l.get(o)||0)+v*el(id,o)*pinned(o)*(G.h[id]?moreCad(G.h[id]):1))},all=(v,part=.5)=>{for(const o of foes())add(o,o===f?v:v*part)},dis=1+stat(u,'dis')/100,more=wears(u,'undertow')?4:0,half=wears(u,'pride')?1.5:1,dbl=G.heavy&&(k==='skill'||k==='basic'&&u.ch)?2:1;let spent=k==='skill',crow2=0;
 if(k==='basic'){if(u.id==='maul'){const r=REND[u.ch],m=rendCad(u.ch)*dbl;r.c.forEach((v,i)=>r.w&&i===r.c.length-1?all(v*m):add(f,v*m));spent=u.paid+u.gave>0}
   else{const v={vesper:10,bastion:15*dis,hex:8,tallow:10,fathom:10,ode:10,vigil:8,ocellus:u.stance?OCE.relCad:10,sagitta:SAG.cad,harrow:HAR.cad+(dusk('r1')&&f.pin>0?8:0),velella:10}[u.id];if(u.stance||u.id==='bastion'&&G.slab||u.id==='ode'&&dusk('o1')&&G.notes>=songMax())all(v);else add(f,v+more);if(u.id==='hex'&&dusk('h1')&&other(f))add(other(f),4);if(u.id==='tallow'&&dusk('t3')&&G.flame>=5)all(0);if(u.id==='fathom'&&dusk('f1')&&f.wet>0)crow2=.5;if(wears(u,'wyrm')){const o=wyrmAim(f);add(o,3)}if(u.id==='bastion'&&!G.slab)for(const o of beside(foes(),f))add(o,v*(.5+.15*up('shot')))}
   if(up('step')&&(G.basics+1)%(up('step')>1?2:3)===0)add(f,5+more)}
 else if(k==='skill'){if(quickEyes(u))all(OCE.relCad);if(u.id==='vesper'||u.id==='fathom')add(f,(15+more)*dbl);if(u.id==='sagitta')u.dusk>0?all(arrows(u)*SAG.each,SAG.side):add(f,arrows(u)*SAG.each);if(u.id==='harrow')add(f,HAR.skCad);if(u.id==='tallow'&&dusk('t3')&&G.flame>=5)all(0)}
 else{const v={vesper:25,bastion:45*dis,tallow:20,fathom:20,ode:20,maul:20,ocellus:OCE.ultCad}[u.id];if(u.id==='sagitta')all(SAG.rainCad+PAUSE(),1);if(u.id==='velella')all(VEL.ultCad+(dusk('j3')?15:0)+PAUSE(),1);if(u.id==='harrow')for(const o of foes())add(o,rowCad(o));if(v){u.id==='vesper'?add(f,v+PAUSE()):all((v+PAUSE())*half);if(u.id!=='vesper')add(f,more)}if(u.id==='maul'){const n=foes().length;foes().forEach((o,i)=>add(o,(Math.floor(PRIDE.n/n)+(i<PRIDE.n%n?1:0))*half))}}
 const c=G.h.fathom;if((spent||crow2)&&c&&c.alive&&!(k==='ult')){const v=(CROW.cad+(armed('fathom','undertow')?4:0))*(crow2||(duo('hf')&&u.id==='hex'||duo('fm')&&u.id==='maul'&&u.paid+u.gave>2?2:1));add(f,v,'fathom');if(dusk('f3')&&other(f))add(other(f),v*.5,'fathom')}return l}
const breaks=(u,k)=>[...drains(u,k)].filter(([f,v])=>!f.falter&&v>=f.cad).map(([f])=>f);
/* the next n turns, as {u, ult}. act {k, t, c}: as if this move had just been made. Ultimates already queued show where they will go off */
/* who a move is sure to defeat, counting no lucky crits. The real rules are asked, on borrowed numbers that are put back */
function foretell(u,k){const f=tgt();if(!f||!f.alive||G.trial&&trialGoal())return[];const old=G.foes.map(o=>[o.hp,o.mark]),by=G.by,ul=G.ul,sp=G.sp,brim=G.brim,atk=stat(u,'atk'),L=()=>foes().filter(o=>o.hp>0);
 const hit=(c,o,v,x={})=>{if(!o||o.hp<=0)return;const[cr,cd]=critOf(c,x);o.hp=Math.max(0,o.hp-dmgOf(c,o,v,x,cr>=100,cd));if(seamed(o,x)&&!(x.crow&&duo('vf'))&&!--o.mark&&dm('v2'))hit(G.h.vesper,o,stat(G.h.vesper,'atk')*1.2,{sets:1,extra:1})},all=(v,x={})=>{for(const o of[f,...L().filter(o=>o!==f)])hit(u,o,v,o===f?x:{...x,splash:1})};
 try{G.by=k==='skill'||k==='basic'&&(u.ch||u.stance)?u:null;G.ul=k==='ult'?u:null;if(k==='skill'&&!G.free)G.sp--;if(k==='basic'&&!u.ch&&G.sp<spMax())G.sp+=G.sp<1&&up('pocket')?2:1;G.brim=brims(k==='skill'?1:k==='basic'?u.paid:0);u.four=fourth(u,k,1);const eyes=v=>{for(const o of[f,...L().filter(o=>o!==f)])hit(u,o,o===f?v:v*OCE.side,o===f?{}:{splash:1})},wild=()=>{if(u.id==='tallow'&&dusk('t3')&&G.flame>=5)for(const o of L())hit(u,o,stat(u,'hp')*.12,{splash:1})};
  if(k==='basic'){if(u.id==='maul')REND[u.ch].m.forEach((m,i,a)=>{for(const o of REND[u.ch].w&&i===a.length-1?[f,...L().filter(o=>o!==f)]:[f])hit(u,o,atk*m*(o===f?1:.5),o===f?{}:{splash:1})});else{if(isFour(u.id)){const v=BASIC[u.id](u);if(u.stance)eyes(v);else if(u.id==='sagitta'||u.id==='ocellus')for(const i of[0,1])hit(u,f,v/2,{cad:u.id==='sagitta'?SAG.cad/2:5});else hit(u,f,v)}else if(u.id==='bastion'&&G.slab||u.id==='ode'&&dusk('o1')&&G.notes>=songMax())all(BASIC[u.id](u));else if(u.id==='vesper'&&dusk('v1'))for(const i of[0,1])hit(u,f,atk*.6);else hit(u,f,BASIC[u.id](u));if(u.id==='hex'&&dusk('h1'))hit(u,beside(foes(),f).concat(foes()).find(o=>o!==f&&o.hp>0),atk*.4,{splash:1});if(u.id==='tallow'){if(dusk('t1')&&f.falter)hit(u,f,S.snuff(u));const w=worst();if(stat(w,'hp')-w.hp>=1)wild()}if(u.id==='bastion'&&!G.slab)for(const o of beside(foes(),f))hit(u,o,S.bas(u)*(.5+.15*up('shot')),{splash:1});if(wears(u,'wyrm')){const o=wyrmAim(f);if(o)hit(u,o,BASIC[u.id](u)*.4,{splash:1})}}}
  else if(k==='skill'){if(quickEyes(u))eyes(atk*oceNow(u));if(u.id==='vesper')hit(u,f,atk*1.6,{sets:1});if(u.id==='fathom')hit(u,f,atk*1.4);if(u.id==='harrow')hit(u,f,atk*HAR.hit);if(u.id==='sagitta')for(let i=0;i<arrows(u);i++)for(const o of u.dusk>0?[f,...L().filter(o=>o!==f)]:[f])hit(u,o,atk*SAG.shot*(o===f?1:SAG.side),{cad:SAG.each*(o===f?1:SAG.side),splash:o!==f});wild()}
  else if(u.id==='vesper'){const v=ULTS.vesper(u);hit(u,f,v,{over:1});if(ref('ult',8)&&!G.echoed)hit(u,f,v*.5,{over:1})}else if(u.id==='maul'){for(let i=0;i<PRIDE.n;i++){const l=L();hit(u,l[i%l.length],atk*PRIDE.blow)}all(atk*PRIDE.last);if(ref('ult',8)&&!G.echoed)all(atk*PRIDE.last*.5)}
  else if(u.id==='ocellus'){for(const v of volleys(u))all(v);if(ref('ult',8)&&!G.echoed)all(ULTS.ocellus(u)*.5)}
  else if(ULTS[u.id]){const v=ULTS[u.id](u);all(v,{cad:u.id==='sagitta'?SAG.rainCad:0});wild();if(ref('ult',8)&&!G.echoed)all(v*.5)}
  /* whoever this breaks gets Sagitta's shot as well */const sg=G.h.sagitta;if(sg&&sg.alive&&RULE.arms){G.by=G.ul=null;for(const o of breaks(u,k))if(o.hp>0){o.falter=true;try{hit(sg,o,stat(sg,'atk')*SAG.free,{cad:SAG.freeCad})}finally{o.falter=false}}}
  return G.foes.filter(o=>o.alive&&!o.d.boss&&o.hp<=0)}
 finally{G.foes.forEach((o,i)=>{[o.hp,o.mark]=old[i]});u.four=0;G.by=by;G.ul=ul;G.sp=sp;G.brim=brim}}
function forecast(n,act){const gone=[];const us=units().map(u=>({u,d:u.dist,s:spdOf(u),f:u.first||0})),A=G.active,at=u=>us.find(x=>x.u===u),o=[];if(A&&at(A))at(A).d=10000+(A.late||0);
 const pullIn=(c,p,now1)=>{const x=at(c);if(x&&c!==A&&!c.pulled){x.d=Math.max(0,x.d-10000*p);if(now1)x.f=now+1}},
  does=(c,k,t)=>{for(const f of foretell(c,k))if(!gone.includes(f)){gone.push(f);if(at(f))us.splice(us.indexOf(at(f)),1)}
   for(const f of drains(c,k).keys())if(f.posed&&at(f))at(f).d=Math.max(0,at(f).d-1e4*STING);for(const f of breaks(c,k)){const x=at(f);if(x&&f!==A)x.d+=slip(f)}
   if(RULE.arms){const s=at(G.h.sagitta||0),x=at(tgt());if(s&&breaks(c,k).some(f=>!gone.includes(f)))s.d=c===A&&s.u===c&&k!=='ult'||s.u===A?s.d-SAG.rush:Math.max(0,s.d-SAG.rush);if(k==='skill'&&c.id==='sagitta'&&x&&x.u.falter&&(x.u.nail||0)<2)x.d+=SAG.nail}
   if(k==='skill'&&t){if(c.id==='hex'){pullIn(t,1,true);const b=t.buffs;buff(t,{n:'Quicken',t:2,spd:S.qs()});at(t).s=spdOf(t);t.buffs=b;if(armed('hex','hour'))at(c).d+=2000}if(c.id==='vigil'&&duo('hg'))pullIn(t,.25)}
   if(k==='ult'){if(c.id==='hex'){for(const a of alive())if(a!==c)pullIn(a,.5);if(dusk('h3'))for(const x of us)if(x.u.foe)x.d+=1500}if(c.id==='maul'&&dusk('m3')&&breaks(c,k).length){const x=at(c);if(c===A)x.d-=1e4;else{x.d=0;x.f=now+1}}if(up('after')){const x=at(c),v=up('after')>1?5000:3000;x.d=c===A?x.d-v:Math.max(0,x.d-v)}}};
 if(act&&act.k==='ult')o.push({u:act.c,ult:true});if(A)o.push({u:A});if(act)does(act.k==='ult'?act.c:A,act.k,act.t);
 for(const c of ultQ)if(c.alive&&c.e>=DEF[c.id].maxE){o.push({u:c,ult:true});does(c,'ult')}
 while(o.length<n&&us.length){us.sort((a,b)=>a.d/a.s-b.d/b.s||b.f-a.f);const x=us[0],t=x.d/x.s;for(const y of us)y.d-=t*y.s;x.d=10000;x.f=0;o.push({u:x.u})}o.gone=gone;return o}
/* the Fencer's umbrella: open or shut for a whole move, so what a move will do can be told ahead */const veils=()=>{for(const f of G.foes)if(f.d.veil)f.veil=f.cad>f.maxCad/2?1:0};
const over=()=>!G.foes.some(f=>f.hp>0)||!alive().length;
async function runUlt(c){if(!c.alive||c.e<DEF[c.id].maxE||over())return;veils();told(c,'ult');c.e=0;energy(c,5);G.busy=true;G.act++;say(AB[c.id].ult.n,1.4);ui();if(G.bet)betEvent('ult');G.ul=c;const u8=ref('ult',8)&&!G.echoed&&ULTS[c.id]?ULTS[c.id](c):0;c.four=fourth(c,'ult');await DO[c.id].ult(c);c.four=0;if(u8&&!over())await encore2(c,u8);G.ul=null;if(c.hot)c.heat=c.hot=0;if(c.glow>1)c.glow=0;if(ref('ult',6))for(const a of alive())if(a!==c)energy(a,8);c.spring=0;if(up('refund')&&!over())point1(up('refund'));if(up('after'))G.active===c?c.late-=up('after')>1?5000:3000:c.dist=Math.max(0,c.dist-(up('after')>1?5000:3000));await fairGame();G.busy=false;await phase()}
async function drainUlts(){while(ultQ.length&&!over())await runUlt(ultQ.shift())}
/* a boss comes or goes: no buttons, no music */const still=v=>{G.still=v;document.body.classList.toggle('still',!!v)};
async function fight(enc=BELL,prep){reset(enc);if(prep)prep();if(!G.log.turns&&arm('veil'))for(const c of alive()){c.shield=Math.max(c.shield,stat(c,'hp')*.08);c.shT=3}const id=fightId;G.on=true;$('over').hidden=true;$('ou').hidden=$('rec').hidden=true;document.body.classList.remove('title');if(grand&&!enc.short&&RULE.arms&&G.boss.d.enter){say('');ui();still(1);await G.boss.d.enter(G.boss,enc.intro||'');if(id!==fightId)return;still(0);ui()}else{SFX.bell();say(enc.intro||'',1.8);ui();await wait(1.4)}
 while(!over()){await drainUlts();if(over())break;const u=next(),t=u.dist/spdOf(u);for(const v of units())v.dist=Math.max(0,v.dist-t*spdOf(v));G.active=u;u.first=0;veils();midSave(u);feat('points',G.sp);G.log.turns++;
  if(u.foe){G.busy=true;ui();await foeTurn(u);await fairGame();G.busy=false}
  else{u.dug=0;if(up('ember'))energy(u,up('ember')>1?7:4);turn4(u);if(u.id==='hex'){for(const c of alive())c.pulled=false}u.ref=false;u.late=0;if(G.letter&&!wears(u,'epistle')){G.letter=false;u.lit=true;pop(u.x,u.y-62,'A letter: +15%','#ff95b4',20,1.1)}
   for(;;){tgt();hint=null;if(teaching())await coach.turn(u);if(G.trial)await trialTurn(u);const a=await askFn(u);pick=null;if(teaching())coach.did(a.k);if(a.k==='ult'){await runUlt(G.h[a.c]);if(over())break;continue}
    if(a.k==='undo'){uncharge(u);continue}if(a.k==='skill'&&!canSpend())continue;if(a.k==='skill'&&u.id==='maul'){G.busy=true;await chargeUp(u);G.busy=false;continue}
    /* n: charges in this attack. used: points that went into it */
    const n=a.k==='basic'?u.ch:0,used=a.k==='skill'?1:u.paid+u.gave,down0=foes().length;if(a.k==='skill'){G.sp--;if(G.free>0){G.free--;G.sp++}}else if(!n){if(G.sp<1&&up('pocket')){point1();if(up('pocket')>1)energy(u,8)}point1();if(u.plus){u.plus=0;point1()}}const pts=a.k==='skill'?1:u.paid,fifth=ref('skill',6)&&used?Math.floor((G.used+pts)/5)-Math.floor(G.used/5):0;G.brim=brims(used?pts:0);if(used)spent(pts);if(a.k==='skill'&&up('again')&&++G.skills%3===0){for(const a of alive())energy(a,up('again')>1?14:9);pop(u.x,u.y-72,'Third skill','#9be88f',20,1.1)}
    G.busy=true;G.act++;ui();u.dist=10000;const aim0=tgt();told(u,a.k);G.by=a.k==='skill'||n||u.stance?u:null;u.four=fourth(u,a.k);await DO[u.id][a.k](u,a.t);u.four=0;G.by=null;G.brim=0;if(G.keen>1)G.keen=0;if(G.heavy>1)G.heavy=0;if(fifth&&!over()){point1(fifth);pop(u.x,u.y-72,'Fifth point back','#9be88f',20,1.1)}if(n){u.ch=u.paid=u.gave=0;if(armed('maul','sunfang')&&foes().length<down0||n===3&&duo('gm')&&!over()){point1((armed('maul','sunfang')&&foes().length<down0?1:0)+(n===3&&duo('gm')?1:0));pop(u.x,u.y-62,'Skill point back','#ffd98a',20,1.1)}}
    if(a.k==='basic'&&wears(u,'wyrm')&&!over()){const o=wyrmAim(aim0);if(o){const s=spot(o);slash(s.sx+4,s.sy,30,2,-1.2,'#c3cbe0');mark(u,o);hit1(u,o,BASIC[u.id](u)*.4,{cad:3,splash:1});await wait(.14)}}
    if(a.k==='basic'&&wears(u,'thunder')&&aim0.hp>0)aim0.dull=2;if(a.k==='skill'&&wears(u,'epistle'))G.letter=true;
    if(a.k==='basic'&&up('step')&&++G.basics%(up('step')>1?2:3)===0&&aim0.alive&&aim0.hp>0){await wait(.12);SFX.whoosh();mark(u,aim0);hit1(u,aim0,BASIC[u.id](u)*.6,{cad:5,extra:1});await wait(.2)}u.spring=0;if(n&&foes().length<=down0-2)deed('maul');if(foes().length<=down0-2)feat('pair');
    if(used&&G.h.fathom&&!over()){await sendCrow(aim0);if(duo('hf')&&u.id==='hex'||duo('fm')&&u.id==='maul'&&used>2){await wait(.12);await sendCrow(aim0)}await wait(.12)}await fairGame();u.dist+=u.late;u.late=0;G.busy=false;break}
   u.lit=false;if(u.dusk>0)u.dusk--;if(u.glow>1)u.glow=0;if(u.hot)u.heat=u.hot=0;if(RULE.arms&&u.alive&&wears(u,'evensong'))G.hush=true;
   u.buffs=u.buffs.filter(b=>--b.t>0);if(u.shT>0&&--u.shT===0)u.shield=0;if(u.emT>0&&--u.emT===0)u.ember=0}
  G.active=null;ui();if(over())break;await phase();await wait(.1)}
 G.on=false;react.on=false;ui();const win=!G.foes.some(f=>f.hp>0);
 if(win){say('');/* every boss dies to a sound of its own, the fanfare waits */if(G.boss.d.fin){still(1);await G.boss.d.fin(G.boss);if(id!==fightId)return;still(0)}snd('victory',{g:G.boss.d.boss?-2:-5})||(SFX.heavy(),SFX.bell());for(const c of alive())pose(c,'cast',.4)}await wait(1);
 if(id!==fightId)return;if(onEnd)return onEnd(win);
 $('ot').textContent=win?'The hour moves on':'The evening goes on';$('op').textContent=`${G.log.turns} turns, ${G.log.parry} parries, ${G.log.dodge} dodges, ${n0(G.log.hurt)} damage taken.`;$('oq').textContent=win?'Swap weapons in Characters and try another build.':'Dodging is safer than parrying. Save ultimates for when it Falters, and break it while Final Peal charges.';$('go').textContent='Fight again';$('over').hidden=false}
