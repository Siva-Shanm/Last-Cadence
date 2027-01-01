"""Changing keys, a fake controller, text and signal size."""
from playwright.sync_api import sync_playwright
from harness import setup, HELP
PAD = """()=>{const mk=()=>({pressed:false,value:0});window.PAD={id:'Xbox Wireless Controller (STANDARD GAMEPAD)',mapping:'standard',connected:true,axes:[0,0,0,0],buttons:Array.from({length:17},mk)};let on=true;Object.defineProperty(navigator,'getGamepads',{configurable:true,value:()=>on?[PAD]:[null]});window.unplug=()=>on=false;
 window.T0=1e6;window.padHit=i=>{PAD.buttons[i].pressed=true;padPoll(T0+=50);PAD.buttons[i].pressed=false;padPoll(T0+=50)};window.stick=(x,y)=>{PAD.axes[0]=x;PAD.axes[1]=y;padPoll(T0+=50);PAD.axes[0]=PAD.axes[1]=0;padPoll(T0+=50)};padPoll(T0)}"""
with sync_playwright() as p:
    b, pg = setup(p, 1280, 720); ev = pg.evaluate; ev('()=>{fast=true;mute=true;SET.keys=null}'); ev(HELP); K = pg.keyboard.press
    fight = "()=>{RUN=null;practice=true;IDS=['vesper','hex','tallow'];mode='battle';$('menu').hidden=true;document.body.classList.remove('title');fight({foes:['ringer','ringer'],intro:''});build();G.sp=4}"
    ev("()=>{META=ready({...freshMeta(),runs:1});store.set('meta',META);toTitle();wake();auto=true}")
    def turn():
        ev("()=>{G.h.vesper.dist=0}")
        for _ in range(30):
            if ev('!!pick'): return
            ev('run(.3)')
        raise AssertionError('no turn')
    # ---- by hand, in the settings
    pg.click('#mset') if pg.locator('#mset').count() else ev('openSet()'); pg.click('[data-stab=keys]')
    def put(a, key): pg.click(f'[data-bind={a}][data-pad="0"]'); K(key)
    was = ev("ult=>bound('skill',0)"); put('skill', 'z'); assert ev("actsOf('z').join()") == 'skill' and not ev("actsOf('e')").count('skill'), ev("actsOf('e')")
    put('basic', 'z'); assert ev("bound('basic',0)") == 'z' and ev("bound('skill',0)") == 'q', 'a taken key swaps'; assert pg.inner_text('.bnote')
    for k in ('w', 'ArrowLeft'): put('parry', k); assert ev("bound('parry',0)") == ' ', k + ' only ever moves'; ev('binding=null')
    put('parry', 'Escape'); assert ev("bound('parry',0)") == ' ' and ev("$('set').open&&!binding"), 'Escape backs out of it'
    put('confirm', 'g'); put('back', 'h'); assert ev("actsOf('g').includes('confirm')&&actsOf('h').includes('back')")
    K('h'); assert not ev("$('set').open"), 'the new back key closes windows'; assert ev("JSON.parse(localStorage.getItem('lastcadence.settings')).keys.k.basic") == 'z'
    # ---- the new keys in a fight, and on the buttons
    ev('auto=false'); ev(fight); turn(); assert 'Z' in pg.inner_text('#btns') and 'Q' in pg.inner_text('#btns'), pg.inner_text('#btns')
    K('e'); ev('run(.1)'); assert ev('!!pick'), 'the old key does nothing'; K('z'); ev('run(.1)'); assert ev('!pick'); ev("()=>{askFn=ask}")
    K('ArrowRight') ; K('Escape'); assert ev("$('set').open") or ev('G.busy'); ev("()=>{if($('set').open)$('set').close();unbindAll()}"); assert ev("bound('basic',0)==='q'&&bound('skill',0)") == was
    # ---- every action works with a key of its own
    for a in ev("Object.keys(ACTS)"): assert ev("a=>{const ok=bind(a,'j',0),r=actsOf('j').includes(a);unbindAll();return ok&&r}", a), a
    # ---- a controller, from the title into a fight and out again
    ev("()=>{G.on=false;toTitle();auto=false}"); ev(PAD); ev("byKey=true"); first = ev("document.activeElement.id"); ev('stick(0,1)'); now1 = ev('document.activeElement.id'); assert now1 and now1 != first, (first, now1)
    ev("focusOn($('mp'))"); ev('padHit(0)'); assert ev("$('tdlg').open"), 'A confirms'; ev('padHit(1)'); assert not ev("$('tdlg').open"), 'B goes back'
    ev(fight); turn(); t = ev("G.target.slot"); ev('stick(1,0)'); assert ev('G.target.slot') != t, 'the stick picks a target'
    kb = pg.inner_text('#btns'); assert ev("keyName('basic')") in kb and ev("keyName('basic')") != 'Q', kb
    i = ev("bound('basic',1)"); ev(f'padHit({i})'); ev('run(.05)'); assert ev('!pick'), 'the attack button attacks'
    ev("()=>{window.r1=null;foeTurn(G.foes[0]).then(()=>0)}"); ev("async()=>{while(!sig){step(1/240);for(let j=0;j<12;j++)await 0}const ti=sig.ti;while(now<ti-.05){step(1/240);for(let j=0;j<6;j++)await 0}window.n0p=G.log.parry;padHit(bound('parry',1));while(sig){step(1/240);for(let j=0;j<12;j++)await 0}}"); assert ev('G.log.parry') == ev('n0p') + 1, 'the controller parries'
    ev("()=>{fightId++;reset({foes:['ringer'],intro:''});G.on=true}"); ev(f"padHit({ev('bound(\"menu\",1)')})"); assert ev("$('set').open"); pg.click('[data-stab=keys]')
    pg.click('[data-bind=dodge][data-pad="1"]'); ev('padHit(10)'); assert ev("bound('dodge',1)") == 10; ev("()=>{binding=null;stab='gen';unbindAll();$('set').close()}")
    pg.wait_for_function('!paused'); ev("unplug()"); ev('padPoll(T0+=50)'); assert ev("$('set').open"), ev('[padNow,mode,G.on,paused,react.on,loading]'); ev("$('set').close()"); assert ev("keyName('basic')") == 'Q'
    for kind, name in (('DualSense Wireless Controller', 'ps'), ('Pro Controller (Vendor: 057e)', 'nin')):
        ev(PAD); ev('id=>{padNow=false;PAD.id=id;padPoll(T0+=50);usedPad(true)}', kind); assert ev('padKind') == name; assert ev("keyName('confirm')") != 'Q'; ev('()=>{unplug();padPoll(T0+=50);if($("set").open)$("set").close()}')
    # ---- sizes
    ev("()=>{G.on=false;toTitle();stab='gen';openSet()}"); z = ev("parseFloat(getComputedStyle($('set').querySelector('.opt b')).fontSize)"); pg.click('[data-set=text] >> nth=0') if False else None
    ev("()=>{const l=[...$('set').querySelectorAll('[data-set=text]')];l[l.length-1].click()}"); assert ev("parseFloat(getComputedStyle($('set').querySelector('.opt b')).fontSize)") > z * 1.2, 'text grows'
    ev("()=>{const l=[...$('set').querySelectorAll('[data-set=sig]')];l[l.length-1].click()}"); assert ev('SET.sig') == 1.6 and ev("JSON.parse(localStorage.getItem('lastcadence.settings')).text") == 1.25
    assert not pg.errs, pg.errs; print('controls ok'); b.close()
