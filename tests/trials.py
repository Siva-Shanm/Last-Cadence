"""Trials: every hero trial is played to the end and all goals can be reached, the boss trial takes any team, every attack in the trainer is the real one and nobody can fall,
timing is judged as in a fight. Then the book, and past runs with their recap. trials.py FOLDER/ also saves pictures."""
import sys
from playwright.sync_api import sync_playwright
from harness import setup, HELP
out = sys.argv[1] if len(sys.argv) > 1 else None
# somebody who reads the goal and does it, parries half and dodges half of the rest
BOT = """()=>{window.judgeReal=judge;judge=(ti,t)=>t===1?'dodge':Math.random()<.6?'parry':Math.random()<.7?'dodge':'hit';
 askFn=async u=>{const t=G.trial,g=t&&trialGoal(),id=t.id,H=G.h[id];G.target=foes().slice().sort((a,b)=>b.falter-a.falter||(b.pin>0)-(a.pin>0)||(b.mark>0)-(a.mark>0)||a.cad-b.cad)[0];if(id==='bastion'&&u.id==='bastion'&&foes().length>1)G.target=foes()[0];
  const ally=()=>allies(u).slice().sort((a,b)=>(b.id==='maul')-(a.id==='maul')||a.hp/stat(a,'hp')-b.hp/stat(b,'hp'))[0],[w,mv]=g&&g.m?g.m.split('.'):[];
  if(g&&H.alive&&H.e>=DEF[id].maxE&&(w===id&&mv==='ult'||id==='bastion'&&t.n===3)&&(!g.c||g.c(H,G.target))&&(id!=='bastion'||foes().some(f=>breaks(H,'ult').includes(f))))return{k:'ult',c:id};
  if(u.id==='maul'&&id==='maul')return{k:(t.n===0||t.n===3)&&u.ch<3&&G.sp+G.free>0?'skill':'basic'};
  if(u.id==='maul'&&mv==='skill')return{k:u.ch||G.sp+G.free<1?'basic':'skill'};if(u.id==='ocellus'&&t.n<3)return{k:u.stance?'basic':G.sp>0?'skill':'basic'};
  if(g&&(w===u.id||w==='*')&&mv==='skill'&&G.sp>0&&!(u.id==='maul'&&u.ch)&&(!g.c||g.c(u,G.target)))return{k:'skill',t:NEEDS(u)?ally():undefined};
  return{k:'basic'}}}"""
with sync_playwright() as p:
    b, pg = setup(p, 1280, 720); ev = pg.evaluate; ev('()=>{fast=true;mute=true}'); ev(HELP)
    def gone(): ev('leave()'); pg.wait_for_function("mode==='title'&&!loading&&!G.on", timeout=20000)
    def pic(n):
        if out: ev('()=>{if(G.on){step(1/60);render();live();ui()}}'); pg.screenshot(path=f'{out}/{n}.png')
    ev("()=>{META=ready({...freshMeta(),runs:2,mile:16,known:{vesper:[1,1],bastion:[1,0],hex:[1,1]}});store.set('meta',META);toTitle();wake()}")
    pg.click('#mp'); assert ev("$('tdlg').open"); pic('trials-hero')
    # ---- every hero
    ONLY = [a for a in sys.argv[2:]]
    for who in ONLY or ev('ALL'):
        ev('()=>{openTrials("hero")}') if not ev("$('tdlg').open") else None
        pg.click(f'[data-th={who}]'); pg.click('[data-go=hero]'); pg.wait_for_function('G.on&&!loading', timeout=20000); ev('auto=false'); ev(BOT); best = 0
        assert ev('IDS[0]') == who and ev('IDS.every(i=>gear[i]===GEN[i])')
        for go in range(3):
            r = ev("""async()=>{let k=0;while(G.on&&k++<9000){if(nextFn)coachNext(true);step(1/30);for(let i=0;i<12;i++)await 0}return{n:G.trial.n,of:G.trial.goals.length,turns:G.log.turns,k,won:foes().length===0,end:!$('over').hidden}}"""); ev("""async()=>{for(let i=0;i<60;i++){step(1/20);for(let j=0;j<8;j++)await 0}}""")
            best = max(best, r['n'])
            if r['n'] == r['of'] and r['won']: break
            ev("$('go').click()"); pg.wait_for_function('G.on&&!loading', timeout=20000); ev('auto=false')
        print(f'{who:9} goals {r["n"]} of {r["of"]}, {r["turns"]} turns, won {r["won"]}, try {go + 1}'); assert r['n'] == r['of'], (who, r, ev('G.trial&&trialGoal()'))
        assert ev("!$('over').hidden"); pic('end-' + who) if who == 'vesper' else None
        ev("()=>{judge=judgeReal;askFn=ask;auto=true}"); pg.click('#gt'); assert ev("$('tdlg').open&&mode==='title'&&th===" + repr(who))
    assert ev("practiceTeam.join()") == 'vesper,bastion,hex', 'the lent team does not stay'
    # the first card, and the line that says what to do
    pg.click('[data-th=vesper]'); pg.click('[data-go=hero]'); pg.wait_for_function('G.on&&!loading', timeout=20000); ev('auto=false'); ev('run(2.2)'); assert pg.inner_text('#coach .h3') == 'Open a Seam'; pic('trial-card'); pg.keyboard.press('Enter') if False else ev('coachNext(true)'); ev('run(.2)'); assert '1 of 4' in pg.inner_text('#bet'); pic('trial'); ev('auto=true'); gone()
    # ---- any team against the boss
    ev("openTrials('boss')"); assert pg.locator('[data-tb]').count() == 1, 'the Perennial shows up once she was reached'; ev("()=>{META.mile=25;openTrials('boss')}"); pg.click('[data-tb=perennial]')
    for i in ('fathom', 'ode', 'maul'): pg.click(f'[data-tt={i}]')
    assert ev('practiceTeam.join()') == 'fathom,ode,maul'; pg.click('[data-tt=ode]'); assert pg.locator('[data-go=boss]').is_disabled(); pg.click('[data-tt=velella]'); pg.click('[data-tw="maul:3"]'); pic('trials-boss')
    pg.click('[data-go=boss]'); pg.wait_for_function('G.on&&!loading', timeout=20000); assert ev('[IDS.join(),gear.maul,G.boss.id,DEF.maul.W[gear.maul].id].join(" ")') == 'fathom,maul,velella 3 perennial furnace'
    pg.keyboard.press('Escape'); pg.click('#again'); pg.wait_for_function('G.on&&!loading', timeout=20000); assert ev('IDS.join()+G.boss.id') == 'fathom,maul,velellaperennial', 'start over starts the same thing'; gone()
    # ---- the trainer: every attack of every enemy
    ev("()=>{for(const e of FOELIST)META.seen.f[e]=1;openTrials('drill')}"); pic('trials-drill'); n = 0
    for e in ev('foesMet()'):
        ev(f"()=>{{$('tdlg').close();startDrill({e!r})}}"); pg.wait_for_function('G.on&&G.drill&&!loading', timeout=20000); ev('auto=false'); assert ev('G.drill.e') == e; L = ev('G.drill.list.map(m=>[m.n,m.h.length,!!m.team,m.tag||""])'); assert L, e
        for k, (name, hits, team, tag) in enumerate(L):
            r = ev("""async k=>{G.drill.k=k;const S=strike;let n=0,c=0,low=1e9;const L=[];strike=async(f,h,tg,m,w)=>{L.push([m.n,tg.length]);return S(f,h,tg,m,w)};try{let i=0;const D=G.drill;while(i++<900&&L.filter(x=>x[0]===D.list[k].n).length<D.list[k].h.length*2){step(1/30);for(let j=0;j<14;j++)await 0;for(const q of IDS)low=Math.min(low,G.h[q].hp)}}finally{strike=S}return{L,low,on:G.on,foe:G.foes.every(f=>f.alive&&!f.falter)}}""", k)
            mine = [x for x in r['L'] if x[0] == name]; n += 1
            assert len(mine) >= hits * 2 and r['on'] and r['foe'] and r['low'] >= 1, (e, name, r); assert not team or mine[0][1] == 3, (e, name)
            if out and k == len(L) - 1: ev('run(1)'); pic('drill-' + e.replace('*', '2'))
        assert not pg.errs, (e, pg.errs); ev('auto=true'); gone()
    print(n, 'attacks in the trainer')
    # timing, by hand: the same windows as in a fight
    ev("()=>{$('tdlg').close();startDrill('clapper',0,.5)}"); pg.wait_for_function('G.on&&G.drill&&!loading', timeout=20000); ev('auto=false')
    T = """async([key,lead])=>{const o={...G.drill.n},s=[];while(!sig){step(1/240);for(let j=0;j<14;j++)await 0}const ti=sig.ti;while(now<ti-lead){step(1/240);for(let j=0;j<8;j++)await 0}pops=[];press(key);while(sig){step(1/240);for(let j=0;j<14;j++)await 0}const t=pops.map(p=>String(p.s)).join('|');return[Object.keys(o).filter(k=>G.drill.n[k]>o[k]).join(),t]}"""
    for key, lead, want, text in (('parry', .05, 'parry', 'before the hit'), ('parry', .2, 'hit', 'Too early, by'), ('dodge', .2, 'dodge', 'before the hit'), ('dodge', .1, 'dodge', 'before the hit')):
        r = ev(T, [key, lead]); assert r[0] == want and text in r[1], (key, lead, r)
    assert ev('speed') == .5, ev('[speed,G.drill.pace,react.on,G.on]'); pg.keyboard.press('ArrowUp'); assert ev('G.drill.pace') == .75, ev('G.drill.pace'); pg.keyboard.press('d'); assert ev('G.drill.k') == 1; ev('react.on=false'); pg.click('[data-dr="-1"]'); assert ev('G.drill.k') == 0; assert 'parried' in pg.inner_text('#bet'); ev('auto=true'); gone(); assert ev('speed') == 1
    # ---- the book: blanks, and nothing found in practice
    ev("()=>{META=ready({...freshMeta(),runs:0,known:{vesper:[1,0],bastion:[1,0]}});store.set('meta',META);toTitle()}"); assert ev('Object.keys(META.seen.f).length') == 0; pg.click('#mo')
    for t in ev('BTABS.map(t=>t[0])'): pg.click(f'[data-bt={t}]'); pic('book-' + t)
    pg.click('[data-bt=foes]'); assert pg.locator('#bdlg .tile.blank').count() == ev('FOELIST.length'); assert 'Clapper' not in pg.inner_text('#bb'); pg.click('#bkx')
    ev("()=>{newRun();RUN.teach=null;RUN.enc=['clapper','ringer'];enter(()=>toLevel())}"); pg.wait_for_function('G.on&&!loading', timeout=20000); assert ev('foundFoe("clapper")&&foundFoe("ringer")&&!foundFoe("cantor")'); ev("()=>{auto=false;afterFight(true)}"); pg.wait_for_timeout(300); assert ev("RUN.picks?RUN.picks.every(foundUp):true") and ev('Object.keys(META.seen.u).length') > 0; ev('()=>{auto=true;RUN=null;store.set("run",null);toTitle()}')
    # an old save counts what it must have met
    ev("()=>{const m={...freshMeta(),runs:3,mile:14,relics:['crack'],unl:['pause']};META=ready(m);store.set('meta',META)}"); assert ev("foundFoe('bell')&&foundFoe('cantor')&&!foundFoe('glazier')&&foundUp('third')&&foundUp('pause')&&!foundUp('refund')&&foundUp('crack')&&!foundUp('p:vb')")
    ev("()=>{for(const e of FOELIST)META.seen.f[e]=1;openBook('foes')}")
    for e in ev('FOELIST'):
        ev(f'()=>{{bi={e!r};drawBook()}}'); assert pg.locator('#bdlg .mv').count() >= ev(f'drillList({e!r}).length'); pic('foe-' + e.replace('*', '2')) if e in ('perennial', 'topiary', 'treble') else None
    for i in ev('ALL'): ev(f"()=>{{bt='heroes';bi={i!r};drawBook()}}"); assert pg.locator('#bdlg .brow').count() > 8; pic('hero-' + i) if i == 'ocellus' else None
    pg.keyboard.press('Escape'); assert ev("$('bdlg').open&&bi===null"), 'Escape goes one page back'; pg.keyboard.press('Escape'); assert not ev("$('bdlg').open")
    # ---- past runs
    ev("""()=>{newRun();RUN.teach=null;gain('hex');enlist('hex');RUN.lvl=9;RUN.relic='crack';RUN.ups={third:2,oak:1};RUN.dusk={v1:1};RUN.enc=['precentor'];RUN.log={turns:210,parry:41,dodge:30,perfect:6,hurt:1};RUN.rec={a:{'bell|Knell':500},h:{vesper:{d:9000,p:20,g:4},hex:{d:3000,p:5,g:9}},t:[1,2,3,4,5,6,7,8,9].map(l=>[l,l===9?0:90-l*5,'clapper']),end:['precentor','Downbeat','vesper']};toTitle;endRun(false)}"""); ev('toTitle()'); ev("openBook('runs')"); pic('runs'); assert pg.locator('.plist button').count() == 1; pg.click('.plist button'); t = pg.inner_text('#bdlg'); pic('run'); assert all(x in t for x in ('Ended on level 9', 'Who did what', 'Downbeat', '41 parries')), t; assert ev('RUN') is None
    ev("()=>{const l=LS.get(pastKey());l.push({...l[0],id:'old',recap:null,level:4});LS.set(pastKey(),l);bi=null;drawBook()}"); pg.click('[data-open=old]'); assert 'before full recaps' in pg.inner_text('#bdlg')
    assert not pg.errs, pg.errs; print('trials ok'); b.close()
