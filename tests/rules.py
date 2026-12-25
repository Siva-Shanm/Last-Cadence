"""Drives real strikes with timed presses and checks the combat rules one by one."""
from playwright.sync_api import sync_playwright
from harness import setup, HELP
JS = """async()=>{const out=[],ok=(n,c,x='')=>out.push([n,!!c,String(x)]);Math.random=()=>.99;render=()=>{};
 const start=(foes,team=['vesper','bastion','hex'])=>{practice=true;IDS=team;for(const i of ALL)gear[i]=0;reset({foes});G.on=true};
 /* one hit of the given type, pressing k at s seconds before it lands */
 const hit=async(type,k,s,m={})=>{const f=G.foes[0],h=[.6,0,.5,type],tg=m.team||m.splash?alive():[alive()[0]];Object.assign(react,{on:true,tg,src:[f],press:null,lock:0});let r=null;strike(f,h,tg,m,m.weak).then(x=>r=x);const at=.6+RIG[f.d.rig].slam(f)-s;const t0=now;let t=0,done=false;while(r===null){if(k&&!done&&now-t0>=at-1e-6){press(k);done=true}step(1/120);t+=1/120;for(let i=0;i<8;i++)await 0;if(t>9)break}react.on=false;return r};
 const V=()=>G.h.vesper;
 start(['clapper']);let hp=V().hp,c=G.foes[0].cad;ok('white parry',await hit(0,'parry',.05)==='parry'&&V().hp===hp);ok('streak 1 drains 6',c-G.foes[0].cad===6);
 c=G.foes[0].cad;await hit(0,'parry',.05);ok('streak 2 drains 9',c-G.foes[0].cad===9);c=G.foes[0].cad;await hit(0,'parry',.05);ok('streak 3 drains 12',c-G.foes[0].cad===12);
 start(['ringer']);await hit(0,'parry',.05);await hit(0,'dodge',.1);ok('dodge holds the streak',G.streak===1);ok('parry and dodge both feed the next heal',G.flame===1.5,G.flame);await hit(0,null,0);ok('a hit resets the streak',G.streak===0);
 start(['clapper']);ok('early parry is a miss',await hit(0,'parry',.2)==='miss');start(['clapper']);ok('dodge window is wider',await hit(0,'dodge',.25)==='dodge');start(['clapper']);ok('late dodge press fails when far early',await hit(0,'dodge',.35)==='hit');
 start(['clapper']);ok('red cannot be parried',await hit(1,'parry',.05)==='miss');start(['clapper']);ok('red can be dodged',await hit(1,'dodge',.1)==='dodge');
 start(['bell']);const T={team:1};hp=alive().map(a=>a.hp);const g0=await hit(2,'parry',.05,T);ok('gold parry saves everyone',g0==='parry'&&alive().every((a,i)=>a.hp===hp[i]));
 start(['bell']);await hit(2,'dodge',.1,T);const d=900-V().hp;start(['bell']);await hit(2,null,0,T);const full=900-V().hp;ok('gold dodge costs about 35%',Math.abs(d/full-.35)<.02,d+'/'+full);
 start(['ringer']);await hit(0,null,0,{splash:1});const a0=900-V().hp;ok('splash halves on neighbours',Math.abs((G.h.hex.hp<950?(950-G.h.hex.hp)*1.6/1.5/a0:0)-.5)<.03);
 start(['ringer']);await hit(0,null,0,{});const n1=900-V().hp;start(['ringer']);await hit(0,null,0,{weak:true});ok('a Faltered one-hit attack does half',Math.abs((900-V().hp)/n1-.5)<.02);
 start(['clapper','ringer','clapper']);const F=G.foes;ok('Ringer guards both sides',guarded(F[0])&&guarded(F[2])&&!guarded(F[1]));falter(F[1]);ok('guard drops on Falter',!guarded(F[0]));
 start(['clapper','clapper','clapper']);splash(G.h.bastion,G.foes[1],100,.5);const L=G.foes.map(f=>f.max-f.hp);ok('basic splashes half',Math.abs(L[0]/L[1]-.5)<.03&&L[0]===L[2],L);
 start(['clapper','cantor']);G.foes[0].song=1;falter(G.foes[1]);ok('Cantor Falter breaks the song',G.foes[0].song===0);
 start(['tenor','treble']);kill(Object.assign(G.foes[0],{hp:0}));ok('surviving twin is stronger',G.foes[1].solo&&G.foes[1].atk>165*1.3&&spdOf(G.foes[1])>112*1.29);
 start(['clapper'],['vesper','tallow']);const v=V();v.hp=500;v.ember=200;v.emT=2;rekindle(v,.35);ok('Tallow heals only Ember',v.hp===570&&Math.round(v.ember)===130,v.hp+' '+v.ember);G.flame=5;v.ember=100;rekindle(v,1);ok('and never past it',v.hp===670,v.hp);
 start(['clapper'],['vesper','tallow']);V().shield=10;await hit(0,null,0);ok('shield without Bastion',V().hp<900);
 const bad=[],seenM={};for(const enc of[['bell'],['clapper','ringer','cantor'],['clapper*','ringer*','cantor*'],['treble','tenor'],['cantor'],['treble'],['tenor'],['clapper','precentor','clapper']])for(const phase of enc[0]==='bell'?[1,2,3]:[1])for(const fal of[0,1]){start(enc);for(const f of G.foes){f.phase=phase;const o=partner(f);if(o)o.falter=!!fal;for(let i=0;i<24;i++){const m=f.d.plan(f,false);if(m.act)continue;const l=FMOVES[f.id](f).find(a=>a.n===m.n);seenM[f.id+m.n]=1;if(!l||JSON.stringify(l.h.map(h=>[h[0],h[2],h[3]||0]))!==JSON.stringify(m.h.map(h=>[h[0],h[2],h[3]||0]))||!!l.team!==!!m.team||!!l.splash!==!!m.splash)bad.push(f.id+' '+m.n)}if(o)o.falter=false}}ok('enemy window matches every real attack',!bad.length&&Object.keys(seenM).length>=20,bad.slice(0,4)+' '+Object.keys(seenM).length);
 return out}"""
with sync_playwright() as p:
    b, pg = setup(p, 320, 200); pg.evaluate('auto=false;mute=true'); r = pg.evaluate(JS); b.close()
    for n, ok, x in r: print('ok  ' if ok else 'FAIL', n, '' if ok else x)
    assert not pg.errs, pg.errs; assert all(o for _, o, _ in r); print('rules ok', len(r))
