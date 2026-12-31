"""Every weapon in the hands of every hero against both bosses, same team and same bot. usage: arms_sim.py [RUNS] [PARRY] [DODGE] [hard] [heroes, comma separated]
Prints wins out of 100 at the Bellwarden / the Perennial. The bot does not play around a weapon, so ones that need a plan look weaker than they are."""
import sys
from concurrent.futures import ProcessPoolExecutor
from playwright.sync_api import sync_playwright
from harness import setup
from bosses import JS
TEAM = {'vesper': 'vesper+hex+bastion', 'fathom': 'fathom+hex+bastion', 'bastion': 'bastion+vesper+hex', 'maul': 'maul+hex+bastion', 'hex': 'hex+vesper+bastion', 'ode': 'ode+vesper+bastion', 'tallow': 'tallow+vesper+hex', 'vigil': 'vigil+vesper+bastion', 'ocellus': 'ocellus+hex+bastion', 'sagitta': 'sagitta+hex+bastion', 'harrow': 'harrow+vesper+bastion', 'velella': 'velella+vesper+hex'}
def part(a):
    jobs, n, pa, dg, opt = a; out = []
    with sync_playwright() as p:
        b, pg = setup(p, 320, 200)
        for h, k in jobs: out += [(h, k, x[0], x[2], x[4]) for x in pg.evaluate(JS, [pa, dg, n, opt, {'w': {h: k}, 'jobs': [['bell', TEAM[h].split('+')], ['perennial', TEAM[h].split('+')]]}])]
        assert not pg.errs, pg.errs; names = pg.evaluate("Object.fromEntries(ALL.map(i=>[i,DEF[i].W.map(w=>w.n)]))"); b.close()
    return out, names
if __name__ == '__main__':
    a = sys.argv[1:]; n = int(a[0]) if a else 60; pa = float(a[1]) if len(a) > 1 else .3; dg = float(a[2]) if len(a) > 2 else .4; opt = a[3] if len(a) > 3 and a[3] == 'hard' else ''; who = a[-1].split(',') if len(a) > 3 and a[-1] != 'hard' else list(TEAM)
    jobs = [(h, k) for h in who for k in range(5)]
    with ProcessPoolExecutor(4) as ex: r = list(ex.map(part, [(jobs[i::4], n, pa, dg, opt) for i in range(4)]))
    got = {(h, k, b): (w, t) for l, _ in r for h, k, b, w, t in l}; names = r[0][1]
    for h in who: print(f'{h:8}' + '  '.join(f'{names[h][k]} {got[h, k, "bell"][0] * 100:.0f}/{got[h, k, "perennial"][0] * 100:.0f} ({got[h, k, "perennial"][1]}t)' for k in range(5)))
