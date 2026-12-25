"""Clicks through a whole first run, with a reload and a leave on the way, then the second-run budget and a loss."""
from playwright.sync_api import sync_playwright
from harness import setup, HELP
with sync_playwright() as p:
    b, pg = setup(p, 960, 600)
    ev = pg.evaluate
    def fast(): ev("()=>{fast=true;mute=true}"); ev(HELP)
    def fight(win=True):
        pg.wait_for_function("G.on&&mode==='battle'", timeout=20000); ev('auto=false')
        ev("w=>{if(w){for(const f of G.foes){f.hp=1;f.dist=1e6}}else for(const i of IDS){G.h[i].hp=1;G.h[i].dist=1e6;G.h[i].shield=0}}", win)
        for _ in range(60):
            if not ev('G.on'): break
            if pg.is_visible('#cskip'): pg.click('#cskip')  # lessons.py plays them
            if ev('!!pick'): pg.keyboard.press('ArrowRight'); pg.keyboard.press('q')
            ev('run(1.5)')
        ev('run(2.5)'); assert not ev('G.on'), 'fight never ended'; ev('auto=true')
    fast(); pg.keyboard.press('Enter'); assert not pg.is_visible('#mr'); pg.click('#mb')
    seen = set(); recruits = 0
    for lvl in range(1, 16):
        pg.wait_for_function("RUN&&RUN.phase==='fight'&&G.on", timeout=20000)
        assert ev('RUN.lvl') == lvl, (ev('RUN.lvl'), lvl)
        assert ev('IDS.length') == (2 if lvl < 3 else 3), f'team size at {lvl}'
        seen.update(ev('G.foes.map(f=>f.id)'))
        if lvl == 4:  # leave in the middle of a fight, then continue the same level
            pg.click('#quit'); pg.wait_for_timeout(100); assert pg.inner_text('#mr') == 'Continue, level 4'; pg.click('#mr')
        fight()
        if lvl == 15: break
        pg.wait_for_selector('#cgo')
        if lvl == 6:  # reload in the shop: same stock, same coins
            was = ev('JSON.stringify([RUN.stock,RUN.picks,RUN.coins,RUN.hp,RUN.team])'); pg.reload(); pg.wait_for_function('!loading', timeout=60000); fast()
            pg.keyboard.press('Enter'); pg.click('#mr'); pg.wait_for_selector('#cgo'); assert ev('JSON.stringify([RUN.stock,RUN.picks,RUN.coins,RUN.hp,RUN.team])') == was
        assert pg.is_disabled('#cgo')
        if pg.query_selector('[data-join]'): assert lvl == 2; pg.click('[data-join]')
        pg.click('[data-pick="0"]')
        if lvl % 5 == 0: ev('RUN.coins=999;paintCamp()')
        for k in range(ev('RUN.stock.length')):
            pg.wait_for_function("!$('chest').open")
            if not pg.is_enabled(f'[data-buy="{k}"]'): continue
            kind = ev(f'RUN.stock[{k}].k'); pg.click(f'[data-buy="{k}"]')
            if kind == 'chest':
                pg.wait_for_selector('#chok'); pg.click('#cheq' if pg.query_selector('#cheq') else '#chok')
            if kind == 'recruit':
                recruits += 1; pg.click('[data-out="hex"]' if pg.query_selector('[data-out="hex"]') else '#chok')
            assert ev(f'RUN.stock[{k}].sold') == 1 and ev('RUN.coins') >= 0
        pg.wait_for_function("!$('chest').open"); pg.click('#cgo')
    pg.wait_for_selector('#over:not([hidden])'); assert pg.inner_text('#ot') == 'The bell is silent'
    assert seen == {'clapper', 'ringer', 'cantor', 'treble', 'tenor', 'precentor', 'bell'}, seen; assert recruits == 1
    assert ev("[META.runs,META.wins,localStorage.getItem('lastcadence.run')]") == [1, 1, None]
    pg.click('#go'); pg.wait_for_selector('#start:not([hidden])')
    # budget: Hex and Vesper with their dearest weapons do not fit in hard mode
    assert len(pg.query_selector_all('.pick')) == 4
    ev("draft={sel:[['hex',0],['vesper',0]],hard:true};paintStart()"); assert pg.is_disabled('#sgo')
    pg.click('#shard'); assert not pg.is_disabled('#sgo'); pg.click('#shard')
    ev("draft={sel:[['tallow',0],['bastion',0]],hard:true};paintStart()"); pg.click('#sgo')
    pg.wait_for_function("G.on&&mode==='battle'", timeout=20000); assert ev("[RUN.hard,IDS.join()]") == [True, 'tallow,bastion'] and ev('diff.atk') > 1
    fight(False); pg.wait_for_selector('#over:not([hidden])'); assert pg.inner_text('#ot') == 'The bell tolls on' and ev('RUN') is None
    pg.click('#gt'); assert pg.is_visible('#mb') and not pg.is_visible('#mr')
    pg.click('#mc'); pg.click('[data-i=tallow]'); pg.click('[data-out=hex]'); pg.click('[data-t=Weapon]'); pg.click('[data-w="1"]'); pg.click('#dx'); pg.click('#mp'); pg.wait_for_function("G.on", timeout=20000)
    assert ev("[IDS.join(),gear.tallow,practice]") == ['vesper,bastion,tallow', 1, True]
    assert not pg.errs, pg.errs; print('run flow ok'); b.close()
