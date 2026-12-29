"""Screenshots of the run screens and fights. usage: shots.py OUTDIR camp|start|phone|fight:clapper,ringer[:team]"""
import sys
from playwright.sync_api import sync_playwright
from harness import setup, HELP
O, what = sys.argv[1], sys.argv[2]
with sync_playwright() as p:
    vw = (390, 844) if what == 'phone' else (1280, 720)
    b, pg = setup(p, *vw); pg.evaluate('fast=true;mute=true')
    pic = lambda n: pg.screenshot(path=f'{O}/{n}.png')
    prep = "newRun();RUN.own.bastion[1]=1;gain('hex',0);RUN.bench=[];RUN.team=['vesper','bastion','hex'];RUN.first=true;RUN.coins=190;RUN.ups={whet:2,peg:1,shell:1};RUN.hp.vesper=420;"
    if what in ('camp', 'phone'):
        pg.evaluate("()=>{newRun();RUN.lvl=2;RUN.coins=60;$('menu').hidden=true;openCamp(40);showCamp()}"); pg.wait_for_timeout(400); pic(what + '_join')
        pg.evaluate("()=>{" + prep + "RUN.lvl=5;openCamp(110);RUN.join=null;showCamp()}"); pg.wait_for_timeout(400); pic(what + '_pick')
        pg.click('[data-pick="1"]'); pg.wait_for_timeout(900); pic(what + '_shop')
        if what == 'camp':
            pg.click('.it.k-chest'); pg.wait_for_selector('[data-loot]'); pg.wait_for_timeout(700); pic('camp_chest'); pg.click('[data-loot]'); pg.click('#chok')
            pg.click('.it.k-recruit'); pg.wait_for_timeout(300); pic('camp_recruit'); pg.click('#chok'); pg.click('.mate'); pg.wait_for_timeout(100); pg.click('[data-t=Weapon]'); pg.wait_for_timeout(200); pic('camp_window')
    elif what == 'start':
        pg.evaluate("()=>{META={runs:1,wins:0,best:7,known:{vesper:[1,1],bastion:[1,0],hex:[1,1],tallow:[1,0]}};toTitle()}"); pg.wait_for_timeout(300); pic('title2'); pg.click('#mb'); pg.wait_for_timeout(300); pic('start')
    else:
        parts = what.split(':'); foes = parts[1].split(','); n = parts[1].replace(',', '_').replace('*', 'x')
        team = parts[2].split(',') if len(parts) > 2 else ['vesper', 'bastion', 'hex']
        pg.evaluate("([f,t])=>{" + prep + "for(const i of t)if(!RUN.own[i])gain(i,1);RUN.team=t;for(const i of t)RUN.hp[i]=9999;RUN.lvl=4;RUN.enc=f;$('menu').hidden=true;toLevel()}", [foes, team]); pg.evaluate(HELP)
        shot = lambda s: (pg.evaluate('shot()'), pic(f'{n}_{s}'))
        adv = lambda s: pg.evaluate(f'run({s})')
        adv(2.4); shot('turn'); got = set()
        for i in range(400):
            st = pg.evaluate("[!!pick,react.on,react.on?react.src[0].id+(react.src[0].v?'x':''):'',G.foes.some(f=>f.glint),sel]")
            if st[0]: pg.keyboard.press('e' if st[4] or not i % 3 else 'q'); adv(.55); (shot('hero') if 'hero' not in got else None); got.add('hero'); continue
            k = st[2]
            if st[3] and k and k not in got: got.add(k); adv(.04); shot('flash_' + k); adv(.17); shot('strike_' + k)
            adv(.06)
            if len(got) > len(set(foes)): break
    print(what, pg.errs); b.close()
