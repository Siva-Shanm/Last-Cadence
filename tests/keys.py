"""Every key, pressed for real: menus, targeting, picking an ally, ultimates, defending, the enemy window, the shop."""
from playwright.sync_api import sync_playwright
from harness import setup, HELP
with sync_playwright() as p:
    b, pg = setup(p, 1280, 720); ev = pg.evaluate; K = pg.keyboard.press; ev('()=>{fast=true;mute=true}'); ev(HELP)
    foc = lambda: ev("document.activeElement.id||JSON.stringify({...document.activeElement.dataset})")
    K('x'); assert foc() == 'mb'
    for k, want in (('s', 'mp'), ('ArrowDown', 'mc'), ('w', 'mp'), ('ArrowUp', 'mb'), ('w', 'ms'), ('s', 'mb')): K(k); assert foc() == want, (k, foc())
    # character window
    K('s'); K('s'); K('Enter'); assert ev("$('dlg').open"); K('d'); K('d'); K('Enter'); assert ev('who') in ('bastion', 'hex'), ev('who'); assert '"i"' in foc(), foc(); K('s'); K('Escape'); assert not ev("$('dlg').open")
    # practice fight, three foes
    ev("practiceTeam=['vesper','hex','tallow']"); pg.click('#mp'); pg.wait_for_function("G.on", timeout=20000); ev('auto=false')
    ev("()=>{G.on=false;fight({foes:['clapper','ringer','cantor'],intro:''});build()}"); ev('run(2)')
    def turn(who, n=40):
        for _ in range(n):
            if ev("!!pick"):
                if ev('G.active.id') == who: return
                K('q')
            ev("()=>{for(const i of IDS)G.h[i].hp=stat(G.h[i],'hp');for(const f of G.foes)f.hp=f.max}"); ev('run(.6)')
        raise AssertionError('no turn for ' + who)
    turn('hex'); ev('aim(G.foes[0])')
    for k, want in (('d', 1), ('ArrowRight', 2), ('d', 0), ('a', 2), ('ArrowLeft', 1), ('w', 0), ('s', 1)): K(k); assert ev('G.foes.indexOf(G.target)') == want, k
    ev('G.sp=3'); K('e'); assert ev('sel') and ev('!!pick'); i = ev('selI'); K('d'); assert ev('selI') != i; assert pg.inner_text('#btns .at kbd') == 'E'; pg.keyboard.press('q'); assert not ev('sel') and ev('!!pick') and ev('G.sp') == 3
    K('e'); K('a'); K('e'); assert not ev('!!pick') and ev('G.sp') == 2, 'skill with an ally chosen by key'
    turn('vesper'); ev("G.h.vesper.e=DEF.vesper.maxE"); K('1'); assert ev('G.h.vesper.e') < 50, '1 fires the first ultimate'; ev('run(4)')
    turn('vesper'); ev("G.h.tallow.e=DEF.tallow.maxE"); K('Shift+3'); assert ev('G.h.tallow.e') < 50, '3 works with Shift held'; ev('run(4)')
    # enemy window: pauses, moves by key, closes with I
    turn('vesper'); K('i'); assert ev("$('foe').open&&paused"); assert pg.locator('.mv').count() >= 2; t = ev('foes().indexOf(foeAt)'); K('d'); K('d') if foc() == 'ex' else None; K('Enter'); assert ev("$('foe').open"); K('i'); pg.wait_for_function("!$('foe').open&&!paused")
    pg.click('#inf'); assert ev("$('foe').open"); pg.click('#ex'); pg.wait_for_function('!paused')
    # defending
    for key, want in (('f', 'dodge'), (' ', 'parry'), ('d', None), ('Shift', None), ('q', None)):
        ev("()=>{react.on=true;react.tg=[];react.press=null;react.lock=0}"); K(key); got = ev('react.press&&react.press.k'); assert got == want, (key, got)
        if key == 'f': K('i'); assert not ev("$('foe').open"), 'no pausing mid-defence'
    ev("react.on=false"); ev("auto=true"); pg.click('#quit')
    # the shop, keyboard only
    ev("()=>{newRun();RUN.lvl=5;RUN.team.push('hex');RUN.own.hex=[1,0];RUN.hp.hex=900;RUN.coins=300;$('menu').hidden=true;openCamp(9);RUN.join=null;showCamp()}"); pg.wait_for_timeout(200)
    K('s'); assert 'pick' in foc(), foc(); K('s'); K('Enter'); assert ev('RUN.picks===null'); assert foc() != '{}', 'focus kept after a pick'
    seen = set()
    for k in 'dddddddwwwwaaaaaaaaasssssddddddssss': K(k); seen.add(foc())
    assert 'cgo' in seen and any('buy' in s for s in seen) and any('who' in s for s in seen), seen
    assert not pg.errs, pg.errs; print('keys ok'); b.close()
