"""Plays through title, win, restart, loss and phone layout."""
from playwright.sync_api import sync_playwright
from harness import setup, HELP
with sync_playwright() as p:
    b,pg=setup(p,1280,720); pg.wait_for_timeout(600); pg.keyboard.press('Enter'); pg.click('#mc'); pg.wait_for_timeout(400); pg.screenshot(path='characters.png'); pg.click('#dx'); pg.click('#mp'); pg.click('[data-tv=boss]'); pg.click('[data-go=boss]'); pg.wait_for_function("G.on",timeout=90000); pg.evaluate(HELP)
    adv=lambda s:pg.evaluate(f"run({s})")
    adv(1.6); pg.evaluate("G.boss.hp=5")
    for i in range(6): pg.keyboard.press('q'); adv(3)
    pg.wait_for_timeout(600); pg.evaluate("shot()"); assert pg.inner_text('#ot')=='The hour moves on' and not pg.evaluate("G.on"); pg.screenshot(path='win.png')
    pg.click('#go'); pg.wait_for_function("G.on",timeout=90000); adv(1.6); assert pg.evaluate("G.boss.hp==10000&&!!pick")
    pg.evaluate("for(const i of IDS)G.h[i].hp=1")
    for i in range(20):
        if not pg.evaluate("G.on"): break
        pg.keyboard.press('q'); adv(4)
    adv(1.5); assert pg.inner_text('#ot')=='The evening goes on'; pg.click('#gt'); pg.evaluate("auto=true"); pg.wait_for_timeout(500); assert pg.is_visible('#mb'); 
    pg.evaluate("auto=false"); pg.set_viewport_size({'width':390,'height':844}); pg.evaluate("auto=true"); pg.click('#mp'); pg.click('[data-tv=boss]'); pg.click('[data-go=boss]'); pg.wait_for_function("G.on",timeout=90000); pg.evaluate("auto=false"); pg.evaluate(HELP); pg.wait_for_timeout(600); adv(1.6); pg.evaluate("shot()"); pg.screenshot(path='phone.png'); assert not pg.errs,pg.errs; print('flow ok'); b.close()
