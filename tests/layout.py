"""Every screen at every size: no text cut off, hidden behind something else, off the edge, or on top of other text.
layout.py [WxH ...] for some sizes only, add a folder name to also save screenshots there."""
import sys
from concurrent.futures import ProcessPoolExecutor
from playwright.sync_api import sync_playwright
from harness import setup, HELP

SIZES = [(1920, 1080), (1357, 554), (1366, 768), (1280, 600), (1024, 768), (932, 430), (844, 390), (667, 375),
         (768, 1024), (820, 1180), (1180, 820), (430, 932), (390, 844), (360, 640)]

# Walks all visible text. A scrolling box may hide text (you can scroll to it), any other box may not.
CHECK = r"""(must)=>{const bad=[],vw=innerWidth,vh=innerHeight,items=[],top=[...document.querySelectorAll('dialog[open]')].pop();
 const root=top||document.body,w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),name=n=>n.data.trim().slice(0,30);
 const scrolls=(e,cs)=>/auto|scroll/.test(cs.overflowY)||e===top;
 while(w.nextNode()){const n=w.currentNode;if(!n.data.trim())continue;const e=n.parentElement;if(e.closest('script,style,#say,#pops,svg,h1'))continue;if(!e.checkVisibility({visibilityProperty:true,opacityProperty:true}))continue;
  const g=document.createRange();g.selectNodeContents(n);for(const b of g.getClientRects()){if(b.width<2||b.height<2)continue;
  let r={l:b.left,r:b.right,t:b.top,b:b.bottom},scrolled=getComputedStyle(document.documentElement).overflowY!=='hidden',cut='';
  for(let a=e;a&&a!==document.documentElement;a=a.parentElement){const cs=getComputedStyle(a),q=a.getBoundingClientRect(),fix=cs.position==='fixed';
   if(cs.overflowY!=='visible'||cs.overflowX!=='visible'||a===top){if(b.left<q.left-2||b.right>q.right+2)cut='sideways by '+(a.id||a.className||a.tagName);
     if(scrolls(a,cs)){r.t=Math.max(r.t,q.top);r.b=Math.min(r.b,q.bottom);scrolled=true}else if(!scrolled&&(b.top<q.top-3||b.bottom>q.bottom+3))cut='by '+(a.id||a.className||a.tagName)}
   if(fix&&!scrolled&&(b.top<-1||b.bottom>vh+1))cut='by the screen';if(fix)break}
  if(b.left<-1||b.right>vw+1)cut='by the side of the screen';
  if(cut)bad.push(`"${name(n)}" cut ${cut}`);
  r.t=Math.max(r.t,0);r.b=Math.min(r.b,vh);if(r.b-r.t<b.height*.7){const m=e.closest(must||'#none');if(m)bad.push(`"${name(n)}" needs scrolling`);continue}
  const px=(r.l+r.r)/2,py=(r.t+r.b)/2,hit=document.elementFromPoint(px,py);
  /* the bar with the Start button stays while the rest scrolls under it */if(hit&&hit.closest('.tcard')&&!e.closest('.tcard'))continue;
  if(hit&&hit!==e&&!e.contains(hit)&&!hit.contains(e)&&!hit.closest('#ov,#cv,.hit'))bad.push(`"${name(n)}" is behind ${hit.id||hit.className||hit.tagName}`);
  items.push({n:name(n),r,e,h:e.closest('.foe')})}}
 for(let i=0;i<items.length;i++)for(let j=i+1;j<items.length;j++){const a=items[i],b=items[j];if(a.h&&b.h)continue;const x=Math.min(a.r.r,b.r.r)-Math.max(a.r.l,b.r.l),y=Math.min(a.r.b,b.r.b)-Math.max(a.r.t,b.r.t);
  if(x>3&&y>Math.min(a.r.b-a.r.t,b.r.b-b.r.t)*.12)bad.push(`"${a.n}" is on top of "${b.n}"`)}
 if(document.documentElement.scrollWidth>vw+1)bad.push('the page is wider than the screen');return[...new Set(bad)]}"""

BASE = """()=>{RUN=null;auth=null;for(const d of document.querySelectorAll('dialog[open]'))d.close();paused=false;hold=false;G.on=false;react.on=false;goFn=null;$('over').hidden=true;$('start').hidden=true;$('camp').hidden=true;$('tale').hidden=true;$('menu').hidden=true;coach.clear();
 store.set('run',null);META={...freshMeta(),runs:1,best:5,mile:6,sparks:3,gold:1,seen:{f:{},u:{}},known:{vesper:[1,1],bastion:[1,1],hex:[1,1],tallow:[1,1]}};setPlace(0);document.body.className='';mode='battle';scrollTo(0,0)}"""
TALE = "newRun();RUN.teach=null;RUN.lvl=6;gain('hex');enlist('hex');gain('tallow');RUN.coins=130;RUN.ups={third:2,slip:1,'p:vb':1};for(const i in RUN.hp)RUN.hp[i]=maxHp(i)*.3;"
CAMP = "newRun();RUN.lvl=5;gain('hex');enlist('hex');gain('tallow');RUN.coins=230;RUN.ups={oak:1,peg:2,eye:1};openCamp(9);RUN.omen=null;RUN.picks=['shell','metro','thread'];RUN.stock=[{k:'heal',n:'Feast pot',d:'Heals everyone for 50% max HP.',p:40},{k:'chest',n:'Weapon chest',d:'A new weapon, or a rank for one you own.',p:55},ware.recruit('hex',1),ware.boost('draught'),ware.boost('broth'),ware.up('shell',1)];"
FIGHT = "RUN=null;practice=true;IDS=['vesper','bastion','hex'];size();fight({foes:%s,intro:''});build0();"
TALE2 = TALE.replace('RUN.lvl=6','RUN.lvl=15;RUN.chosen=1;RUN.path=1')
CAMP2 = CAMP.replace('RUN.lvl=5;', 'RUN.lvl=17;RUN.chosen=1;RUN.path=1;')
CAMP3 = CAMP.replace('RUN.lvl=5;', 'RUN.lvl=27;RUN.chosen=1;RUN.path=1;RUN.past=2;')
TALE3 = TALE.replace('RUN.lvl=6','RUN.lvl=28;RUN.chosen=1;RUN.path=1;RUN.past=2')
LONG = '()=>{const l=[];for(const K of KEEPER)l.push(...K.story,...K.close,...K.clean,K.won,K.lost,K.rich,...Object.values(K.hero),...Object.values(K.after),K.back(20),K.back(3));l.push(...Object.values(HINT));return l.sort((a,b)=>b.length-a.length)[0]}'
LEARN = "delete META.noTeach;META.teach=1;newRun();RUN.lvl=2;gain('hex');enlist('hex');mode='battle';practice=false;IDS=[...RUN.team];size();fight({foes:['clapper','ringer'],intro:''});build0();"
BAG = "RUN.ups={third:2,spring:2,slip:1,after:2,finish:1,opening:2,gift:1,hoard:1,'p:vb':1};RUN.dusk={v1:1,v2:1,b2:1,h3:1};"
RECAP = TALE + BAG + "RUN.lvl=14;RUN.relic='crack';RUN.enc=['shearbill','glazier*'];META.runs=4;RUN.rec={a:{'treble|Change Ringing':812,'bell|Final Peal':1430,'glazier*|Focus':655,'clapper|Double Toll':300},h:{vesper:{d:23110,p:41,g:22},bastion:{d:9120,p:30,g:11,s:2410},hex:{d:4010,p:8,g:9},tallow:{d:2230,p:12,g:4,e:3920}},t:[98,95,91,80,44,70,66,81,31,64,72,60,55,0].map((p,i)=>[i+1,p,'clapper ringer']),end:['glazier*','Focus','vesper']};"
# name: (setup, seconds of fight to play, what must be visible without scrolling on a laptop)
FOUND = "for(const i of ALL)META.known[i]=[1,1,1,1,1];META.mile=25;for(const e of FOELIST)META.seen.f[e]=1;for(const u of[...Object.keys(BOON),...Object.keys(UPS),...Object.keys(PAIR).map(k=>'p:'+k),...Object.keys(RELIC)])META.seen.u[u]=1;RUN=null;toTitle();"
PAST = "LS.set(pastKey(),[1,0].map(w=>({id:w?'a':'b',won:!!w,level:w?25:9,hard:!w,team:Object.fromEntries(RUN.team.map(i=>[i,0])),turns:412,parries:231,dodges:104,perfect:31,finished_at:'2026-12-30T10:00:00Z',recap:snapRun(RUN)})));"
SCREENS = {
    'title': ("RUN=null;toTitle()", 0, ''),
    'budget': ("mode='title';document.body.classList.add('title');size();openStart()", 0, '#sbar'),
    'shop': (CAMP + "showCamp()", 0, '.pr,#cgo,#croll,.h3,#cpurse'),
    'shop after gift': (CAMP + "RUN.picks=null;RUN.rolls=3;RUN.stock[0].sold=RUN.stock[4].sold=1;showCamp()", 0, '.pr,#cgo,#croll,.h3'),
    'shop, someone new': (CAMP + "RUN.join=['tallow','bastion'];showCamp()", 0, '.pr,.h3'),
    'someone joins': (CAMP + "RUN.lvl=2;RUN.join=['hex'];delete RUN.own.hex;RUN.team=['vesper','bastion'];showCamp()", 0, '.row,h2'),
    'pick who joins': (CAMP + "RUN.join=['vigil','maul'];showCamp()", 0, '.row,h2'),
    'a chest with two things': (CAMP + "RUN.picks=null;RUN.loot=[['vesper',3,0],['bastion',1,0]];showCamp()", 0, '[data-loot]'),
    'someone for sale': (CAMP + "RUN.picks=null;RUN.stock[2]=ware.recruit('ode',1);showCamp();forSale(2)", 0, '.row'),
    'who sits out': (CAMP + "RUN.picks=null;showCamp();newcomer('tallow')", 0, '.row'),
    'shop with a wager': (CAMP + "RUN.lvl=6;RUN.picks=null;RUN.ups={third:2,slip:1,after:1,oak:1};RUN.relic='anchor';RUN.bets=['clean','whole'];RUN.bet='whole';showCamp()", 0, '.pr,#cgo,#croll,.h3,#cpurse'),
    'shop, four gifts': (CAMP + "RUN.lvl=6;RUN.relic='mirror';RUN.picks=['p:ho','silence','riposte','dancer'];RUN.bets=['clean','nododge'];showCamp()", 0, '.pr,#cgo,.h3'),
    **{f'event {k}': (TALE + f"RUN.tale=null;for(let i=0;i<400&&!(RUN.tale&&RUN.tale.id==='{k}');i++){{RUN.met=[];RUN.tale=null;RUN.tales=[RUN.lvl];startTale()}}if(RUN.tale.id!=='{k}')throw Error('no {k}');showTale()", 0, '#to') for k in ('flood', 'stair', 'scales', 'cracked', 'gambler', 'pool', 'wheel')},
    'event outcome': (TALE + "RUN.met=[];RUN.tales=[RUN.lvl];startTale();RUN.tale={id:'stair',a:{who:['vesper','bastion']}};RUN.tale.out=EVENT.stair.o(RUN.tale.a)[0].go();showTale()", 0, '#to'),
    'reward, relic': (TALE + "RUN.phase='prize';RUN.prize={relics:['crack','glass','purse'],who:'ode'};showTale()", 0, '#to'),
    'reward, character': (TALE + "RUN.phase='prize';RUN.prize={relics:['crack','glass','purse'],who:'ode',step:1,got:'crack'};showTale()", 0, '#to'),
    'budget, everything': ("for(const i of ALL)META.known[i]=[1,1];META.relics=Object.keys(RELIC);mode='title';document.body.classList.add('title');size();openStart();draft.relic='crack';paintStart()", 0, '#sbar'),
    'budget, hard': ("for(const i of ALL)META.known[i]=[1,1];META.relics=Object.keys(RELIC);mode='title';document.body.classList.add('title');size();openStart();draft.hard=true;paintStart()", 0, '#sbar,#stext'),
    'Maul charging': (TALE + "gain('maul');gain('vigil');RUN.team=['maul','vigil','vesper'];RUN.bet='whole';mode='battle';practice=false;IDS=[...RUN.team];size();fight({foes:['clapper','ringer','cantor'],intro:''});build0();G.bet={id:'whole',n:1};G.h.maul.dist=0;G.h.maul.ch=G.h.maul.paid=2;G.sp=8;G.perf=2;buff(G.h.maul,{n:'Burning Late',t:3,sk:1,scd:1});G.h.vesper.e=110;ultQ=[];", 1.6, '#btns'),
    'choosing an ally': (TALE + "gain('maul');gain('vigil');RUN.team=['maul','vigil','vesper'];RUN.bet='whole';mode='battle';practice=false;IDS=[...RUN.team];size();fight({foes:['clapper','ringer','cantor'],intro:''});build0();G.bet={id:'whole',n:1};G.h.vigil.dist=0;G.sp=8;", 1.6, '#btns'),
    'new heroes, wager': (TALE + "gain('fathom');gain('ode');RUN.team=['vesper','fathom','ode'];RUN.bet='whole';mode='battle';practice=false;IDS=[...RUN.team];size();fight({foes:['clapper','ringer','cantor'],intro:''});build0();G.bet={id:'whole',n:1};G.h.fathom.dist=0;for(const f of G.foes)f.wet=2;", 1.5, '#btns'),
    **{f'event {k}': (TALE2 + f"RUN.tale=null;for(let i=0;i<400&&!(RUN.tale&&RUN.tale.id==='{k}');i++){{RUN.met=[];RUN.tale=null;startTale()}}if(RUN.tale.id!=='{k}')throw Error('no {k}');showTale()", 0, '#to') for k in ('till', 'bed', 'rose', 'hammock', 'vine')},
    'two ways': (TALE2 + "RUN.lvl=13;RUN.phase='path';showTale()", 0, '#to'),
    'reward, swap': (TALE + "RUN.phase='prize';RUN.relic='anchor';RUN.prize={relics:[],who:'ode',step:'swap',got:'pawn'};showTale()", 0, '#to'),
    "Potter's shop": (CAMP2 + f"RUN.line=({LONG})();showCamp()", 0, '.pr,#cgo,#croll,.h3,#cpurse'),
    "Potter's shop, five gifts": (CAMP2 + "RUN.picks=['p:vb','silence','riposte','dancer','lastm','loose'];showCamp()", 0, '#cgo'),
    'best shop': (CAMP2 + "RUN.lvl=13;openCamp(0);showCamp()", 0, '.pr,#cgo'),
    'Keepsakes': ("RUN=null;META.sparks=30;META.runs=2;META.keep={coat:1,pocket:2};toTitle();openKeep()", 0, ''),
    'title, everything': ("RUN=null;META.sparks=30;META.mile=25;META.runs=9;META.mir={n:2,sh:3,b:1};newRun();RUN.lvl=22;saveRun();toTitle()", 0, '#opts'),
    'Conservatory': (FIGHT.replace("intro:''", "intro:'',place:1") % "['shearbill*','douser*','glazier*']", 1.5, '#btns'),
    'Head Gardener': (FIGHT.replace("intro:''", "intro:'',place:1") % "['douser','headgardener','shearbill']", 1.5, 'button'),
    'Perennial': (FIGHT.replace("intro:''", "intro:'',place:1") % "['perennial']", 1.5, 'button'),
    'owing points': (TALE + "RUN.relic='tab';RUN.bet='pockets';mode='battle';practice=false;IDS=[...RUN.team];size();fight({foes:['clapper','ringer'],intro:''});build0();G.bet={id:'pockets',n:0};G.h.vesper.dist=0;G.sp=-2;RUN.boosts=['lunch','pepper'];", 1.6, '#btns'),
    'gold card': (FIGHT.replace("intro:''", "intro:'',place:1") % "['shearbill']" + "goldCard()", 0, ''),
    'your turn': (FIGHT % "['clapper','ringer','cantor']", 1.5, '#btns'),
    'boss': (FIGHT % "['bell']", 1.5, 'button'),
    'elite': (FIGHT % "['treble','tenor']", 1.5, 'button'),
    'enemy info': (FIGHT % "['clapper','ringer','cantor']" + "setTimeout(()=>0)", 1.5, ''),
    'characters': (FIGHT % "['clapper','ringer','cantor']", 1.5, ''),
    'lesson card': (LEARN + "RUN.teach.elements=RUN.teach.basic=1;", 0, ''),
    'lesson turn': (LEARN + "RUN.teach={cadence:1,elements:1,ult:1,falter:1};G.h.vesper.dist=0;taughtTurn=-1;", 1.8, '#btns'),
    'lesson, defending': (LEARN + "RUN.teach={cadence:1,elements:1,ult:1,falter:1,basic:1,skill:1,sig:1};for(const f of G.foes)f.dist=0;", 3.2, '#btns'),
    'end, won': ("newRun();RUN.lvl=25;RUN.sparks=9;META.runs=3;META.unl=[];RUN.fresh=unlocks();endScreen(true)", 0, ''),
    'end': ("newRun();RUN.lvl=7;endScreen(false)", 0, ''),
    'end, unlocks': ("newRun();RUN.lvl=7;META.runs=3;META.unl=[];RUN.fresh=unlocks();endScreen(false)", 0, ''),
    'help': ("RUN=null;toTitle();$('mh').onclick()", 0, ''),
    'title, first visit': ("RUN=null;META=freshMeta();toTitle()", 0, '#opts'),
    'where to save': ("RUN=null;toTitle();hello()", 0, ''),
    'settings': ("RUN=null;toTitle();openSet()", 0, ''),
    'mirrors': ("for(const i of ALL)META.known[i]=[1,1];META.skins={hex:2,vesper:1,maul:2};META.sparks=130;META.mile=25;META.runs=9;META.wins=2;META.mir={n:2,sh:3,b:1};META.ach={bell:1,blow1:1,parry1:1};META.tot={parry:140};RUN=null;toTitle();openKeep('mir')", 0, ''),
    'mirrors, none': ("RUN=null;toTitle();openKeep('mir')", 0, ''),
    'mirror, a new skin': ("for(const i of ALL)META.known[i]=[1,1];META.mir={n:1};RUN=null;toTitle();openKeep('mir');document.querySelector('[data-look]').click()", 0, ''),
    'heroes, few': ("META.runs=2;META.sparks=25;META.tot={perfect:7};RUN=null;toTitle();openKeep('folk')", 0, ''),
    'heroes, refund': ("for(const i of ALL)META.known[i]=[1,1];META.back=120;RUN=null;toTitle();openKeep('folk')", 0, ''),
    'achievements': ("for(const i of ALL)META.known[i]=[1,1];META.skins={hex:2,vesper:1,maul:2};META.sparks=130;META.mile=25;META.runs=9;META.wins=2;META.mir={n:2,sh:3,b:1};META.ach={bell:1,blow1:1,parry1:1};META.tot={parry:140};META.known.hex=[1,0];RUN=null;toTitle();openKeep('ach')", 0, ''),
    'budget, skipping': ("for(const i of ALL)META.known[i]=[1,1];META.skins={hex:2,vesper:1,maul:2};META.sparks=130;META.mile=25;META.runs=9;META.wins=2;META.mir={n:2,sh:3,b:1};META.ach={bell:1,blow1:1,parry1:1};META.tot={parry:140};auth={uid:'x',skip:true};const s0=SEAT.n;SEAT.n=1;mode='title';document.body.classList.add('title');size();openStart();draft.skip=21;draft.relic='crack';paintStart();SEAT.n=s0", 0, '#sbar,#stext'),
    'restart?': ("newRun();RUN.lvl=7;fallen()", 0, ''),
    'end, not logged in': ("LS.set('nagged',0);newRun();RUN.lvl=7;RUN.sparks=5;META.runs=1;META.unl=[];RUN.fresh=unlocks();endScreen(false)", 0, ''),
    'settings, testing': ("for(const i of ALL)META.known[i]=[1,1];META.runs=3;META.mile=25;newRun();const s0=SEAT;auth={uid:'x',skip:true,exp:9e15};SEAT={uid:'x',n:1};saveRun();store.set('meta',META);toTitle();toolsOpen=true;useTool('sparks',10);openSet();$('set').scrollTop=9e3;auth=null;SEAT=s0;toolsOpen=false", 0, ''),
    'settings in a fight': (LEARN, 1.5, ''),
    'shop, second look': (CAMP + "META.keep={lock:1,map:1};showCamp()", 0, '.pr,#cgo'),
    'boss reward, shard': (TALE + "RUN.phase='prize';RUN.lvl=13;RUN.prize={relics:['crack','glass','purse'],who:null,gun:null,tix:2,step:1,got:'crack'};showTale()", 0, '#to'),
    'account': ("RUN=null;toTitle();openAcct()", 0, ''),
    'crossroads': (TALE + "RUN.lvl=7;RUN.ups={third:2,slip:1};RUN.phase='cross';RUN.roads=[{e:['clapper','ringer','cantor'],r:'dodge',x:null},{e:['clapper*','ringer*','cantor*'],r:'falter',x:'coins'}];showTale()", 0, '#to'),
    'crossroads, map': (TALE + "META.keep={map:1,open:1};RUN.lvl=17;RUN.phase='cross';RUN.roads=[{e:['shearbill','douser','glazier'],r:'skill',x:null},{e:['shearbill*','douser*','glazier*'],r:'ult',x:'heal'},{e:['shearbill','glazier*'],r:'parry',x:null}];showTale()", 0, ''),
    'duskmark': (CAMP + "RUN.omen=['v2','b1'];showCamp();omen()", 0, ''),
    'station shop': (CAMP3 + "showCamp()", 0, '.pr,#cgo,#croll,.h3,#cpurse'),
    'shop, seven gifts': (CAMP2 + "RUN.picks=['shell','metro','thread','silence','riposte','dancer','spring'];showCamp()", 0, '.pr,#cgo'),
    'station shop, no gift': (CAMP3 + "RUN.lvl=26;RUN.picks=null;RUN.bets=['clean','whole'];RUN.bet=null;showCamp()", 0, '.pr,#cgo'),
    'down to the platforms': (CAMP2 + "RUN.lvl=25;RUN.past=1;RUN.picks=null;showCamp()", 0, '.pr,#cgo'),
    'station crossroads': (TALE3 + "RUN.phase='cross';RUN.roads=[{e:['parasol','hound','hare'],r:'dodge',x:null},{e:['warden*','rhino*','parasol*'],r:'falter',x:'coins'}];showTale()", 0, '#to'),
    **{f'station event {k}': (TALE3 + f"RUN.coins=300;RUN.phase='tale';RUN.tale={{id:'{k}',a:EVENT['{k}'].set()||{{}}}};showTale()", 0, '#to') for k in ('trunk', 'fast')},
    'station fight': ("RUN=null;practice=true;IDS=['vesper','bastion','ocellus'];size();fight({foes:['parasol','warden*','rhino'],intro:'',place:2});build0();", .5, ''),
    'station boss': ("RUN=null;practice=true;IDS=['vesper','bastion','sagitta'];size();fight({foes:['duskwyrm'],intro:'',place:2});build0();", .5, ''),
    'boss reward, station': (TALE3 + "RUN.phase='prize';RUN.lvl=35;RUN.prize={relics:['crack','glass','purse'],who:null,gun:null,tix:2,step:1,got:'crack'};showTale()", 0, '#to'),
    'recap, all of it': (RECAP + "RUN.lvl=35;RUN.rec.t=RUN.rec.t.slice(0,12).concat([...Array(23)].map((_,i)=>[13+i,40+i*7%55,i>12?'rhino':'glazier']));META.unl=[];RUN.sparks=9;RUN.fresh=unlocks();endScreen(true)", 0, ''),
    'trials, last boss': (FOUND + "tb='duskwyrm';openTrials('boss')", 0, '.go'),
    'book, the last boss': (FOUND + "openBook('foes','duskwyrm')", 0, ''),
    'shop, a full bag': (CAMP + BAG + "RUN.picks=['spring','slip','p:vb'];showCamp()", 0, '.pr,#cgo,.h3'),
    'refrains': (CAMP + BAG + "showCamp();who='vesper';tab='Refrains';win();$('dlg').showModal()", 0, ''),
    'abilities, duskmark': (CAMP + BAG + "showCamp();who='vesper';tab='Abilities';win();$('dlg').showModal()", 0, ''),
    'recap': (RECAP + "endScreen(false)", 0, ''),
    'recap, won': (RECAP + "RUN.lvl=25;RUN.rec.t=RUN.rec.t.slice(0,12).concat([13,14,15,16,17,18,19,20,21,22,23,24,25].map(l=>[l,40+l*7%55,'glazier']));META.unl=[];RUN.sparks=9;RUN.fresh=unlocks();endScreen(true)", 0, ''),
    'trials, heroes': ("RUN=null;toTitle();th='ocellus';openTrials('hero')", 0, '.go'),
    'trials, boss': (FOUND + "practiceTeam=['ocellus','sagitta','velella'];tb='perennial';openTrials('boss')", 0, '.go'),
    'trials, trainer': (FOUND + "te='perennial';openTrials('drill')", 0, '.go'),
    'trainer': ("RUN=null;startDrill('headgardener',0,1)", .3, ''),
    'trial': ("RUN=null;startTrial('sagitta')", 2.4, ''),
    'trial, goal': ("RUN=null;startTrial('sagitta')", 2.4, '#btns'),
    'controls': ("RUN=null;toTitle();stab='keys';openSet();stab='gen'", 0, ''),
    'signals, huge': ("SET.sig=1.8;RUN=null;toTitle();openSet();SET.sig=1", 0, ''),
    'book, blank': ("RUN=null;META.seen={f:{},u:{}};toTitle();openBook('foes')", 0, ''),
    **{f'book, {t}': (FOUND + f"openBook('{t}')", 0, '') for t in ('heroes', 'arms', 'ups', 'pairs', 'relics')},
    'book, a hero': (FOUND + "openBook('heroes','sagitta')", 0, ''),
    'book, an enemy': (FOUND + "openBook('foes','vivarium')", 0, ''),
    'past runs, none': ("RUN=null;toTitle();LS.set(pastKey(),[]);openBook('runs')", 0, ''),
    'past runs': (RECAP + PAST + "toTitle();openBook('runs')", 0, ''),
    'past run': (RECAP + PAST + "toTitle();openBook('runs','a')", 0, ''),
}
AFTER = {'trial, goal': "return(async()=>{coachNext(true);await run(.5)})()",'enemy info': "openFoes()", 'characters': "openWin()", 'settings in a fight': "openSet()",
         'choosing an ally': "act('skill')", 'Maul charging': "()=>0;ultQ.push(G.h.vesper)",
         'lesson card': "readCard('Elements',TURNS.find(t=>t.k==='elements').run+'').then(()=>0);unbox();TURNS.find(t=>t.k==='elements').run(G.h.vesper)"}


def part(job):
    sizes, out, text = job
    bad = []
    with sync_playwright() as p:
        b, pg = setup(p, *sizes[0])
        ev = pg.evaluate
        ev('()=>{fast=true;mute=true;const m={};store.get=k=>m[k]??null;store.set=(k,v)=>{m[k]=v}}')
        ev(HELP)
        pg.add_style_tag(content='*{pointer-events:auto!important;animation:none!important;transition:none!important}#veil,#veil *,#toast,#ov,#cv,#hud,#foes,.foe,#act{pointer-events:none!important}#toast{display:none!important}')
        ev('v=>{SET.text=v;applySet()}', text)
        for w, h in sizes:
            pg.set_viewport_size({'width': w, 'height': h})
            for n, (js, t, must) in SCREENS.items():
                ev(BASE); ev('()=>new Promise(r=>setTimeout(r,0))')
                try: ev(f'()=>{{{js}}}')
                except Exception as e: raise AssertionError(f'{n}: {e}')
                if ev('loading'): pg.wait_for_function('!loading', timeout=20000)
                if t: ev(f'run({t})')
                if n in AFTER: ev(f'()=>{{{AFTER[n]}}}')
                ev("()=>{size();if(!$('camp').hidden)campFrame(1);else if(!$('tale').hidden)taleFrame(1);else if(G.on){step(1/60);render();ui();live()}}")
                if must == '#btns': assert ev("!!$('btns').children.length&&(!RUN||G.bet||!$('coach').hidden)"), f'{n} did not come up'
                if 'book' in n or 'past' in n: assert ev("$('bdlg').innerText.length") > 60, n + ' is empty'
                if out: pg.screenshot(path=f"{out}/{w}x{h}_{n.replace(' ', '_').replace(',', '')}.png")
                bad += [f'{w}x{h}{" larger text" if text > 1 else ""} {n}: {x}' for x in ev(CHECK, must if text == 1 and w > h and w > 1000 or must == '#btns' else '')]
        bad += pg.errs
        b.close()
    return bad


if __name__ == '__main__':
    a = sys.argv[1:]
    out = next((x for x in a if '/' in x), None)
    text = next((float(x[5:]) for x in a if x.startswith('text=')), 1)
    sizes = [tuple(map(int, x.split('x'))) for x in a if '/' not in x and '=' not in x] or SIZES
    n = min(3, len(sizes))
    with ProcessPoolExecutor(n) as ex:
        bad = [x for l in ex.map(part, [(sizes[i::n], out, text) for i in range(n)]) for x in l]
    print('\n'.join(bad))
    assert not bad, f'{len(bad)} layout problems'
    print(f'layout ok: {len(SCREENS)} screens at {len(sizes)} sizes')
