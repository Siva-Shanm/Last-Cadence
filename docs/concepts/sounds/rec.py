"""plays a real fight with the game's own code, writes frames and the exact time of every sound"""
import sys,json; sys.path.insert(0,'/home/user/Last-Cadence/tests')
from pathlib import Path
from playwright.sync_api import sync_playwright
from harness import setup
O=Path(sys.argv[1]); foes=sys.argv[2].split(','); team=sys.argv[3].split(','); plan=sys.argv[4].split(','); acts=sys.argv[5].split(','); a0,a1=float(sys.argv[6]),float(sys.argv[7]); O.mkdir(parents=True,exist_ok=True)
JS="""([foes,team,plan,acts])=>{let sd=SEED;Math.random=()=>{sd=sd+0x6D2B79F5|0;let t=Math.imul(sd^sd>>>15,1|sd);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};fast=true;mute=true;auto=false;store.set=()=>{};toast=()=>{};META={...freshMeta(),runs:3,wins:1,gold:1,mile:25,known:Object.fromEntries(ALL.map(i=>[i,[1,1]]))};
newRun(team.slice(0,2).map(i=>[i,0]));RUN.teach=null;for(const i of team)if(!RUN.own[i]){gain(i);enlist(i)}RUN.team=team;RUN.past=1;RUN.lvl=foes[0]==='perennial'?25:16;if(RUN.lvl>13)setPlace(1);RUN.enc=foes;RUN.phase='fight';for(const i of team)RUN.hp[i]=maxHp(i);$('menu').hidden=true;
window.LOG=[];SET.speed=SPD;window.CLK=0;const L=(n,o={})=>LOG.push({t:CLK,n,...o});for(const k in SFX)SFX[k]=()=>L('old:'+k);
const j=judge;let di=0;judge=(ti,type)=>{const w=plan[di++%plan.length];const r=w==='parry'&&type===1?'dodge':w;L('judge',{r,type,streak:G.streak,team:react.team});return r};
const w0=wait;strike=(s=>async(f,h,...a)=>{L('wind',{type:h[3]||0,wind:h[0],sl:RIG[f.d.rig].slam(f,h)});return s(f,h,...a)})(strike);
const d0=deal;deal=(c,f,v,o={})=>{const b=f.hp,fl=f.falter;const n0p=pops.length;const r=d0(c,f,v,o);L('deal',{c:c.id,skill:pick===null&&!!o.skill,dmg:b-f.hp,kill:f.hp<=0,broke:!fl&&f.falter,ctr:!!(o.cad&&o.cad===RULE.counter[1]),crit:pops.slice(n0p).some(p=>/crit/i.test(''+p.s)||p.z>=40)});return r};
const sy=say;say=(s,...a)=>{L('say',{s});return sy(s,...a)};let ai=0;askFn=async u=>{const a=acts[ai++%acts.length];await wait(.35);G.target=foes_()[0];L('ask',{c:u.id});return{k:G.sp>0?a:'basic',t:alive()[0]}};window.foes_=()=>G.foes.filter(f=>f.hp>0);toLevel()}"""
with sync_playwright() as p:
    b,pg=setup(p,960,540); pg.evaluate(JS.replace('SEED',sys.argv[8]).replace('SPD',sys.argv[9] if len(sys.argv)>9 else '1'),[foes,team,plan,acts]); fps=30; n=0
    for i in range(int(a1*fps)):
        pg.evaluate("async()=>{for(let i=0;i<2;i++){step(1/60);CLK+=1/60;for(let k=0;k<12;k++)await 0}render();live();ui()}"); i<a0*fps or pg.screenshot(path=str(O/f'{i:04d}.jpg'),type='jpeg',quality=88)
    json.dump(pg.evaluate('LOG'),open(O/f'log{int(a0)}.json','w')); print(pg.errs,len(pg.evaluate('LOG'))); b.close()
