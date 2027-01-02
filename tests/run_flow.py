"""Clicks through a whole first run, with a reload and a leave on the way."""
from playwright.sync_api import sync_playwright
from harness import setup, HELP
with sync_playwright() as p:
    b, pg = setup(p, 700, 420); pg.evaluate('grand=true')
    ev = pg.evaluate
    def fast(): ev("()=>{fast=true;mute=true}"); ev(HELP); ev('auto=true;META.gold=1')
    def fight(win=True):
        pg.wait_for_function("G.on&&mode==='battle'", timeout=20000); ev('auto=false')
        ev("w=>{if(w){for(const f of G.foes){f.hp=1;f.dist=1e6}}else for(const i of IDS){G.h[i].hp=1;G.h[i].dist=1e6;G.h[i].shield=0}}", win)
        for _ in range(60):
            if not ev('G.on'): break
            if pg.is_visible('#cskip'): pg.click('#cskip')  # lessons.py plays them
            if ev('!!pick'): pg.keyboard.press('ArrowRight'); pg.keyboard.press('q')
            ev('run(1.5)')
        ev('run(2.5)'); assert not ev('G.on'), 'fight never ended'; ev('auto=true')
    fast(); pg.keyboard.press('Enter'); assert not pg.is_visible('#mr'); pg.click('#mb'); pg.wait_for_selector('#hello[open]'); assert 'Recommended' in pg.inner_text('#hello') and 'everything is gone' in pg.inner_text('#hello'); pg.click('[data-go=guest]')
    def duskmark():  # after an elite: a pop-up that cannot be waved away
        pg.wait_for_selector('[data-omen]'); pg.keyboard.press('Escape'); pg.wait_for_timeout(60); assert pg.locator('[data-omen]').count() == 2; n = ev('duskHave().length'); pg.click('[data-omen="1"]'); pg.wait_for_function("!$('chest').open"); assert ev('duskHave().length') == n + 1
    def cross():  # two roads: the first time back to the shop, and a reload
        roads[0] += 1; k = roads[0]
        if k == 1:
            was = pg.inner_text('#to'); assert pg.locator('#to .road').count() == 2 and 'Harder' in was; pg.click('[data-o=shop]'); pg.wait_for_selector('#cgo:not([disabled])'); pg.click('#cgo'); pg.wait_for_selector('.road')
            pg.reload(); pg.wait_for_function('!loading', timeout=20000); fast(); pg.keyboard.press('Enter'); pg.click('#mr'); pg.wait_for_selector('.road'); assert pg.inner_text('#to') == was
        want = ev('k=>RUN.roads[k].e', k % 2); pg.click(f'[data-o="{k % 2}"]'); pg.wait_for_function("RUN.phase!=='cross'&&!loading"); assert ev('RUN.enc') == want or ev("RUN.phase==='tale'"), (want, ev('RUN.enc'))
    roads = [0]; seen = set(); recruits = tales = bets = 0
    for lvl in range(1, 14):
        pg.wait_for_function("RUN&&RUN.phase==='fight'&&G.on", timeout=20000)
        assert ev('RUN.lvl') == lvl, (ev('RUN.lvl'), lvl)
        assert ev('IDS.length') == (2 if lvl < 3 else 3), f'team size at {lvl}'
        seen.update(ev('G.foes.map(f=>f.id)'))
        if lvl == 4:  # leave in the middle of a fight, then continue the same level
            ev("async()=>{for(let i=0;i<4000&&!pick;i++)await real(5);G.foes[0].hp-=77}"); ev('midSave(G.active)'); was = ev('[G.foes.map(f=>f.hp),G.sp,G.active.id]')
            pg.click('#opt'); pg.click('#quit'); pg.wait_for_timeout(100); assert pg.inner_text('#mr') == 'Continue, level 4'; pg.click('#mr')
            pg.wait_for_function('G.on&&!!pick', timeout=20000); assert ev('[G.foes.map(f=>f.hp),G.sp,G.active.id]') == was, (was, ev('[G.foes.map(f=>f.hp),G.sp,G.active.id]'))
            # and a restart, which is counted
            pg.keyboard.press('Escape'); assert ev("$('set').open"), 'Escape opens the menu'; pg.click('#again'); assert 'Sure' in pg.inner_text('#again'); pg.click('#again'); pg.wait_for_function('G.on&&G.foes.every(f=>f.hp===f.max)', timeout=20000); assert ev('triesLeft()') == 1
        fight()
        if lvl == 13: break
        pg.wait_for_selector('#cgo')
        if lvl == 6:  # reload in the shop: same stock, same coins
            was = ev('JSON.stringify([RUN.stock,RUN.picks,RUN.coins,RUN.hp,RUN.team])'); pg.reload(); pg.wait_for_function('!loading', timeout=20000); fast()
            pg.keyboard.press('Enter'); pg.click('#mr'); pg.wait_for_selector('#cgo'); assert ev('JSON.stringify([RUN.stock,RUN.picks,RUN.coins,RUN.hp,RUN.team])') == was
        if lvl == 2:  # Hex joins in a pop-up that says what they do; put off once, then taken
            pg.wait_for_selector('#chjoin'); assert 'New character' in pg.inner_text('#chest') and 'Hex' in pg.inner_text('#chest h2') and 'act right away' in pg.inner_text('#chest'); pg.click('#chok'); assert ev('RUN.join.length') == 1
            assert pg.is_disabled('#cgo'); pg.click('[data-join]'); pg.click('#chjoin'); assert ev('RUN.join===null&&RUN.team.length===3')
        else: assert not ev('RUN.join')
        if lvl in (5, 9): duskmark()
        assert pg.is_disabled('#cgo')
        pg.click('[data-pick="0"]')
        if lvl in (5, 9): ev('RUN.coins=999;paintCamp()')
        for k in range(ev('RUN.stock.length')):
            pg.wait_for_function("!$('chest').open")
            if not pg.is_enabled(f'[data-buy="{k}"]'): continue
            kind = ev(f'RUN.stock[{k}].k')
            if kind == 'recruit' and ev(f'RUN.coins<RUN.stock[{k}].p'): continue
            pg.click(f'[data-buy="{k}"]')
            if kind == 'chest':
                pg.click('[data-loot="0"]'); pg.wait_for_selector('#chok'); pg.click('#cheq' if pg.query_selector('#cheq') else '#chok')
            if kind == 'recruit':
                was = ev('RUN.coins'); assert 'New character' in pg.inner_text('#chest'); pg.click('#chok'); assert ev('RUN.coins') == was and not ev(f'RUN.stock[{k}].sold'), 'Not now costs nothing'
                recruits += 1; pg.click(f'[data-buy="{k}"]'); pg.click('#chbuy'); pg.click('[data-out="hex"]' if pg.query_selector('[data-out="hex"]') else '#chok')
            assert ev(f'RUN.stock[{k}].sold') == 1 and ev('RUN.coins') >= 0
        pg.wait_for_function("!$('chest').open")
        if pg.query_selector('[data-bet]:not([disabled])') and bets < 2:
            bets += 1; pg.click('[data-bet]'); assert ev('RUN.bet'); was = ev('RUN.coins')
        else: was = None
        pg.click('#cgo'); pg.wait_for_function("mode==='tale'||mode==='battle'")
        if ev("RUN.phase==='cross'"): cross()
        if was: assert ev('RUN.coins') == was - 25
        if ev("mode==='tale'"):
            tales += 1
            if tales == 1:  # reload on the landing: same event, same choices
                was = pg.inner_text('#tbox'); pg.reload(); pg.wait_for_function('!loading', timeout=20000); fast(); pg.keyboard.press('Enter'); pg.click('#mr'); pg.wait_for_selector('#tale:not([hidden])'); pg.wait_for_timeout(100); assert pg.inner_text('#tbox') == was
            if tales == 2: pg.keyboard.press('ArrowDown'); pg.click('[data-o=walk]')
            else:
                pg.click('[data-o="0"]'); assert ev('!!RUN.tale.out'); ev('RUN.away=null'); pg.click('[data-o=on]')
    assert tales == 3 and bets == 2, (tales, bets)
    # the boss's reward: survives a reload, then a relic and Ode, then the best shop
    pg.wait_for_selector('#tale:not([hidden])'); assert pg.locator('#to .up').count() == 3; assert ev('[META.runs,META.wins]') == [0, 1]
    pg.reload(); pg.wait_for_function('!loading', timeout=20000); fast(); pg.keyboard.press('Enter'); assert pg.inner_text('#mr') == 'Collect your reward'; pg.click('#mr'); pg.wait_for_selector('#to .up')
    pg.click('#to .up >> nth=1'); assert 'Ode' in pg.inner_text('#tt'); pg.click('[data-o=end]')
    pg.wait_for_selector('#cgo'); assert ev('RUN.lvl===13&&!!RUN.own.ode&&!!RUN.relic'); pg.click('[data-pick="0"]'); assert 'top door' in pg.inner_text('#cgo'); pg.click('#cgo')
    # the two ways: back out once, survive a reload, then the wild one
    pg.wait_for_selector('[data-o=shop]'); pg.click('[data-o=shop]'); pg.wait_for_selector('#cgo:not([disabled])'); pg.click('#cgo'); pg.wait_for_selector('[data-o=shop]')
    pg.reload(); pg.wait_for_function('!loading', timeout=20000); fast(); pg.keyboard.press('Enter'); pg.click('#mr'); pg.wait_for_selector('[data-o="1"]'); pg.click('[data-o="1"]')
    lvl = 14
    while True:
        pg.wait_for_function("RUN&&RUN.phase==='fight'&&G.on", timeout=20000); lvl = ev('RUN.lvl'); assert ev('place') == 1 and ev('RUN.path') == 1; seen.update(ev('G.foes.map(f=>f.id)')); fight()
        if lvl == 25: break
        pg.wait_for_selector('#cgo'); assert pg.inner_text('#cline'); assert pg.locator('#cpick [data-pick]').count() in (4, 5, 6), (lvl, ev('[RUN.picks,RUN.relic,RUN.path,RUN.phase]'))
        if lvl in (17, 21): duskmark()
        pg.click('[data-pick="0"]'); pg.wait_for_function("!$('chest').open"); pg.click('#cgo'); pg.wait_for_function("mode==='tale'||mode==='battle'")
        if ev("RUN.phase==='cross'"): cross()
        if ev("mode==='tale'"): pg.click('[data-o="0"]'); pg.click('[data-o=on]')
    pg.wait_for_selector('#to .up'); pg.click('#to .up >> nth=0'); pg.wait_for_function("RUN.prize.step==='swap'"); pg.click('#to .up >> nth=0'); pg.click('[data-o=end]')
    # down to the platforms: no two ways, a free pick after every second fight, and the last boss
    pg.wait_for_selector('#cgo'); assert ev('RUN.lvl') == 25; pg.click('[data-pick="0"]'); pg.wait_for_function("!$('chest').open"); assert 'stairs' in pg.inner_text('#cgo'); pg.click('#cgo'); pg.wait_for_function("mode==='tale'||mode==='battle'")
    if ev("mode==='tale'"): pg.click('[data-o="0"]'); pg.click('[data-o=on]')
    picks = []
    while True:
        pg.wait_for_function("RUN&&RUN.phase==='fight'&&G.on", timeout=20000); lvl = ev('RUN.lvl'); assert ev('place') == 2; seen.update(ev('G.foes.map(f=>f.id)'))
        if lvl == 27: pg.reload(); pg.wait_for_function('!loading', timeout=20000); fast(); pg.keyboard.press('Enter'); pg.click('#mr'); pg.wait_for_function('G.on', timeout=20000); assert ev('RUN.lvl') == 27 and ev('place') == 2
        fight()
        if lvl == 35: break
        pg.wait_for_selector('#cgo'); assert pg.inner_text('#cline')
        if lvl in (29, 32): duskmark()
        if pg.locator('#cpick [data-pick]').count(): picks.append(lvl); assert pg.is_disabled('#cgo'); pg.click('[data-pick="0"]'); pg.wait_for_function("!$('chest').open")
        pg.click('#cgo'); pg.wait_for_function("mode==='tale'||mode==='battle'")
        if ev("RUN.phase==='cross'"): cross()
        if ev("mode==='tale'"): pg.click('[data-o="0"]'); pg.click('[data-o=on]')
    assert picks == [l for l in range(26, 35) if ev('l=>hasPick(l)', l)] and 4 <= len(picks) <= 6, picks
    pg.wait_for_selector('#to .up'); pg.click('#to .up >> nth=0'); pg.click('[data-o=end]')
    pg.wait_for_selector('#over:not([hidden])'); assert pg.inner_text('#ot') == 'The hour moves on' and 'sparks' in pg.inner_text('#oq'); assert pg.is_visible('#osv')
    for a, z in (('treble', 'founder'), ('precentor', 'winder'), ('topiary', 'vivarium'), ('headgardener', 'orchid')): assert (a in seen) != (z in seen), seen
    assert seen >= {'clapper', 'ringer', 'cantor', 'bell', 'shearbill', 'douser', 'glazier', 'perennial', 'hare', 'duskwyrm'}, seen; assert recruits >= 1 and roads[0] > 12
    assert pg.is_visible('#rec') and pg.locator('#rec .rh').count() >= 3 and pg.locator('#rec svg').count() == 1
    assert ev('META.relics.length') == 3 and ev('!!META.known.ode') and ev('META.unl.length') == 2 and ev('META.sparks') > 35 and ev('shards()') == 3 and ev('META.ach.bell&&META.ach.noon&&META.ach.end')
    assert ev("[META.runs,META.wins,META.full,localStorage.getItem('lastcadence.run')]") == [1, 1, 1, None]
    pg.click('#go'); pg.wait_for_selector('#start:not([hidden])')
    assert not pg.errs, pg.errs; print('run flow ok'); b.close()
