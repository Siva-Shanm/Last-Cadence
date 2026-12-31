"""Vigil and Maul, the numbers changed with them, hard mode's rules, and whether the turn order preview tells the truth."""
from playwright.sync_api import sync_playwright
from harness import setup
JS = r"""async()=>{const out=[],ok=(n,c,x='')=>out.push([n,!!c,typeof x==='string'?x:JSON.stringify(x)]);const MR=Math.random;let roll=.99;Math.random=()=>roll;render=()=>{};showCamp=()=>{};showTale=()=>{};endScreen=()=>{RUN=null};const mem={};store.get=k=>mem[k]??null;store.set=(k,v)=>{mem[k]=v===null?null:JSON.parse(JSON.stringify(v))};
 const tick1=async()=>{step(1/60);for(let i=0;i<12;i++)await 0},pump=async p=>{let d=false,v;p.then(x=>{d=true;v=x});let n=0;while(!d&&n++<4000)await tick1();if(!d)throw Error('stuck');return v},run=async s=>{for(let i=0;i<s*60;i++)await tick1()};
 const start=(foes,team,o={})=>{META={...freshMeta(),runs:1,known:{}};newRun(team.slice(0,2).map(i=>[i,0]),false,o.relic||null);RUN.teach=null;for(const i of team.slice(2)){gain(i);enlist(i)}for(const i of ALL)gear[i]=0;Object.assign(gear,o.gear||{});RUN.ups=o.ups||{};practice=false;diff={hp:1,atk:1};reset({foes});G.on=true;for(const f of G.foes)f.hp=f.max=o.hp||90000;for(const c of alive())c.hp=stat(c,'hp');tgt()};
 const F=k=>G.foes[k],H=i=>G.h[i],lost=k=>F(k).max-F(k).hp;
 /* the real loop: whoever is up plays these moves in order, then everything stops at the next choice */
 const play=async(id,...moves)=>{const ask0=askFn,l=[...moves];let stop=false;const eF=foeTurn;fightId++;const id0=fightId;for(const u of units())u.dist=u.id===id&&!u.foe?0:9e6;
  const src=fight.toString(),i=src.indexOf('while(!over())'),body=src.slice(i,src.indexOf('G.on=false;react.on=false',i));askFn=()=>l.length?Promise.resolve(((m)=>({k:m[0],t:m[1]&&H(m[1]),c:m[1]}))([].concat(l.shift()))):(stop=true,new Promise(()=>{}));
  const p=new (async()=>{}).constructor('foeTurn','id',body)(()=>{stop=true;return new Promise(()=>{})},id0);let n=0,d=false;p.then(()=>d=true);while(!stop&&!d&&n++<4000)await tick1();askFn=ask0;fightId++;if(n>=4000)throw Error('turn stuck')};

 /* ---------- Maul ---------- */
 const M=['maul','vesper','bastion'],three=['skill','skill','skill'];
 start(['clapper','ringer','cantor'],M);G.sp=4;await play('maul','skill');ok('a charge costs 1 point and keeps the turn',G.sp===3&&H('maul').ch===1&&G.active===H('maul'),[G.sp,H('maul').ch]);
 start(['ringer'],M);G.sp=5;await play('maul',...three,'skill','skill');ok('no more than 3 charges',G.sp===2&&H('maul').ch===3,[G.sp,H('maul').ch]);
 start(['ringer'],M);G.sp=2;await play('maul','skill','skill','skill');ok('no charge without a point',G.sp===0&&H('maul').ch===2);
 start(['ringer'],M);G.sp=4;await play('maul','skill','skill','undo');ok('undo gives the points back',G.sp===4&&H('maul').ch===0);
 start(['ringer'],M);G.free=1;G.sp=3;await play('maul','skill','skill','undo');ok('and a free skill stays free',G.sp===3&&G.free===1,[G.sp,G.free]);
 start(['ringer'],M);G.sp=4;await play('maul','skill',['skill'],'undo','basic');ok('undone, Rend earns a point as usual',G.sp===5&&H('maul').ch===0,G.sp);
 {const d=[];for(const n of[0,1,2,3]){start(['clapper','ringer','cantor'],M);G.target=F(1);G.sp=3;await play('maul',...Array(n).fill('skill'),'basic');d.push([lost(1),lost(0),lost(2),G.sp,F(1).maxCad-F(1).cad])}const r=n=>d[n][0]/d[0][0];
  ok('100, 180, 260, 380% ATK',Math.abs(r(1)-1.8)<.03&&Math.abs(r(2)-2.6)<.03&&Math.abs(r(3)-3.8)<.03,d);ok('wide from the second charge',!d[0][1]&&!d[1][1]&&d[2][1]>0&&d[2][2]>0&&d[3][1]>d[2][1],d);ok('a charged Rend gives no point back',d[0][3]===4&&d[1][3]===2&&d[3][3]===0,d.map(x=>x[3]))}
 start(['ringer'],M);G.sp=4;await play('maul','skill','skill','basic');ok('charges are spent',H('maul').ch===0&&H('maul').paid===0);
 start(['ringer','clapper'],M);H('maul').e=120;await play('maul',['ult','maul']);ok('The Whole Pride hits everyone and leaves 3 free charges',lost(0)>0&&lost(1)>0&&H('maul').ch===3&&H('maul').paid===0);
 {const l=lost(0);G.sp=1;await play('maul','undo','skill','basic');ok('they cost nothing, cannot be undone, and are used',G.sp===1&&lost(0)-l>200&&H('maul').ch===0,[G.sp,lost(0)-l])}
 start(['ringer'],M);G.sp=4;H('maul').e=120;await play('maul','skill','skill',['ult','maul']);ok('an ultimate after charging gives the points back',G.sp===4&&H('maul').ch===3,[G.sp,H('maul').ch]);
 {start(['ringer','clapper'],M,{gear:{maul:1}});F(0).hp=5;G.sp=3;await play('maul','skill','basic');ok('Sunfang: a kill gives 1 point',G.sp===3&&!F(0).alive,G.sp);start(['ringer','clapper'],M);F(0).hp=5;G.sp=3;await play('maul','skill','basic');ok('Crimson Pride does not',G.sp===2)}
 {const dives=async(foes,o,...m)=>{start(foes,['maul','fathom'],o);G.sp=5;G.target=F(0);let n=0;const s0=sendCrow;sendCrow=f=>{n++;return s0(f)};await play('maul',...m);sendCrow=s0;return n};
  ok('the crow dives once for a charged Rend',await dives(['ringer'],{},'skill','skill','basic')===1);ok('not for a plain one',await dives(['ringer'],{},'basic')===0);ok('Blood in the Water: twice at 3 points',await dives(['ringer'],{ups:{'p:fm':1}},...three,'basic')===2);ok('but not at 2',await dives(['ringer'],{ups:{'p:fm':1}},'skill','skill','basic')===1)}
 start(['clapper','clapper','clapper'],M,{hp:20});G.sp=3;await play('maul',...three,'basic');await run(3);ok('killing everyone with the lion ends cleanly',over()&&!foes().length);
 for(const e of['bell','treble','precentor']){start([e],M);G.sp=5;H('maul').e=120;await play('maul',...three,'basic');ok('lion against '+e,lost(0)>0);H('maul').e=120;await play('maul',['ult','maul']);ok('pride against '+e,H('maul').ch===3)}

 /* ---------- Vigil ---------- */
 const V=['vigil','vesper','bastion'];
 start(['ringer'],V);ok('8 points while Vigil stands',spMax()===8);for(let i=0;i<12;i++)point1();ok('and never more',G.sp===8);H('vigil').alive=false;ok('5 without',spMax()===5);point1();ok('what is held stays, nothing is added',G.sp===8);
 start(['ringer'],['vesper','bastion'],{ups:{key:2}});ok('two Spare Keys: still 5',spMax()===5);RUN.ups.key=3;ok('three: 6',spMax()===6);start(['ringer'],V,{ups:{key:3}});ok('with Vigil: 8 at most',spMax()===8);
 const sk=async o=>{start(['ringer'],V,o);H('vesper').flow=0;if(o.buff){await pump(DO.vigil.skill(H('vigil'),H('vesper')))}G.sp=o.sp??2;const l=lost(0);await play('vesper',o.m||'skill');return lost(0)-l};
 {const a=await sk({}),b=await sk({buff:1});ok('Burning Late: skills hit harder',Math.abs(b/a-1-LATE.dmg/100)<.02,[a,b]);const c=await sk({m:'basic'}),d=await sk({m:'basic',buff:1});ok('but basics do not',c===d,[c,d]);
  const e=await sk({gear:{vigil:1},sp:3}),f=await sk({gear:{vigil:1},sp:6});ok('Black Corona: 15% with points left',Math.abs(f/e-1.15)<.01,[e,f])}
 {start(['ringer'],M.concat().slice(0,2).concat('vigil'));G.sp=6;await play('maul','skill','basic');const a=lost(0);start(['ringer'],['maul','vesper','vigil']);await pump(DO.vigil.skill(H('vigil'),H('maul')));G.sp=6;await play('maul','skill','basic');ok('a charged Rend counts as a skill',Math.abs(lost(0)/a-1-LATE.dmg/100)<.02,[a,lost(0)])}
 start(['ringer'],V);await pump(DO.vigil.skill(H('vigil'),H('vesper')));ok('Midnight Orrery: 3 turns',H('vesper').buffs[0].t===3);start(['ringer'],V,{gear:{vigil:1}});await pump(DO.vigil.skill(H('vigil'),H('vesper')));ok('otherwise 2',H('vesper').buffs[0].t===2);
 for(const[p,n]of[[0,3],[1,4],[2,5],[5,5]]){start(['ringer'],V);G.sp=1;G.perf=p;H('vigil').e=120;await pump(runUlt(H('vigil')));ok(`Overtime after ${p} perfect combos: ${n}`,G.sp===1+n&&G.perf===0,G.sp)}
 {const j=judge,P=FOE.ringer.plan;judge=()=>'parry';FOE.ringer.plan=()=>({n:'x',h:[[.5,0,.3]]});start(['ringer'],V);await pump(foeTurn(F(0)));ok('a perfect combo is counted and readies a crit',G.perf===1&&G.keen===1);roll=0;H('vesper').flow=0;G.sp=3;let l=lost(0);await play('vesper','skill');const a=lost(0)-l;ok('once',G.keen===0);start(['ringer'],V);H('vesper').flow=0;G.sp=3;await play('vesper','skill');ok('30% more CRIT DMG',a>lost(0)*1.1,[a,lost(0)]);roll=.99;start(['ringer'],['vesper','bastion']);await pump(foeTurn(F(0)));ok('only with Vigil',G.perf===0&&G.keen===0);judge=j;FOE.ringer.plan=P}

 /* ---------- the new pairs ---------- */
 const P=(k,foes=['ringer','clapper'],o={})=>{start(foes,PAIR[k].slice(2),{ups:{['p:'+k]:1},...o});return duo(k)},late=async i=>pump(DO.vigil.skill(H('vigil'),H(i)));
 {let miss=[];const O8=ALL.slice(0,8),n4=i=>Object.values(PAIR).filter(p=>p.slice(2).includes(i)).length;for(let a=0;a<8;a++)for(let b=a+1;b<8;b++)if(Object.values(PAIR).filter(p=>p.slice(2).includes(ALL[a])&&p.slice(2).includes(ALL[b])).length!==1)miss.push(ALL[a]+ALL[b]);ok('one pair for every two of the first eight heroes, 3 or 4 for each new one',!miss.length&&ALL.slice(8).every(i=>n4(i)>2&&n4(i)<5),[miss,ALL.slice(8).map(n4)]);ok('and all icons draw',Object.keys(PAIR).every(k=>icon('p:'+k).length>100)&&ALL.every(i=>[0,1].every(k=>icon('w:'+i+':'+k).length>100&&shot1(i,k).length>100)))}
 P('vg');await late('vesper');G.sp=3;await play('vesper','skill');ok('Cut by Lamplight',F(0).mark>=4,F(0).mark);
 P('bg');await late('bastion');ok('Night Guard',Math.abs(H('bastion').shield-S.shield(H('bastion'))/2)<1);
 P('hg');H('hex').dist=8000;await late('hex');ok('Ahead of Schedule',H('hex').dist===5500,H('hex').dist);
 P('tg');G.flame=5;G.sp=3;Object.assign(H('vigil'),{hp:300,ember:200});await play('tallow',['skill','vigil']);ok('Night Light',G.sp===3,G.sp);G.sp=3;H('vigil').ember=100;await play('tallow',['skill','vigil']);ok('only with a full flame',G.sp===2);
 {const f=async w=>{P('fg');F(0).wet=w;G.sp=3;const s0=sendCrow;sendCrow=async()=>false;await play('fathom','skill');sendCrow=s0;return lost(0)};ok('Light on the Water',Math.abs(await f(2)/await f(0)-1.15)<.02)}
 P('og');G.notes=0;await pump(DO.vigil.ult(H('vigil')));ok('Late Show',G.notes===6);
 P('vm');G.sp=2;await play('maul','skill','basic');ok('Follow the Scar',F(0).mark===3);
 P('bm');G.sp=3;await play('maul',...three,'basic');ok('Stone and Claw',H('maul').shield>50);
 P('hm');await pump(DO.hex.skill(H('hex'),H('maul')));ok('Running Start',H('maul').ch===1&&H('maul').paid===0);
 P('tm');Object.assign(H('maul'),{hp:400,ember:200});G.sp=3;await play('maul','skill','skill','basic');ok('Fed the Fire',Math.abs(H('maul').hp-460)<2,H('maul').hp);
 P('om');G.notes=0;G.sp=3;await play('maul',...three,'basic');ok('Roar Along',G.notes===3);
 P('gm');G.sp=3;await play('maul',...three,'basic');ok('One More Hour',G.sp===1);

 /* ---------- Tallow, Bastion, Vesper, Ode ---------- */
 start(['ringer'],['tallow','vesper']);H('vesper').hp=300;H('vesper').ember=0;await pump(DO.tallow.skill(H('tallow'),H('vesper')));ok('Tallow without any defending: Ember only',H('vesper').hp===300);G.flame=2;await pump(DO.tallow.skill(H('tallow'),H('vesper')));ok('two parries: 8% of max HP to old wounds',Math.abs(H('vesper').hp-300-stat(H('tallow'),'hp')*.08)<=1&&G.flame===0,H('vesper').hp);
 G.flame=5;H('vesper').hp=stat(H('vesper'),'hp')-10;await pump(DO.tallow.skill(H('tallow'),H('vesper')));ok('never past full',H('vesper').hp===stat(H('vesper'),'hp'));
 start(['ringer'],['bastion','vesper']);const b=H('bastion');ok('Bastion shield 11% HP + 60% DEF',Math.abs(S.shield(b)-stat(b,'hp')*.11-stat(b,'def')*.6)<.01);
 start(['ringer'],['vesper','bastion'],{gear:{vesper:1}});H('vesper').hp=200;feast(H('vesper'),1000);ok('Bloodtithe heals 9%',H('vesper').hp===290);H('vesper').hp=stat(H('vesper'),'hp')-20;feast(H('vesper'),1000);ok('the rest is a shield',Math.abs(H('vesper').shield-70)<1,H('vesper').shield);for(let i=0;i<9;i++)feast(H('vesper'),1000);ok('up to 12% HP',Math.abs(H('vesper').shield-stat(H('vesper'),'hp')*.12)<1);
 {start(['ringer'],['ode','vesper']);const go=async()=>{G.streak++;await onParry(F(0),[H('vesper')])};let e='';try{await go();await go();e=alive().map(c=>c.shield);await go()}catch(x){e=x.message}ok('Ode: every third parry in a row shields the team',JSON.stringify(e)==='[0,0]'&&alive().every(c=>Math.abs(c.shield-stat(c,'hp')*CHORD)<.01),[e,alive().map(c=>c.shield)]);const s=H('vesper').shield;await go();await go();await go();ok('it does not stack',H('vesper').shield===s)}

 /* ---------- hard mode and the budget ---------- */
 META={...freshMeta(),runs:1,known:{vesper:[1,1],bastion:[1,1]}};draft={sel:[['vesper',0],['bastion',0]],hard:true,relic:null};ok('first weapons are free',draftCost()===COST.vesper+COST.bastion&&draftMax()===9);
 {Math.random=MR;let bad=0,free=0;for(let i=0;i<60;i++){newRun([['vesper',0],['bastion',0]],true);RUN.teach=null;for(const l of[1,2,3,4,5,6]){RUN.lvl=l;openCamp(9);if(RUN.join)free++;if(l>1&&!RUN.stock.some(s=>s.k==='recruit'))bad++}const had=RUN.stock.find(s=>s.k==='recruit').id;restock();if(!RUN.stock.some(s=>s.k==='recruit'&&s.id!==had))bad++}ok('hard: nobody joins for free, someone is always for sale from the second shop',!bad&&!free,[bad,free]);
  newRun();RUN.teach=null;RUN.lvl=2;openCamp(9);ok('normal: someone still joins for free',RUN.join.length>0)}
 {META=freshMeta();newRun();ok('first run: neither Vigil nor Maul',!missing().includes('vigil')&&!missing().includes('maul'));META.runs=1;ok('later runs: still only the first four',!['fathom','vigil','maul','ode'].some(i=>missing().includes(i)));META.known.fathom=[1,0];ok('whoever you have met turns up again',missing().includes('fathom'));META=ready({runs:1,wins:0,best:6,known:{},old:1});ok('nobody is taken away from an older slot, except Maul before the Bellwarden',missing().includes('vigil')&&missing().includes('fathom')&&!missing().includes('maul'));META=ready({runs:3,wins:1,best:15,known:{}});ok('with a win Maul stays too',missing().includes('maul'))}

 /* ---------- the turn order preview: play whole fights and compare it with what happens next ---------- */
 const teams=[['hex','vesper','fathom'],['maul','hex','bastion'],['vigil','maul','vesper'],['tallow','ode','hex'],['bastion','fathom','vigil'],['sagitta','harrow','velella'],['ocellus','sagitta','hex'],['harrow','sagitta','vesper'],['ocellus','velella','maul']],tot={n:0,bad:0,u:0,ub:0,ex:[]};judge=(a,t)=>MR()<.5?'dodge':'hit';
 for(let g=0;g<54;g++){const team=teams[g%9];start([['clapper','ringer','cantor'],['ringer','clapper'],['bell'],['treble','tenor']][g%4],team,{ups:g%2?{after:1+g%3%2,step:1,silence:1,'p:hg':1,'p:hf':1}:{},gear:Object.fromEntries(ALL.map(i=>[i,MR()*5|0])),hp:6000});if(g%2){RUN.dusk=Object.fromEntries(Object.keys(DUSK).filter(()=>MR()<.7).map(k=>[k,1]));if(g%3)Object.assign(RUN.ups,{opening:2,toll:2,finish:2,first:2,gift:0,hoard:2,lastm:2,loose:2})}let want=null,turns=0;
  askFn=async u=>{await 0;if(++turns>40){fightId++;G.on=false;return new Promise(()=>{})}for(const c of alive())if(MR()<.25)c.e=DEF[c.id].maxE;
   const ready=alive().find(c=>c.e>=DEF[c.id].maxE);if(ready&&!ultQ.includes(ready)&&MR()<.5)return{k:'ult',c:ready.id};if(ready&&MR()<.7&&!ultQ.includes(ready))ultQ.push(ready);
   const al=allies(u);let k=G.sp>0&&MR()<.55?'skill':'basic',t=NEEDS(u)?al[MR()*al.length|0]:undefined;if(k==='skill'&&NEEDS(u)&&!t)k='basic';if(u.id==='ocellus')u.eyes=MR()*11|0;if(MR()<.2)any(foes()).pin=2;if(u.id==='maul'&&k==='skill'){if(u.ch<3)return{k};k='basic'}
   want={l:forecast(8,{k,t}).slice(1),down:foes().length,up:alive().length,what:[team.join(),u.id,k,t&&t.id,ultQ.map(c=>c.id).join('+')]};return{k,t}};
  const seen=[];const d0=drainUlts;let live=true;const r0=runUlt;runUlt=async c=>{if(want&&!G.active){const w=want.l[0];tot.u++;if(!w.ult||w.u!==c){tot.ub++;tot.ex.push(['ult',...want.what,'said '+w.u.id,'was '+c.id])}else want.l.shift()}return r0(c)};
  reset(encounter);for(const f of G.foes)f.hp=f.max=9000;const p=(async()=>{const body=fight.toString();const i=body.indexOf('while(!over())');return new (async()=>{}).constructor('id',body.slice(i,body.indexOf('G.on=false;react.on=false',i)))(fightId)})();G.on=true;let fin=false;p.then(()=>fin=true);let n=0;
  while(!fin&&turns<=40&&n++<60000){await tick1();const a=G.active;if(!a&&want)want.gone=1;if(a&&want&&want.gone){const w=want.l[0];if(foes().length===want.down&&alive().length===want.up){tot.n++;if(w.u!==a||w.ult){tot.bad++;tot.ex.push([...want.what,'said '+w.u.id+(w.ult?' ult':''),'was '+a.id,JSON.stringify(RUN.ups),foes().map(f=>f.id+' '+Math.round(f.cad)+' '+f.falter).join()])}}want=null}}
  runUlt=r0}
 ok('the preview names who really goes next',tot.n>150&&tot.bad<=tot.n*.02,[tot.n,tot.bad,tot.ex.slice(0,6)]);out.push([`preview: ${tot.n-tot.bad} of ${tot.n} right, queued ultimates ${tot.u-tot.ub} of ${tot.u}`,true,'']);ok('and where a queued ultimate goes off',tot.u>10&&tot.ub===0,[tot.u,tot.ub,tot.ex.slice(0,4)]);
 return out}"""
with sync_playwright() as p:
    b, pg = setup(p, 320, 200); pg.evaluate('auto=false;mute=true;fast=true'); r = pg.evaluate(JS); b.close()
    for n, ok, x in r: print('ok  ' if ok else 'FAIL', n, '' if ok else x)
    assert not pg.errs, pg.errs; assert all(o for _, o, _ in r); print('rules_c ok', len(r))
