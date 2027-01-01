"""The crow, the song, every upgrade, pair, relic, event and wager, checked one by one with real moves."""
from playwright.sync_api import sync_playwright
from harness import setup
JS = r"""async()=>{const out=[],ok=(n,c,x='')=>out.push([n,!!c,typeof x==='string'?x:JSON.stringify(x)]);const MR=Math.random;let roll=.99;Math.random=()=>roll;{/* these tests are not about Crossroads or Duskmarks: rules_g.py is */const c0=climb;climb=()=>{RUN.omen=null;const r=c0();return RUN&&RUN.phase==='cross'?takeRoad(0):r}}render=()=>{};showCamp=()=>{};showTale=()=>{};endScreen=()=>{RUN=null};const mem={};store.get=k=>mem[k]??null;store.set=(k,v)=>{mem[k]=v===null?null:JSON.parse(JSON.stringify(v))};
 const tick1=async()=>{step(1/60);for(let i=0;i<12;i++)await 0};
 const pump=async p=>{let d=false,v;p.then(x=>{d=true;v=x});let n=0;while(!d&&n++<4000)await tick1();if(!d)throw Error('stuck');return v};
 const run=async s=>{for(let i=0;i<s*60;i++)await tick1()};
 /* a fight inside a run, with whatever upgrades and relic, but nobody moving by themselves */
 const start=(foes,team,o={})=>{META={...freshMeta(),runs:1,known:{}};newRun(team.slice(0,2).map(i=>[i,0]),false,o.relic||null);RUN.teach=null;for(const i of team.slice(2)){gain(i);enlist(i)}for(const i of ALL)gear[i]=0;Object.assign(gear,o.gear||{});RUN.ups=o.ups||{};practice=false;diff={hp:1,atk:1};reset({foes});G.on=true;G.free=up('gift');for(const f of G.foes)f.hp=f.max=o.hp||9000;for(const c of alive())c.hp=stat(c,'hp');tgt()};
 const F=k=>G.foes[k],H=i=>G.h[i],lost=k=>F(k).max-F(k).hp;
 const hit=async(type,k,s,m={},f=F(0))=>{const h=[.6,0,.5,type],tg=m.team||m.splash?alive():[m.on?H(m.on):alive()[0]];react.team=!!m.team;Object.assign(react,{on:true,tg,src:[f],press:null,lock:0});let r=null;strike(f,h,tg,m,m.weak).then(x=>r=x);const t0=now,at=.6+RIG[f.d.rig].slam(f)-s;let d=false,n=0;while(r===null&&n++<2000){if(k&&!d&&now-t0>=at-1e-6){press(k);d=true}step(1/120);for(let i=0;i<10;i++)await 0}react.on=false;return r};
 const parry=(o={},f)=>hit(0,'parry',.05,o,f),dodge=(o={})=>hit(0,'dodge',.1,o);
 /* one whole turn of the real loop: this hero is up, does this, and the fight stops there */
 const turn=async(id,k,t)=>{const ask0=askFn;let asked=0,fin=false;const live=G;for(const u of units())u.dist=9999;H(id).dist=0;askFn=u=>asked++?new Promise(()=>{}):Promise.resolve({k,t:t&&H(t)});
  const u=H(id);G.active=u;u.late=0;const rs=G.foes.map(f=>f.spd);
  const g2=G.foes.slice();fightId++;const p=(async()=>{const a=await askFn(u);/* same steps as the loop */await act1(u,a)})();await pump(p);askFn=ask0;G.active=null};

 /* ---------- the crow ---------- */
 start(['clapper','ringer','cantor'],['fathom','vesper','hex']);G.target=F(1);
 let a=await pump(sendCrow(F(1)));ok('the crow hits the target and leaves it Waterlogged',a===F(1)&&lost(1)>0&&F(1).wet===2&&lost(0)===0,[lost(0),lost(1),F(1).wet]);
 {const want=n0(stat(H('fathom'),'atk')*.5*100/(100+F(1).def)*(versus('tide','tide')?1:1));ok('for 50% ATK',Math.abs(lost(1)-want)<=1,[lost(1),want])}
 F(1).hp=0;kill(F(1));F(0).hp=400;F(2).hp=900;F(2).wet=2;ok('target gone: a Waterlogged enemy first',await pump(sendCrow(F(1)))===F(2));
 F(2).wet=0;ok('then the weakest',await pump(sendCrow(F(1)))===F(0));F(0).hp=0;kill(F(0));F(2).hp=0;kill(F(2));await run(1);ok('nobody left: it stays put',await pump(sendCrow(F(1)))===false&&!BIRD.on);
 start(['clapper'],['fathom','vesper']);H('fathom').alive=false;ok('no crow without Fathom',await pump(sendCrow(F(0)))===false);
 start(['ringer','clapper'],['fathom','vesper','bastion']);G.target=F(0);const w0=G.sp=3;await turn('vesper','skill');ok('any skill point sends it, after the skill',G.sp===2&&F(0).wet===2&&F(0).mark<3,[G.sp,F(0).wet,F(0).mark]);
 F(0).wet=0;await turn('bastion','skill');ok('also a skill with no target of its own',F(0).wet===2);F(0).wet=0;await turn('vesper','basic');await run(1);ok('a basic does not',F(0).wet===0);
 F(0).wet=0;await turn('fathom','basic');ok('Fathom\'s basic earns a point',G.sp===3,G.sp);await turn('fathom','skill');ok('Haul In waterlogs and calls the crow',F(0).wet===2);
 start(['ringer','clapper'],['fathom','vesper']);await pump(DO.fathom.ult(H('fathom')));ok('the ultimate waterlogs everyone',G.foes.every(f=>f.wet===2)&&hunting());let l0=lost(0);await parry();await run(1);ok('and sends the crow on every parry',lost(0)>l0);
 {const v=()=>{const h=F(0).hp;deal(H('vesper'),F(0),400);return h-F(0).hp};F(0).mark=0;F(0).wet=2;const x=v();F(0).wet=0;const y=v();ok('Waterlogged enemies take 20% more from everyone',Math.abs(x/y-1.2)<.01,[x,y]);H('fathom').buffs=[];F(0).wet=2;ok('only while the ultimate lasts',v()===y)}
 start(['ringer'],['fathom','vesper']);F(0).wet=2;await pump(endFoe(F(0)));ok('Waterlogged lasts 2 of its turns',F(0).wet===1);await pump(endFoe(F(0)));ok('then dries',F(0).wet===0);
 start(['ringer'],['fathom','vesper'],{hp:300});F(0).hp=20;buff(H('fathom'),{n:'Hunt',t:2});let r=null;const mv=FOE.ringer.plan;FOE.ringer.plan=()=>({n:'x',h:[[.5,0,.3],[.5,0,.3],[.5,0,.3]]});const j0=judge;judge=()=>'parry';await pump(foeTurn(F(0)));judge=j0;FOE.ringer.plan=mv;ok('a crow kill in the middle of a combo ends the combo',!F(0).alive&&G.log.parry===1,G.log.parry);

 /* ---------- the song ---------- */
 start(['ringer'],['ode','vesper']);ok('starts with 3 notes',G.notes===3);await parry();ok('a parry adds 2',G.notes===5,G.notes);await dodge();ok('a dodge adds 1',G.notes===6);await hit(0,null,0);ok('a hit costs 3',G.notes===3);
 start(['ringer'],['ode','vesper'],{gear:{ode:1}});G.notes=6;let fb=lost(0);await parry();ok('Seraph:  a parry adds 3',G.notes===9&&lost(0)===fb);await parry();ok('and the one that fills the song does not blast yet',G.notes===10&&lost(0)===fb);await parry();ok('a parry on a full song blasts the attacker',lost(0)-fb===n0(stat(H('ode'),'atk')*BLAST*100/130*1.3*(versus('echo','tide')<0?.8:1)*(100+30)/(100+F(0).def)),[lost(0)-fb,F(0).def]);await hit(0,null,0);ok('a hit costs 3',G.notes===7,G.notes);start(['ringer'],['ode','vesper']);G.notes=10;fb=lost(0);await parry();ok('not with Evensong',lost(0)===fb);
 {const v=()=>{const h=F(0).hp;deal(H('vesper'),F(0),500);return h-F(0).hp};start(['ringer'],['ode','vesper']);G.notes=0;const x=v();G.notes=10;const y=v();ok('10 notes are 30% more damage',Math.abs(y/x-1.3)<.01,y/x);buff(H('ode'),{n:'Twicetold',t:2});ok('double during Twicetold',Math.abs(v()/x-1.6)<.01);H('ode').alive=false;ok('silent when Ode is down',v()===x)}
 start(['ringer'],['ode','vesper']);G.notes=4;await turn('ode','basic');ok('Grace Note adds one',G.notes===5);await turn('ode','skill');ok('Twicetold adds three',G.notes===8&&H('ode').buffs.some(b=>b.n==='Twicetold'));await pump(DO.ode.ult(H('ode')));ok('Showstopper fills the song',G.notes===10);await hit(0,null,0);ok('which then cannot drop',G.notes===10);

 /* ---------- upgrades ---------- */
 const T=['vesper','bastion','hex'],one=u=>({ups:{[u]:1}}),two=u=>({ups:{[u]:2}});
 start(['ringer','clapper'],T,one('third'));for(let i=0;i<2;i++)await parry();ok('Third Strike: not before the third',lost(1)===0);await parry();ok('Third Strike: hits everyone on the third',lost(0)>0&&lost(1)>0);
 start(['ringer'],T,one('sidestep'));G.sp=1;await hit(1,'dodge',.1);await hit(1,'dodge',.1);ok('Side Step: once per enemy turn',G.sp===2,G.sp);
 start(['ringer'],T,one('slip'));let c=F(0).cad;await dodge();ok('Slipstream drains 5',c-F(0).cad===5);
 {const v=()=>{const h=F(0).hp;deal(H('vesper'),F(0),500);return h-F(0).hp};start(['ringer'],T,one('spring'));H('vesper').flow=0;const x=v();for(let i=0;i<4;i++)await parry();H('vesper').flow=0;ok('Wound Spring stops at 45%',Math.abs(v()/x-1.45)<.01);await turn('vesper','basic');ok('and is spent by the attack',H('vesper').spring===0)}
 {const j=judge;judge=()=>'parry';const P=FOE.ringer.plan;FOE.ringer.plan=()=>({n:'x',h:[[.5,0,.3]]});start(['clapper','ringer'],T);await pump(foeTurn(F(1)));const x=[lost(0),lost(1)];start(['clapper','ringer'],T,one('riposte'));await pump(foeTurn(F(1)));ok('Long Riposte reaches the neighbour',x[0]===0&&x[1]>0&&lost(0)>0&&lost(1)===x[1],[x,lost(0)]);
  start(['clapper','ringer'],T,{relic:'rope'});await pump(foeTurn(F(1)));ok('Frayed Rope doubles counters',Math.abs(lost(1)/x[1]-2)<.02);judge=j;FOE.ringer.plan=P}
 start(['ringer'],T,one('opening'));H('hex').e=0;falter(F(0));ok('Open Door gives energy',Math.abs(H('hex').e-14*1.1)<.1,H('hex').e);
 start(['clapper','ringer','clapper'],T,one('toll'));c=F(0).cad;F(1).hp=0;kill(F(1));ok('Dominoes drains both sides',c-F(0).cad===18&&c-F(2).cad===18);
 start(['ringer'],T,one('after'));H('hex').e=120;H('hex').dist=8000;await pump(runUlt(H('hex')));ok('Afterword',H('hex').dist===5000,H('hex').dist);
 start(['ringer'],T,one('gift'));G.sp=3;await turn('vesper','skill');ok('On the House: first skill refunded',G.sp===3);await turn('vesper','skill');ok('the second is not',G.sp===2);
 start(['ringer'],T,one('step'));const bs=[];for(let i=0;i<3;i++){const h=F(0).hp;H('bastion').flow=0;await turn('bastion','basic');bs.push(h-F(0).hp)}ok('Double Step on the third basic',bs[0]===bs[1]&&bs[2]>bs[0]*1.5,bs);
 start(['ringer'],T,one('hoard'));G.sp=5;H('hex').e=0;point1();ok('Full House',G.sp===5&&H('hex').e>6);
 start(['ringer'],T,one('last'));H('vesper').hp=5;await hit(0,null,0);ok('Last Light holds at 1 HP',H('vesper').alive&&H('vesper').hp>=1&&H('vesper').hp<2,H('vesper').hp);await hit(0,null,0);ok('once per battle',!H('vesper').alive);
 start(['ringer'],T,two('last'));H('vesper').hp=5;await hit(0,null,0);ok('Last Light II holds at 25%',Math.abs(H('vesper').hp-250)<2,H('vesper').hp);
 start(['bell'],T);G.on=true;await pump(DO.vesper.ult(H('vesper')));c=F(0).maxCad-F(0).cad;start(['bell'],T,one('pause'));await pump(DO.vesper.ult(H('vesper')));ok('Grand Pause',F(0).maxCad-F(0).cad-c===16,F(0).maxCad-F(0).cad-c);
 start(['ringer'],T,one('refund'));G.sp=1;H('hex').e=120;await pump(runUlt(H('hex')));ok('Curtain Call',G.sp===2);
 start(['ringer'],T,one('ribbon'));H('vesper').hp=500;for(let i=0;i<3;i++)await parry();ok('Red Ribbon from the third parry',H('vesper').hp===520,H('vesper').hp);
 start(['ringer'],T);F(0).dist=0;falter(F(0));c=F(0).dist;start(['ringer'],T,one('silence'));F(0).dist=0;falter(F(0));ok('Long Silence',Math.abs(F(0).dist/c-1.25)<.01);
 {const v=(f,o={},x={})=>{start(['ringer'],T,x);F(0).hp=F(0).max*f;const h=F(0).hp;deal(H('bastion'),F(0),500,o);return h-F(0).hp};const x=v(.5);ok('Finishing Note only near the end',Math.abs(v(.15,{},one('finish'))/x-1.4)<.01&&Math.abs(v(.5,{},one('finish'))-x)<=1);ok('First Impression only at full HP',Math.abs(v(1,{},one('first'))/x-1.6)<.01&&Math.abs(v(.9,{},one('first'))-x)<=1);
  ok('Black Candle: 20% more damage',Math.abs(v(.5,{},{relic:'candle'})/x-1.2)<.01)}
 start(['ringer'],T);H('vesper').e=0;await hit(0,null,0);c=H('vesper').e;start(['ringer'],T,one('bitter'));H('vesper').e=0;await hit(0,null,0);ok('Bitter Medicine',Math.abs(H('vesper').e-c-9)<.1);
 start(['ringer'],T,one('dancer'));await dodge();await dodge();ok('Light Feet',G.streak===2);
 start(['bell'],['tallow','hex'],one('vane'));H('tallow').e=0;deal(H('tallow'),F(0),10);ok('Weather Vane',H('tallow').e===5,H('tallow').e);
 start(['ringer'],T);await hit(0,null,0,{team:1});c=1000-H('vesper').hp;start(['ringer'],T,one('wall'));await hit(0,null,0,{team:1});ok('Thick Walls',Math.abs((1000-H('vesper').hp)/c-.8)<.02);

 /* ---------- pairs ---------- */
 const P=(k,foes=['ringer','clapper'],o={})=>{start(foes,PAIR[k].slice(2),{ups:{['p:'+k]:1},...o});return duo(k)};
 P('vb');await pump(DO.bastion.ult(H('bastion')));ok('Shared Seam',F(0).mark===3&&F(1).mark===3);
 P('vh');await pump(DO.hex.skill(H('hex'),H('vesper')));ok('Ahead of the Beat',H('vesper').flow===3);
 P('vt');Object.assign(H('vesper'),{hp:400,ember:300});await pump(DO.vesper.ult(H('vesper')));ok('Lit from Within',H('vesper').hp===700,H('vesper').hp);
 P('vf');F(0).mark=3;await pump(sendCrow(F(0)));ok('Picked Clean',F(0).mark===3);
 P('vo');G.notes=10;c=F(0).hp;deal(H('vesper'),F(0),100);let cx=c-F(0).hp;G.notes=9;c=F(0).hp;H('vesper').edge=0;H('vesper').flow=0;deal(H('vesper'),F(0),100);ok('Solo: crits at a full song',cx>(c-F(0).hp)*1.5);
 P('bh');H('bastion').shield=50;await hit(0,null,0);ok('Static Shield',F(0).slow===2);
 P('bt');Object.assign(H('bastion'),{hp:500,ember:300});rekindle(H('bastion'),.5);ok('Banked Coals',H('bastion').shield===50,H('bastion').shield);
 P('bf');H('bastion').shield=500;await hit(0,null,0);await run(1);c=lost(0);await hit(0,null,0);await run(1);ok('Watch Post, once a turn',c>0&&lost(0)===c);
 P('bo');G.notes=5;H('bastion').shield=500;await hit(0,null,0);ok('Bass Line',G.notes===5);
 P('ht');Object.assign(H('tallow'),{hp:500,ember:200});await pump(DO.hex.skill(H('hex'),H('tallow')));ok('Warm Current',H('tallow').hp===550,H('tallow').hp);
 P('hf');G.target=F(0);G.sp=3;H('hex').e=0;await turn('hex','skill','fathom');const tw=lost(0);start(['ringer','clapper'],['hex','fathom']);G.target=F(0);G.sp=3;await turn('hex','skill','fathom');ok('Two for Sorrow',Math.abs(tw/lost(0)-2)<.05,[tw,lost(0)]);
 P('ho');await pump(DO.hex.ult(H('hex')));ok('Early Entrance',G.notes===10);
 P('tf');Object.assign(H('tallow'),{hp:500,ember:200});await pump(sendCrow(F(0)));ok('Fed by Hand',H('tallow').hp===520,H('tallow').hp);
 P('to');G.notes=2;Object.assign(H('ode'),{hp:500,ember:200});await pump(DO.tallow.skill(H('tallow'),H('ode')));ok('Candle Song',G.notes===4);
 P('fo');G.notes=2;await pump(sendCrow(F(0)));ok('Caw and Response',G.notes===3);
 P('fo');H('ode').alive=false;ok('a pair needs both standing',!duo('fo'));
 Math.random=MR;{let seen=0,bad=0;start(['ringer'],['vesper','fathom']);for(let i=0;i<300;i++)for(const u of offer(3))if(isPair(u)){seen++;if(u!=='p:vf')bad++}ok('pairs are only offered to that team',seen>30&&!bad,[seen,bad]);
  let dup=0;for(let i=0;i<300;i++){const l=offer(4);if(new Set(l).size!==4||l.some(u=>BOON[u]&&BOON[u][2]&&!META.unl.includes(u)))dup++}ok('4 different free picks, nothing still locked',!dup,dup);for(const u in BOON)RUN.ups[u]=2;RUN.ups['p:vf']=1;ok('never short of picks',offer(3).length===3&&offer(3).every(u=>UPS[u]))}
 {META={...freshMeta(),runs:0};META.runs=1;const g1=unlocks();ok('a finished run unlocks 2',g1.length===2&&META.unl.length===2&&unlocks().length===0);META.runs=50;unlocks();ok('until there are none left',META.unl.length===Object.values(BOON).filter(b=>b[2]).length&&new Set(META.unl).size===META.unl.length)}

 /* ---------- relics ---------- */
 roll=.99;Math.random=()=>roll;
 start(['ringer'],T,{relic:'crack'});c=F(0).cad;await parry();ok('Cracked Pendulum: double drain',c-F(0).cad===12);await dodge();ok('and a dodge breaks the streak',G.streak===0);
 start(['ringer'],T,{relic:'glass'});H('vesper').e=0;energy(H('vesper'),10);ok('Flooded Hourglass: slower energy',H('vesper').e===8);
 start(['ringer'],T,{relic:'mute'});ok('Stopped Watch: 15% more Cadence',Math.abs(F(0).maxCad-69)<.01);
 const go=async rel1=>{META=freshMeta();META.runs=1;newRun([['vesper',0],['bastion',0]],false,rel1);RUN.teach=null;runFight();await run(.2)};
 await go('glass');ok('Flooded Hourglass: full points',G.sp===5);await go('candle');ok('Black Candle: 75% HP',H('vesper').hp===750,H('vesper').hp);await go('anchor');ok('Little Anchor: enemies ahead',F(0).dist<=5000);await hit(0,null,0);ok('Little Anchor: first hit is nothing',H('vesper').hp===1000);await hit(0,null,0);ok('the second is not',H('vesper').hp<1000);
 G.on=false;newRun([['vesper',0],['bastion',0]],false,'purse');ok('Drowned Purse: coins',RUN.coins===120);RUN.lvl=4;openCamp(0);const pp=RUN.stock[1].p;RUN.relic=null;openCamp(0);ok('and dearer shops',pp===n0(RUN.stock[1].p*1.25));RUN.relic='mirror';openCamp(0);ok('Second Mirror',RUN.picks.length===4&&rollCost()===10);

 /* ---------- boss reward, gating, budget ---------- */
 META=freshMeta();newRun();ok('first run: no Fathom, no Ode',!missing().includes('fathom')&&!missing().includes('ode'));
 const beat=l=>{useRun();RUN.lvl=l;reset({foes:['clapper']});afterFight(true)};META=freshMeta();newRun();beat(PER);ok('a win offers 3 relics and Ode',RUN.phase==='prize'&&RUN.prize.relics.length===3&&RUN.prize.who==='ode'&&META.wins===1&&mem.run.phase==='prize');const rk=RUN.prize.relics[1];takeRelic(rk);ok('both are kept',META.relics.join()===rk&&!!META.known.ode&&mem.meta.relics.join()===rk);endPrize();ok('and the run goes on, in the best shop',RUN.phase==='camp'&&RUN.lvl===PER&&RUN.stock.filter(s=>s.k==='chest').length===2&&RUN.relic===rk&&!!RUN.own.ode);
 META.known=Object.fromEntries(ALL.map(i=>[i,[1,1]]));newRun();beat(PER);ok('no relic twice',!RUN.prize.relics.includes(rk)&&RUN.prize.who===null&&RUN.prize.tix!==0);META.relics=Object.keys(RELIC);newRun();beat(PER);ok('nothing left to win still ends well',RUN.prize.step===1);endPrize();
 draft={sel:[['vesper',0],['bastion',0]],hard:false,relic:null};c=draftCost();draft.relic='crack';ok('a relic costs 2',draftCost()===c+2);

 /* ---------- events ---------- */
 Math.random=MR;const bad=[],count={};
 for(let n=0;n<800;n++){META={...freshMeta(),runs:2,wins:1};newRun();RUN.teach=null;gain('hex');enlist('hex');if(n%3===0)gain('fathom');RUN.lvl=any(n%3===1?[15,16,18,19,20,22,23,24]:n%3?[26,27,28,30,31,33,34]:[3,4,6,7,8,10,11,12]);RUN.chosen=1;route();RUN.coins=n%200;RUN.ups={third:1+n%2,slip:1};for(const i of roster())RUN.hp[i]=maxHp(i)*(.2+.8*MR());if(!startTale()){bad.push('no event at '+RUN.lvl);continue}
  const id=RUN.tale.id;count[id]=(count[id]||0)+1;const s=JSON.stringify(mem.run.tale);if(s!==JSON.stringify(RUN.tale))bad.push('not saved');const was=JSON.parse(JSON.stringify(RUN)),mh=Object.fromEntries(roster().map(i=>[i,maxHp(i)])),op=EVENT[id].o(RUN.tale.a);if(op.length<1||op.length>2||op.some(o=>!o.d))bad.push(id+' options');const res=op[n%op.length].go();if(!res.t)bad.push(id+' says nothing');
  for(const i of roster()){if(!(RUN.hp[i]>=1))bad.push(id+' killed '+i);if(RUN.hp[i]>maxHp(i)+.01)bad.push(id+' overheals')}
  const lv=o=>Object.entries(o.ups).reduce((q,[k,v])=>q+v,0);
  if(id==='flood'){if(roster().some(i=>Math.abs(RUN.hp[i]-Math.max(1,was.hp[i]-mh[i]*.4))>.01))bad.push('flood cost');if(JSON.stringify([RUN.own,RUN.rank])===JSON.stringify([was.own,was.rank]))bad.push('flood gave nothing')}
  if(id==='stair'){useRun();if(IDS.length!==2||RUN.away.n!==2||!Object.entries(RUN.ups).some(([k,v])=>v===2&&!was.ups[k]))bad.push('stair')}
  if(id==='scales'&&(RUN.ups[was.tale.a.u]||lv(RUN)<=lv(was)-was.ups[was.tale.a.u]))bad.push('scales '+JSON.stringify([was.ups,RUN.ups]));
  if(id==='cracked'&&(RUN.enc.length!==was.enc.length+1||RUN.enc.length>3||lv(RUN)!==lv(was)+1))bad.push('cracked');
  if(id==='gambler'&&![0,was.coins*2].includes(RUN.coins))bad.push('gambler');
  if(id==='pool'&&roster().some(i=>RUN.hp[i]!==maxHp(i)||maxHp(i)>=mh[i]))bad.push('pool');
  if(id==='till'&&(RUN.coins!==was.coins+120||spMax()!==4))bad.push('till '+spMax());
  if(id==='bed'&&(RUN.coins!==was.coins-60||RUN.bed.n!==3))bad.push('bed');
  if(id==='rose'&&(RUN.early!==2||!Object.entries(RUN.ups).some(([k,v])=>v===2&&!was.ups[k])))bad.push('rose');
  if(id==='hammock'&&(RUN.coins!==was.coins-Math.ceil(was.coins/2)||roster().some(i=>RUN.hp[i]!==maxHp(i))))bad.push('hammock');
  if(id==='vine'&&(RUN.lvl!==was.lvl+1||kindOf(RUN.lvl)!=='normal'||!RUN.enc))bad.push('vine');
  if(EVENT[id].in!==undefined&&EVENT[id].in!==areaOf(was.lvl))bad.push(id+' in the wrong area');
  if(id==='wheel'&&roster().filter(i=>RUN.hp[i]===1).length!==1)bad.push('wheel')}
 ok('events do what they say and never kill',!bad.length&&Object.keys(count).length===Object.keys(EVENT).length,[...new Set(bad)].join('; ')+JSON.stringify(count));
 {let b=0;for(let i=0;i<200;i++){const t=planTales();if(t.length!==3||t.some(l=>kindOf(l)!=='normal'))b++}ok('3 a run, always before a normal fight',!b,b)}
 META={...freshMeta(),runs:1};newRun();RUN.teach=null;gain('hex');enlist('hex');RUN.away={id:'vesper',n:2};G.on=false;
 for(const want of[1,undefined]){RUN.lvl=RUN.lvl<3?3:4;route();runFight();await run(.1);if(want===1)ok('whoever is away does not fight',IDS.join()==='bastion,hex'&&!H('vesper'));G.on=false;afterFight(true);ok(want?'one fight later: still away':'two fights later: back',want?RUN.away&&RUN.away.n===1:RUN.away===null&&RUN.team.includes('vesper'))}

 /* ---------- wagers ---------- */
 const bet=async(id,f)=>{META={...freshMeta(),runs:1};newRun();RUN.teach=null;RUN.lvl=5;openCamp(0);RUN.coins=60;RUN.picks=RUN.join=null;RUN.bet=id;RUN.tales=[];climb();const paid=RUN.coins===35;runFight();await run(.1);waits=[];await f();RUN.coins=0;G.on=false;const L=RUN.lvl,pay=n0(40+L*3.6)+Math.min(15,G.log.perfect*3);afterFight(true);return[paid,RUN.coins-pay]};
 const none=async()=>{},P1=FOE.ringer.plan;
 ok('no harm done: 100 coins',(await bet('clean',none)).join()==='true,100');ok('someone hurt: lost',(await bet('clean',()=>hit(0,null,0))).join()==='true,0');
 ok('no dodging',(await bet('nododge',dodge))[1]===0&&(await bet('nododge',parry))[1]===100);ok('no skill points',(await bet('noskill',()=>turn('vesper','skill')))[1]===0);ok('no ultimates',(await bet('noult',async()=>{H('vesper').e=110;await pump(runUlt(H('vesper')))}))[1]===0);
 {const j=judge;const full=(n,js)=>async()=>{const P=F(0).d.plan;F(0).d.plan=()=>({n:'x',h:[[.4,0,.1],[.4,0,.1,1]]});F(0).hp=F(0).max=9e5;for(let i=0;i<n;i++)await(judge=(ti,t)=>js[t],pump(foeTurn(F(0))));F(0).d.plan=P;judge=j};
  ok('Note for Note: three whole turns, red ones dodged',(await bet('whole',full(3,['parry','dodge'])))[1]===100);{const z=await bet('whole',full(2,['parry','dodge']));ok('two are not enough',z[1]===0,z)};ok('a dodged white hit does not count',(await bet('whole',full(3,['dodge','dodge'])))[1]===0)}
 META={...freshMeta(),runs:1};newRun();for(const[l,w]of[[4,false],[8,false],[12,false],[5,true],[6,true]]){RUN.lvl=l;openCamp(0);if(!!RUN.bets!==w)ok('wagers only before normal fights',false,l)}ok('wagers only before normal fights',true);
 RUN.lvl=5;openCamp(0);RUN.coins=10;RUN.picks=RUN.join=null;RUN.bet='clean';climb();ok('no stake, no wager',RUN.bet===null&&RUN.coins===10);
 /* a run saved by the version before this one, in the middle of a shop */
 META={...freshMeta(),runs:1,known:{vesper:[1,0],bastion:[1,0]}};newRun();RUN.lvl=6;openCamp(9);for(const k of['relic','tales','met','tale','bet','bets','away','scar'])delete RUN[k];RUN.picks=['oak','peg','thread'];RUN.ups={whet:2};delete META.unl;
 {let e='';try{const ui=k=>{};drawCamp();takePick(0);drawCamp();climb();runFight();await run(.5);e=RUN.ups.oak===1&&RUN.lvl===7?'':'state'}catch(x){e=x.stack}ok('a run from the last version carries on',!e,e)}
 return out}"""
ACT = """()=>{window.act1=async(u,a)=>{/* the player's half of the turn loop, taken from fight() itself so the test cannot drift from it */
 const src=fight.toString(),i=src.indexOf("const n=a.k==='basic'?u.ch:0"),j=src.indexOf('u.dist+=u.late;u.late=0;G.busy=false;break}');if(i<0||j<0)throw Error('the turn loop moved');return new (async()=>{}).constructor('u','a',src.slice(i,j))(u,a)}}"""
with sync_playwright() as p:
    b, pg = setup(p, 320, 200); pg.evaluate('auto=false;mute=true;fast=true'); pg.evaluate(ACT); r = pg.evaluate(JS); b.close()
    for n, ok, x in r: print('ok  ' if ok else 'FAIL', n, '' if ok else x)
    assert not pg.errs, pg.errs; assert all(o for _, o, _ in r); print('rules_b ok', len(r))
