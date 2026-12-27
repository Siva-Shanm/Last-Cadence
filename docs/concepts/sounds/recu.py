"""plays one ultimate per hero with the game's own code, writes frames and the exact time of every sound"""
import sys,json; sys.path.insert(0,'/home/user/Last-Cadence/tests')
from pathlib import Path
from playwright.sync_api import sync_playwright
from harness import setup
O=Path(sys.argv[1]); foes=sys.argv[2].split(','); team=sys.argv[3].split(','); plan=sys.argv[4].split(','); acts=sys.argv[5].split(','); a0,a1=float(sys.argv[6]),float(sys.argv[7]); O.mkdir(parents=True,exist_ok=True)
JS="""([foes,team,plan,acts,HERO])=>{let sd=SEED;Math.random=()=>{sd=sd+0x6D2B79F5|0;let t=Math.imul(sd^sd>>>15,1|sd);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};fast=true;mute=true;auto=false;store.set=()=>{};toast=()=>{};META={...freshMeta(),runs:3,wins:1,gold:1,mile:25,known:Object.fromEntries(ALL.map(i=>[i,[1,1]]))};
newRun(team.slice(0,2).map(i=>[i,0]));RUN.teach=null;for(const i of team)if(!RUN.own[i]){gain(i);enlist(i)}RUN.team=team;RUN.past=1;RUN.lvl=foes[0]==='perennial'?25:16;if(RUN.lvl>13)setPlace(1);RUN.enc=foes;RUN.phase='fight';for(const i of team)RUN.hp[i]=maxHp(i);$('menu').hidden=true;
window.LOG=[];SET.speed=SPD;SET.shake=1;window.CLK=0;const L=(n,o={})=>LOG.push({t:CLK,n,...o});for(const k in SFX)SFX[k]=()=>L('old:'+k);
const j=judge;let di=0;judge=(ti,type)=>{const w=plan[di++%plan.length];const r=w==='parry'&&type===1?'dodge':w;L('judge',{r,type,streak:G.streak,team:react.team});return r};
const w0=wait;strike=(s=>async(f,h,...a)=>{L('wind',{type:h[3]||0,wind:h[0],sl:RIG[f.d.rig].slam(f,h)});return s(f,h,...a)})(strike);
const d0=deal;deal=(c,f,v,o={})=>{const b=f.hp,fl=f.falter;const n0p=pops.length;const r=d0(c,f,v,o);L('deal',{c:c.id,skill:pick===null&&!!o.skill,dmg:b-f.hp,kill:f.hp<=0,broke:!fl&&f.falter,ctr:!!(o.cad&&o.cad===RULE.counter[1]),crit:pops.slice(n0p).some(p=>/crit/i.test(''+p.s)||p.z>=40)});return r};
const sy=say;say=(s,...a)=>{L('say',{s});return sy(s,...a)};let ai=0;window.U=0;const seen=new WeakSet();let ls=0,lp=0;window.poll=()=>{for(const o of fx)if(!seen.has(o)){seen.add(o);if(U)L('fx',{k:o.k})}if(U&&shake>ls+.5)L('quake',{v:shake});ls=shake;if(U&&G.sp>lp)L('point');lp=G.sp};let once=0;askFn=async u=>{if(!once++){for(const f of G.foes)f.hp=f.max=f.hp*30;await wait(.5);const h=G.h[HERO];G.target=foes_()[0];h.e=DEF[h.id].maxE;G.notes=6;G.perf=2;G.sp=0;if(G.used!==undefined)G.used=10;U=1;LOG.length=0;window.T0=CLK;await runUlt(h);window.T1=CLK;U=0}await wait(99);return{k:'basic',t:alive()[0]}};window.foes_=()=>G.foes.filter(f=>f.hp>0);toLevel()}"""
with sync_playwright() as p:
    b,pg=setup(p,960,540); pg.evaluate(JS.replace('SEED',sys.argv[8]).replace('SPD',sys.argv[10]),[foes,team,plan,acts,sys.argv[9]]); fps=30; n=0
    for i in range(int(a1*fps)):
        if pg.evaluate('window.T1&&CLK>T1+1.1'): break
        pg.evaluate("async()=>{for(let i=0;i<2;i++){step(1/60);CLK+=1/60;poll();for(let k=0;k<12;k++)await 0}render();live();ui()}"); S0=pg.evaluate('window.T0||0')
        if S0: pg.screenshot(path=str(O/f'{n:04d}.jpg'),type='jpeg',quality=88); n+=1
    L=pg.evaluate('LOG.map(e=>({...e,t:e.t-T0}))'); json.dump({'end':pg.evaluate('T1-T0'),'log':L},open(O/'log.json','w')); print(sys.argv[9],pg.errs,n,len(L)); b.close()
