"""The start screen of a later run: budget, hard mode, a relic. Then a loss, and practice with a changed team."""
from playwright.sync_api import sync_playwright
from harness import setup, HELP
with sync_playwright() as p:
    b, pg = setup(p, 960, 600)
    ev = pg.evaluate
    def fast(): ev("()=>{fast=true;mute=true}"); ev(HELP); ev('auto=true')
    def fight(win=True):
        pg.wait_for_function("G.on&&mode==='battle'", timeout=20000); ev('auto=false')
        ev("w=>{if(w){for(const f of G.foes){f.hp=1;f.dist=1e6}}else for(const i of IDS){G.h[i].hp=1;G.h[i].dist=1e6;G.h[i].shield=0}}", win)
        for _ in range(60):
            if not ev('G.on'): break
            if pg.is_visible('#cskip'): pg.click('#cskip')  # lessons.py plays them
            if ev('!!pick'): pg.keyboard.press('ArrowRight'); pg.keyboard.press('q')
            ev('run(1.5)')
        ev('run(2.5)'); assert not ev('G.on'), 'fight never ended'; ev('auto=true')
    fast(); ev("()=>{META={...freshMeta(),runs:1,wins:1,best:13,mile:14,relics:['purse'],known:{vesper:[1,1],bastion:[1,1],hex:[1,1],tallow:[1,1]}};store.set('meta',META)}")
    pg.keyboard.press('Enter'); pg.click('#mb'); pg.wait_for_selector('#start:not([hidden])')
    # budget: Hex and Vesper with their dearest weapons do not fit in hard mode
    assert len(pg.query_selector_all('.pick')) == 5
    ev("draft={sel:[['hex',0],['vesper',0]],hard:true};paintStart()"); assert 'Hard' in pg.inner_text('#stext') and '50% harder' in pg.inner_text('#stext'); assert pg.is_disabled('#sgo')
    pg.click('#shard'); assert not pg.is_disabled('#sgo'); pg.click('#shard')
    ev("draft={sel:[['tallow',0],['bastion',0]],hard:true,relic:null};paintStart()"); pg.click('[data-r]'); assert '9 of 9' in pg.inner_text('#sbud'); ev('draft.hard=false;paintStart()'); assert not pg.is_disabled('#sgo'); pg.click('#sgo')
    pg.wait_for_function("G.on&&mode==='battle'", timeout=20000); assert ev("[!!RUN.relic,IDS.join()]") == [True, 'tallow,bastion']
    fight(False); pg.wait_for_selector('#over:not([hidden])'); assert pg.inner_text('#ot') == 'Everyone is down' and ev('RUN.lost') == 1
    # closing the page on that question uses the restart up, it does not give a free one
    pg.reload(); pg.wait_for_function('!loading', timeout=20000); fast(); pg.keyboard.press('Enter'); pg.click('#mr'); pg.wait_for_function('G.on', timeout=20000); assert ev('triesLeft()') == 1
    fight(False); pg.wait_for_selector('#over:not([hidden])'); pg.click('#go'); pg.wait_for_function('G.on', timeout=20000); assert ev('[triesLeft(),RUN.lvl,G.foes.every(f=>f.hp===f.max)]') == [0, 1, True]
    fight(False); pg.wait_for_selector('#over:not([hidden])'); assert pg.inner_text('#ot') == 'The evening goes on' and ev('RUN') is None
    pg.click('#gt'); assert pg.is_visible('#mb') and not pg.is_visible('#mr')
    pg.click('#mc'); pg.click('[data-i=tallow]'); pg.click('[data-out=hex]'); pg.click('[data-t=Weapon]'); pg.click('[data-w="1"]'); pg.click('#dx'); pg.click('#mp'); pg.click('[data-tv=boss]'); pg.click('[data-go=boss]'); pg.wait_for_function("G.on", timeout=20000)
    assert ev("[IDS.join(),gear.tallow,practice]") == ['vesper,bastion,tallow', 1, True]
    assert not pg.errs, pg.errs; print('replay ok'); b.close()
