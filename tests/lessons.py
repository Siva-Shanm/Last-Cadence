"""Plays the first three levels as a new player would, following only what the lessons say. Then the ways out: skip, reload, replay."""
import json, sys
from playwright.sync_api import sync_playwright
from harness import setup, HELP

# good: does what the box says, on time. bad: never manages the slow-motion ones.
BOT = """async(good)=>{const seen=[],hurt=[];let title='',drills=0;const h0=hurt_;
 for(let i=0;i<60*400&&G.on;i++){step(1/60);for(let k=0;k<8;k++)await 0;
  const c=$('coach');if(!c.hidden){const t=c.querySelector('b').textContent;if(t!==title){title=t;seen.push(t)}}else title='';
  if(nextFn){coachNext(true);continue}
  if(react.on){const d=coach.drill,ti=react.press;
   if(d){if(d.mode==='stop'){if(hold){const wrong=d.k==='dodge'?'parry':'dodge',t=now;press(wrong);step(1);if(!hold||now!==t)throw Error('the wrong key got through');press(d.k);if(hold)throw Error('the right key did nothing');drills++}else if(sig&&coach.press('parry'))throw Error('pressing early got through')}
     else if(good&&sig&&now>=sig.ti-(d.k==='dodge'?.1:.05)&&now<sig.ti){press(d.k);drills++}}
   else if(good&&sig&&now>=sig.ti-.05&&now<sig.ti&&now>react.lock)press(sig.type===1?'dodge':'parry')}
  else if(pick&&!hold){const u=G.active;if(want==='ult')ult(u.id);else if(want==='info'){openFoes();if(!$('foe').open)throw Error('enemy window did not open');$('foe').close();paused=false}
   else if(want==='skill'){act('basic');if(!pick)throw Error('basic got through a skill lesson');act('skill',NEEDS(u)?allies(u)[0]:tgt())}
   else if(want==='basic')act('basic',tgt());
   else{const f=foes().sort((a,b)=>a.hp-b.hp)[0];G.target=f;if(G.sp>1&&!NEEDS(u))act('skill',f);else act('basic',f)}}}
 return{seen,drills,on:G.on,won:foes().length===0,teach:{...RUN.teach},hits:hurt_-h0}}"""

with sync_playwright() as p:
    b, pg = setup(p, 1357, 554)
    ev = pg.evaluate
    ev("()=>{fast=true;mute=true;window.hurt_=0;const o=hurt;hurt=(...a)=>{hurt_++;return o(...a)};let s=5;Math.random=()=>(s=s*16807%2147483647)/2147483647}"); ev(HELP)
    def level(n, good=True):
        ev("n=>{auto=false;if(!RUN||RUN.lvl!==n){RUN.lvl=n;route()}for(const i of RUN.team)delete RUN.hp[i];$('camp').hidden=true;document.body.classList.remove('camping','title');mode='battle';practice=false;fast=true;runFight()}", n)
        r = ev(BOT, good); print(n, r['drills'], r['seen']); assert not r['on'], r; return r
    pg.keyboard.press('x'); ev("newRun()"); assert ev("!!RUN.teach")
    one = level(1); assert one['won'], one
    assert one['seen'][0] == 'Your turn' and {'Skills', 'Defending', 'Dodge', 'Now!', 'Parrying', 'Parry'} <= set(one['seen']), one
    # the lessons are part of the save
    ev("()=>{RUN.lvl=2;gain('hex');route()}"); saved = ev("JSON.parse(localStorage.getItem('lastcadence.run')).teach"); assert saved['basic'] == 1 and saved['white'] >= 2, saved
    two = level(2); assert two['won'] and {'Cadence', 'Elements', 'Ultimates', 'Counters'} <= set(two['seen']), two
    ev("()=>{RUN.lvl=3;gain('hex');enlist('hex');route()}"); assert 'cantor' in ev("RUN.enc.foes||RUN.enc")
    three = level(3); assert {'Know your enemy', 'Helping an ally', 'Red means dodge'} <= set(three['seen']), three
    for r in (one, two, three): assert 3 <= len({x for x in r['seen'] if x not in ('Now!', 'Dodge', 'Parry')}) <= 6, r['seen']
    assert three['teach']['red'] >= 1 and 'falter' in three['teach']
    # gold is taught at the Bellwarden
    ev("()=>{RUN.lvl=15;route();G.foes=[]}")
    ev("()=>{auto=false;mode='battle';runFight();window.done=0}"); ev("run(1.6)"); ev("()=>{RUN.teach={basic:1,skill:1,falter:1,cadence:1,elements:1,ult:1,look:1,ally:1,sig:1,par:1,white:9,red:9,combo:1};coach.foe([[1,1,1,2]]).then(()=>window.done=1)}")
    assert pg.inner_text('#coach b') == 'Gold means parry' and ev('hold') is True
    pg.wait_for_timeout(500); pg.keyboard.press('Enter'); pg.wait_for_function('window.done===1'); assert not ev('hold')
    # someone who misses every slow one takes no damage from those hits, and the fight still ends
    ev("()=>{G.on=false;META=freshMeta();newRun();window.free_=0;const o=coach.result;coach.result=r=>{const v=o(r);if(v)free_++;return v}}")
    bad = level(1, False); assert ev('free_') > 0; assert ev('free_') <= 9, ev('free_'); print('missed and free:', ev('free_'))
    # skipping, with a real click: nothing more is taught, now or in a later run
    ev("()=>{G.on=false;META=freshMeta();newRun();mode='battle';runFight()}"); ev('run(1.6)'); ev('run(8)') if not ev('!!pick') else 0
    pg.wait_for_selector('#cskip'); pg.click('#cskip'); assert ev("[RUN.teach,hold,speed,$('coach').hidden]") == [None, False, 1, True]
    ev("newRun()"); assert ev('RUN.teach') is None
    # and asking for them again in How to play, for one run
    ev("()=>{G.on=false;META.runs=2;toTitle();$('mh').onclick()}"); assert pg.is_visible('#hw .wheel'); pg.click('#hl'); assert ev('META.teach') == 1 and 'on' in pg.inner_text('#hl'); pg.click('#hx')
    ev("newRun()"); assert ev('!!RUN.teach') and not ev('META.teach'); ev("newRun()"); assert ev('RUN.teach') is None
    # practice never teaches
    ev("()=>{RUN.teach={};practice=true;G.on=true}"); assert ev('teaching()') is False
    assert not pg.errs, pg.errs; print('lessons ok'); b.close()
