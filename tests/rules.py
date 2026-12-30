"""Drives real strikes with timed presses and checks the combat rules one by one."""
from playwright.sync_api import sync_playwright
from harness import setup, HELP
JS = """async()=>{const out=[],ok=(n,c,x='')=>out.push([n,!!c,String(x)]);Math.random=()=>.99;render=()=>{};
 const start=(foes,team=['vesper','bastion','hex'])=>{practice=true;IDS=team;for(const i of ALL)gear[i]=0;reset({foes});G.on=true};
 /* one hit of the given type, pressing k at s seconds before it lands */
 const hit=async(type,k,s,m={})=>{const f=G.foes[0],h=[.6,0,.5,type],tg=m.team||m.splash?alive():[alive()[0]];Object.assign(react,{on:true,tg,src:[f],press:null,lock:0});let r=null;strike(f,h,tg,m,m.weak).then(x=>r=x);const at=.6+RIG[f.d.rig].slam(f)-s;const t0=now;let t=0,done=false;while(r===null){if(k&&!done&&now-t0>=at-1e-6){press(k);done=true}step(1/120);t+=1/120;for(let i=0;i<8;i++)await 0;if(t>9)break}react.on=false;return r};
 const V=()=>G.h.vesper,HP=(i='vesper')=>stat(G.h[i],'hp'),def0=i=>1/(100+stat(G.h[i],'def'));
 start(['clapper']);let hp=V().hp,c=G.foes[0].cad;ok('white parry',await hit(0,'parry',.05)==='parry'&&V().hp===hp);ok('streak 1 drains 6',c-G.foes[0].cad===6);
 c=G.foes[0].cad;await hit(0,'parry',.05);ok('streak 2 drains 9',c-G.foes[0].cad===9);c=G.foes[0].cad;await hit(0,'parry',.05);ok('streak 3 drains 12',c-G.foes[0].cad===12);
 start(['ringer']);await hit(0,'parry',.05);await hit(0,'dodge',.1);ok('dodge holds the streak',G.streak===1);ok('parry and dodge both feed the next heal',G.flame===1.5,G.flame);await hit(0,null,0);ok('a hit resets the streak',G.streak===0);
 start(['clapper']);ok('early parry is a miss',await hit(0,'parry',.2)==='miss');start(['clapper']);ok('dodge window is wider',await hit(0,'dodge',.25)==='dodge');start(['clapper']);ok('late dodge press fails when far early',await hit(0,'dodge',.35)==='hit');
 start(['clapper']);ok('red cannot be parried',await hit(1,'parry',.05)==='miss');start(['clapper']);ok('red can be dodged',await hit(1,'dodge',.1)==='dodge');
 start(['bell']);const T={team:1};hp=alive().map(a=>a.hp);const g0=await hit(2,'parry',.05,T);ok('gold parry saves everyone',g0==='parry'&&alive().every((a,i)=>a.hp===hp[i]));
 start(['bell']);await hit(2,'dodge',.1,T);const d=HP()-V().hp;start(['bell']);await hit(2,null,0,T);const full=HP()-V().hp;ok('gold dodge costs about 35%',Math.abs(d/full-.35)<.02,d+'/'+full);
 start(['ringer']);await hit(0,null,0,{splash:1});const a0=HP()-V().hp;ok('splash halves on neighbours',Math.abs((HP('hex')-G.h.hex.hp)*def0('vesper')/def0('hex')/a0-.5)<.03);
 start(['ringer']);await hit(0,null,0,{});const n1=HP()-V().hp;start(['ringer']);await hit(0,null,0,{weak:true});ok('a Faltered one-hit attack does half',Math.abs((HP()-V().hp)/n1-.5)<.02);
 start(['clapper','ringer','clapper']);const F=G.foes;ok('Ringer guards both sides',guarded(F[0])&&guarded(F[2])&&!guarded(F[1]));falter(F[1]);ok('guard drops on Falter',!guarded(F[0]));
 start(['clapper','clapper','clapper']);splash(G.h.bastion,G.foes[1],100,.5);const L=G.foes.map(f=>f.max-f.hp);ok('basic splashes half',Math.abs(L[0]/L[1]-.5)<.03&&L[0]===L[2],L);
 start(['clapper','cantor']);G.foes[0].song=1;falter(G.foes[1]);ok('Cantor Falter breaks the song',G.foes[0].song===0);
 start(['tenor','treble']);kill(Object.assign(G.foes[0],{hp:0}));ok('surviving twin is stronger',G.foes[1].solo&&G.foes[1].atk>165*1.3&&spdOf(G.foes[1])>112*1.29);
 start(['clapper'],['vesper','tallow']);const v=V();v.hp=500;v.ember=200;v.emT=2;rekindle(v,.35);ok('Tallow heals only Ember',v.hp===570&&Math.round(v.ember)===130,v.hp+' '+v.ember);G.flame=5;v.ember=100;rekindle(v,1);ok('and never past it',v.hp===670,v.hp);
 start(['clapper'],['vesper','tallow']);V().shield=10;await hit(0,null,0);ok('shield without Bastion',V().hp<HP());
 const bad=[],seenM={};for(const enc of[['bell'],['founder'],['winder'],['vivarium'],['orchid'],['clapper','ringer','cantor'],['clapper*','ringer*','cantor*'],['treble','tenor'],['cantor'],['treble'],['tenor'],['clapper','precentor','clapper'],['perennial'],['shearbill','douser','glazier'],['shearbill*','douser*','glazier*'],['topiary'],['topiary*'],['douser','headgardener','shearbill']])for(const phase of FOE[enc[0].replace('*','')].boss?[1,2,3]:[1])for(const fal of[0,1]){start(enc);for(const f of G.foes){f.phase=phase;if(enc[0]==='topiary*')f.bare=true;const o=partner(f);if(o)o.falter=!!fal;for(let i=0;i<24;i++){const m=f.d.plan(f,false);if(m.act)continue;const l=FMOVES[f.id](f).find(a=>a.n===m.n);seenM[f.id+m.n]=1;if(!l||JSON.stringify(l.h.map(h=>[h[0],h[2],h[3]||0]))!==JSON.stringify(m.h.map(h=>[h[0],h[2],h[3]||0]))||!!l.team!==!!m.team||!!l.splash!==!!m.splash)bad.push(f.id+' '+m.n)}if(o)o.falter=false}}ok('enemy window matches every real attack',!bad.length&&Object.keys(seenM).length>=40,bad.slice(0,4)+' '+Object.keys(seenM).length);
 /* elements, counter and shop resets */
 ok('each element beats exactly one and loses to exactly one',RING.every(a=>RING.filter(b=>versus(a,b)>0).length===1&&RING.filter(b=>versus(a,b)<0).length===1&&versus(a,a)===0));
 ok('everyone has a real element',[...ALL.map(i=>DEF[i].el),...Object.values(FOE).map(f=>f.el)].every(e=>RING.includes(e)));
 const MR=Math.random;Math.random=()=>.999;const swing=(el,on=RULE.el)=>{const k=RULE.el,e0=FOE.ringer.el;RULE.el=on;start(['ringer']);G.foes[0].d.el=el;const f=G.foes[0],h=f.hp,c=f.cad;deal(G.h.bastion,f,400,{cad:20});RULE.el=k;f.d.el=e0;return[h-f.hp,c-f.cad]},ev0=swing('echo'),st=swing('storm'),wk=swing('flame');
 ok('strong: 25% more damage, 50% more drain',Math.abs(st[0]/ev0[0]-1.25)<.01&&st[1]===30&&ev0[1]===20,[st,ev0]);ok('weak: 20% less damage, same drain',Math.abs(wk[0]/ev0[0]-.8)<.01&&wk[1]===20,wk);ok('elements off changes nothing',swing('storm',null).join()===ev0.join());
 {const e0=FOE.clapper.el,t=[];for(const e of RING){start(['clapper']);G.foes[0].d.el=e;await hit(0,null,0);t.push(HP()-V().hp)}FOE.clapper.el=e0;ok('elements never change damage taken',new Set(t).size===1,t)}
 Math.random=MR;
 {const keep0=[RUN,META,practice];META={...freshMeta(),runs:1};const bads=[];let free=0,n=0,swaps=0;
  for(let k=0;k<60;k++){newRun();RUN.lvl=[1,4,5,9][k%4];RUN.coins=0;openCamp(0);const pot=RUN.stock.findIndex(s=>s.k==='heal');RUN.coins=1000;buy(pot);const b=RUN.stock.findIndex(s=>s.k==='boost');buy(b);RUN.coins=60;const id=RUN.stock[b].id,picks=RUN.picks.join();
   let was=JSON.stringify(RUN.stock),c=RUN.coins;const costs=[];for(let i=0;i<5;i++){const can=RUN.coins>=rollCost(),r=restock();if(r)costs.push(c-RUN.coins);if(!can&&r)bads.push('reset without the money');c=RUN.coins;n++}
   if(costs.join()!=='0,10,20,30')bads.push(costs.join());if(was!==JSON.stringify(RUN.stock))swaps++;
   if(!RUN.stock[pot].sold||RUN.stock.filter(s=>s.k==='heal').length!==1)bads.push('the pot came back');if(!RUN.stock.some(s=>s.k==='boost'&&s.id===id&&s.sold))bads.push('a sold boost came back');if(RUN.stock.filter(s=>s.k==='chest').length!==1)bads.push('chests');
   if(RUN.picks.join()!==picks)bads.push('the free pick changed');const u=RUN.stock.find(s=>s.k==='up');if(u&&RUN.picks.includes(u.id))bads.push('upgrade also in the free pick');if(new Set(RUN.stock.map(s=>s.k+s.id)).size!==RUN.stock.length)bads.push('duplicate stock');
   if(LS.get('run')&&JSON.stringify(store.get('run').stock)!==JSON.stringify(RUN.stock))bads.push('not saved')}
  ok('shop resets',!bads.length&&swaps===60,[...new Set(bads)].join('; ')+' '+swaps);
  /* a shop saved by the version before this one has no reset count */
  newRun();openCamp(0);delete RUN.rolls;delete RUN.teach;ok('an old save can reset',rollCost()===0&&restock()&&RUN.rolls===1);store.set('run',null);[RUN,META,practice]=keep0}
 return out}"""
with sync_playwright() as p:
    b, pg = setup(p, 320, 200); pg.evaluate('auto=false;mute=true'); r = pg.evaluate(JS); b.close()
    for n, ok, x in r: print('ok  ' if ok else 'FAIL', n, '' if ok else x)
    assert not pg.errs, pg.errs; assert all(o for _, o, _ in r); print('rules ok', len(r))
