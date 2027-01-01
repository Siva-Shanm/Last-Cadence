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
    ev("practiceTeam=['vesper','hex','tallow']"); pg.click('#mp'); pg.click('[data-tv=boss]'); pg.click('[data-go=boss]'); pg.mouse.move(640, 300); pg.wait_for_function("G.on", timeout=20000); ev('auto=false')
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
    ev("react.on=false"); ev("auto=true"); (pg.click('#opt'), pg.click('#quit'))
    # Maul: charge with E, take it back with Escape, or with the button
    ev("practiceTeam=['maul','hex','vigil']"); pg.click('#mp'); pg.click('[data-tv=boss]'); pg.click('[data-go=boss]'); pg.mouse.move(640, 300); pg.wait_for_function("G.on", timeout=20000); ev('auto=false'); ev("()=>{G.on=false;fight({foes:['clapper','ringer','cantor'],intro:''});build()}"); ev('run(2)')
    turn('maul'); ev('()=>{G.sp=4;ui()}'); K('e'); ev('run(.4)'); K('e'); ev('run(.4)'); assert ev('[G.sp,G.h.maul.ch]') == [2, 2]; assert pg.locator('#sp i').count() == 8
    K('Escape'); ev('run(.3)'); assert ev('[G.sp,G.h.maul.ch]') == [4, 0]; K('e'); ev('run(.4)'); pg.eval_on_selector('[data-m=undo]', 'b=>b.click()'); ev('run(.3)'); assert ev('[G.sp,G.h.maul.ch,G.active.id]') == [4, 0, 'maul']
    # the turn order follows the ally being picked, and an ultimate waiting to go off is in it
    turn('hex'); ev('()=>{G.sp=4;for(const u of units())if(u!==G.active)u.dist=9000;G.h.maul.dist=9900;ui()}'); was = pg.inner_html('#order'); K('e'); assert pg.inner_html('#order') != was and pg.locator('#order .mu1').count() == 1, 'preview'; K('q'); assert pg.inner_html('#order') == was
    ev("()=>{G.h.vigil.e=999;ultQ.push(G.h.vigil);ui()}"); assert pg.locator('#order .ul').count() == 1, 'queued ultimate shown'; ev("()=>{ultQ=[];ui()}"); ev('auto=true'); (pg.click('#opt'), pg.click('#quit'))
    # the shop, keyboard only
    ev("()=>{newRun();RUN.lvl=5;RUN.team.push('hex');RUN.own.hex=[1,0];RUN.hp.hex=900;RUN.coins=300;$('menu').hidden=true;openCamp(9);RUN.join=null;showCamp()}"); pg.wait_for_timeout(200)
    # a Duskmark first: arrows and Enter, and Escape does not skip it
    assert foc() == '{"omen":"0"}', foc(); K('Escape'); K('d'); assert foc() == '{"omen":"1"}', foc(); K('Enter'); pg.wait_for_timeout(200); assert ev('duskHave().length') == 1 and not ev("$('chest').open")
    assert foc() == '{"pick":"0"}', 'the first gift is picked out already: ' + foc(); K('s'); assert 'pick' in foc(), foc(); K('s'); K('Enter'); assert ev('RUN.picks===null'); assert foc() != '{}', 'focus kept after a pick'
    seen = set()
    for k in 'dddddddwwwwaaaaaaaaasssssddddddssss': K(k); seen.add(foc())
    assert 'cgo' in seen and any('buy' in s for s in seen) and any('who' in s for s in seen), seen
    # along the shelf item by item, both ways, then buying someone: Not now first, then Buy
    ev("()=>{RUN.coins=500;RUN.stock=[...RUN.stock.slice(0,2),ware.recruit('tallow',1),ware.boost('draught'),ware.boost('broth'),ware.up('shell',1)];paintCamp();focusOn(document.querySelector('[data-buy=\"0\"]'))}")
    for i in (1, 2, 3, 4, 5): K('d'); assert foc() == '{"buy":"%d"}' % i, (i, foc())
    for i in (4, 3, 2): K('a'); assert foc() == '{"buy":"%d"}' % i, (i, foc())
    K('Enter'); assert foc() == 'chbuy', foc(); K('d'); assert foc() == 'chok'; K('Enter'); assert ev("!$('chest').open&&RUN.coins===500"); assert foc() == '{"buy":"2"}', foc()
    K('Enter'); K('Enter'); assert ev('!!RUN.own.tallow&&RUN.coins<500'); assert 'out' in foc(), foc(); K('Enter'); assert ev("!$('chest').open&&RUN.team.includes('tallow')&&RUN.team.length===3")
    # two people want to join
    ev("()=>{newRun();RUN.teach=null;RUN.lvl=2;openCamp(9);RUN.join=['vigil','maul'];showCamp()}"); assert foc() == '{"meet":"vigil"}', foc(); K('d'); x = foc(); K('Enter'); assert foc() == 'chjoin', (x, foc()); K('d'); K('Enter'); assert 'meet' in foc(); K('d'); K('Enter'); K('Enter'); assert ev('RUN.team.join()') == 'vesper,bastion,maul'; assert 'pick' in foc(), foc()
    assert not pg.errs, pg.errs; print('keys ok'); b.close()
