"""Accounts and save slots in real browsers, against a small stand-in for Supabase. `cloud.py live` uses the real project with
throwaway zz_test_ players (delete those afterwards)."""
import json, secrets, sys, time, uuid
from playwright.sync_api import sync_playwright
import harness
LIVE = 'live' in sys.argv
class Server:
    def __init__(s): s.users, s.saves, s.runs, s.down, s.lose, s.posts, s.kill = {}, {}, {}, False, False, 0, False
    def handle(s, r):
        q = r.request; H = {'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': '*', 'Access-Control-Allow-Methods': '*'}
        out = lambda c, b=None: r.fulfill(status=c, headers=H, content_type='application/json', body='' if b is None else json.dumps(b))
        if s.down: return r.abort()
        if q.method == 'OPTIONS': return out(200)
        p = q.url.split('.supabase.co')[1]; b = json.loads(q.post_data) if q.post_data else None; T = (q.headers.get('authorization') or '')[7:]
        ses = lambda u: {'access_token': 't:' + u, 'refresh_token': 'r:' + u, 'expires_in': 3600, 'user': {'id': s.users[u]['id'], 'user_metadata': {'username': s.users[u]['name']}}}
        if p.startswith('/auth/v1/signup'):
            u = b['email']
            if u in s.users: return out(422, {'error_code': 'user_already_exists'})
            s.users[u] = {'id': str(uuid.uuid4()), 'pw': b['password'], 'name': b['data']['username']}; return out(200, ses(u))
        if 'grant_type=password' in p:
            u = s.users.get(b['email']); return out(200, ses(b['email'])) if u and u['pw'] == b['password'] else out(400, {'error_code': 'invalid_credentials'})
        if 'grant_type=refresh' in p: return out(400, {'error_code': 'refresh_token_not_found'}) if s.kill else out(200, ses(b['refresh_token'][2:]))
        if 'logout' in p: return out(204)
        if not T.startswith('t:'): return out(401, {})
        u = T[2:]; mine = s.saves.setdefault(u, {})
        if 'rpc/save_slot' in p:
            s.posts += 1; n = b['p_slot']; cur = mine.get(n)
            if (cur['rev'] if cur else None) != b['p_rev']: return out(200, {'ok': False, 'save': cur})
            mine[n] = {'slot': n, 'data': b['p_data'], 'rev': b['p_next'], 'updated_at': time.strftime('%Y-%m-%dT%H:%M:%S+00:00', time.gmtime())}
            if s.lose: s.lose = False; return r.abort()
            return out(200, {'ok': True, 'rev': b['p_next'], 'updated_at': mine[n]['updated_at']})
        if p.startswith('/rest/v1/runs') and q.method == 'GET':
            l = [x for x in s.runs.get(u, {}).values()]
            if 'id=eq.' in p: return out(200, [{'recap': x.get('recap')} for x in l if x['id'] == p.split('id=eq.')[1]])
            return out(200, [{k: v for k, v in x.items() if k != 'recap'} for x in l if f"slot=eq.{x['slot']}" in p])
        if p.startswith('/rest/v1/runs'): [s.runs.setdefault(u, {}).setdefault(x['id'], x) for x in b]; return out(201)
        if q.method == 'DELETE': mine.pop(int(p.split('eq.')[1]), None); return out(204)
        return out(200, list(mine.values()))
S = Server(); W = 25000 if LIVE else 7000
def device(p):
    b, pg = harness.setup(p, 1100, 700)
    if not LIVE: pg.route('https://*.supabase.co/**', S.handle)
    pg.set_default_timeout(20000 if LIVE else 6000); ready(pg); return b, pg
def ready(pg): pg.evaluate('()=>{fast=true;mute=true;auto=false}'); pg.keyboard.press('Enter')
def reload(pg): pg.reload(); pg.wait_for_function('!loading', timeout=60000); ready(pg)
def go(pg, tab, name, pw):
    pg.click('#ma'); pg.click(f'[data-tab={tab}]'); pg.fill('#au', name); pg.fill('#ap', pw); pg.keyboard.press('Enter')
def synced(pg):
    try: pg.wait_for_function('!unsaved().length&&!pushing', timeout=W)
    except Exception: raise AssertionError('not synced: ' + pg.evaluate("JSON.stringify([slotNow(),SLOTS.map(syncOf),clash,!!pushing,offline,lost])")[:900])
start = "l=>{newRun();RUN.lvl=l;RUN.coins=l*10;saveRun();RUN=null;titleMenu()}"
card = lambda pg, n: pg.inner_text(f'.sl:nth-child({n})')
with sync_playwright() as p:
    A, B, PW = 'zz_test_' + secrets.token_hex(3), 'zz_test_' + secrets.token_hex(3), secrets.token_hex(8)
    b1, d1 = device(p); ev = d1.evaluate
    # a guest save comes along on signup; typing WASD, C and I in the form stays text
    ev(start, 4); assert d1.inner_text('#mr') == 'Continue, level 4'
    d1.click('#ma'); d1.click('[data-tab=up]'); d1.focus('#au'); d1.keyboard.type('wasdci'); assert d1.input_value('#au') == 'wasdci'; d1.keyboard.press('ArrowDown'); assert ev('document.activeElement.id') == 'ap'
    d1.fill('#au', 'no'); d1.fill('#ap', PW); d1.click('#ago'); assert '3 to 16' in d1.inner_text('#ae')
    d1.fill('#au', A); d1.fill('#ap', 'short'); d1.click('#ago'); assert '8 characters' in d1.inner_text('#ae')
    assert 'cannot be reset yet' in d1.inner_text('#af')
    d1.fill('#ap', PW); d1.click('#ago'); d1.wait_for_selector('#sl', timeout=W); d1.wait_for_function("document.querySelector('#acct').innerText.includes('now in slot 1')", timeout=W)
    assert 'Level 4' in card(d1, 1) and 'Empty' in card(d1, 2); assert ev("LS.get('run')") is None and ev("LS.get('meta')") is None; synced(d1)
    d1.click('#acct [data-x]'); assert d1.inner_text('#mr') == 'Continue, level 4' and 'slot 1' in d1.inner_text('#ma')
    # slots are separate playthroughs
    ev("()=>{META.runs=3;META.known.hex=[1,1];store.set('meta',META)}"); d1.click('#ma'); d1.click('[data-sit="2"]'); assert ev('META.runs') == 0 and not d1.is_visible('#mr'); ev(start, 2)
    synced(d1); d1.click('#ma'); assert 'Level 2' in card(d1, 2) and '3 runs' in card(d1, 1); d1.click('[data-sit="1"]'); assert ev('META.runs') == 3 and ev('META.known.hex[1]') == 1
    # taken name, wrong password, then the same save on a second device
    b2, d2 = device(p); e2 = d2.evaluate
    go(d2, 'up', A.upper(), PW); d2.wait_for_function("document.querySelector('#ae').textContent.includes('taken')", timeout=W)
    d2.click('[data-tab=in]'); d2.fill('#ap', 'wrongwrong'); d2.click('#ago'); d2.wait_for_function("document.querySelector('#ae').textContent.includes('Wrong')", timeout=W)
    d2.fill('#ap', PW); d2.click('#ago'); d2.wait_for_function("document.querySelectorAll('.sl')[0]&&document.querySelectorAll('.sl')[0].innerText.includes('Level 4')", timeout=W)
    d2.click('#acct [data-x]'); d2.click('#mb'); assert e2("$('acct').open"), 'asks for a slot before a run'; d2.click('[data-sit="1"]'); assert d2.inner_text('#mr') == 'Continue, level 4'
    # d2 plays on; d1, not reloaded, plays too: ask, never overwrite
    e2(start, 9); synced(d2); ev(start, 5); d1.wait_for_selector('#clash[open]', timeout=W); t = d1.inner_text('#clash'); assert 'Level 9' in t and 'Level 5' in t, t
    d1.keyboard.press('Escape'); assert d1.inner_text('#mr') == 'Continue, level 5'; d1.click('#ma'); d1.click('[data-fix="1"]') if d1.query_selector('[data-fix="1"]') else None
    ev("()=>{$('acct').close();seeAgain()}"); d1.wait_for_selector('#clash[open]'); d1.click('[data-keep=net]'); assert d1.inner_text('#mr') == 'Continue, level 9'
    ev(start, 10); synced(d1); e2(start, 3); d2.wait_for_selector('#clash[open]', timeout=W); d2.click('[data-keep=here]'); synced(d2)
    reload(d1); d1.wait_for_function("document.querySelector('#mr').textContent.includes('level 3')", timeout=W)
    # a finished run is logged once
    ev("()=>{newRun();RUN.lvl=7;RUN.log.parry=12;RUN.rec={a:{},h:{vesper:{d:500,p:3}},t:[[1,90,'clapper'],[7,0,'ringer']],end:['ringer','Drag','vesper']};endRun(false);toTitle()}"); synced(d1); d1.wait_for_function("!(LS.get(runKey())||[]).length", timeout=W)
    # two tabs, two slots
    if not LIVE:
        r = list(S.runs[A + '@players.last-cadence.invalid'].values()); assert len(r) == 1 and (r[0]['level'], r[0]['parries'], r[0]['won'], r[0]['slot']) == (7, 12, False, 1), r
        # another device sees the run, and opens the whole recap. Empty slots show none
        assert r[0]['recap']['r']['t'][1][0] == 7; e2("openBook('runs')"); d2.wait_for_selector('.plist button'); d2.click('.plist button'); d2.wait_for_function("$('prec')&&$('prec').innerText.includes('What ended it')"); assert e2('RUN===null||RUN.lvl!==7||RUN.rec===null'); e2("$('bdlg').close()")
        t2 = d1.context.new_page(); t2.route('**/three.min.js', lambda r: r.fulfill(path=harness.NM / 'three/build/three.min.js', content_type='text/javascript')); t2.route('https://*.supabase.co/**', S.handle); t2.route('**/fonts.googleapis.com/**', lambda r: r.fulfill(content_type='text/css', body=''))
        t2.goto(d1.url); t2.wait_for_function('!loading', timeout=60000); ready(t2); t2.click('#ma'); t2.click('[data-sit="3"]'); ev(start, 8); t2.evaluate(start, 6); assert ev("LS.get(at(1,'run')).lvl") == 8 and ev("LS.get(at(3,'run')).lvl") == 6; synced(d1); synced(t2); t2.close()
        # offline: keeps playing, survives a reload, then catches up. A lost reply is not a clash
        S.down = True; ev(start, 11); d1.wait_for_function('offline', timeout=W); reload(d1); assert d1.inner_text('#mr') == 'Continue, level 11'; d1.click('#ma'); d1.wait_for_function("document.querySelector('.ft').innerText.includes('No connection')"); d1.click('#acct [data-out]'); d1.wait_for_function("document.querySelector('#ae').textContent.includes('not saved online')"); d1.click('#acct [data-x]')
        S.down = False; S.lose = True; ev('push()'); d1.wait_for_function('!pushing'); assert ev("syncOf(1).dirty>0"); ev('push()'); synced(d1); assert not ev('Object.keys(clash).length'); assert S.saves[A + '@players.last-cadence.invalid'][1]['data']['run']['lvl'] == 11
        n = S.posts; d1.wait_for_timeout(1500); assert S.posts == n, 'no chatter when nothing changed'
        # expired login: still playable, and the save goes up after logging in again
        S.kill = True; ev("()=>{auth.exp=0;LS.set('auth',auth)}"); ev(start, 12); d1.wait_for_function('lost', timeout=W); d1.click('#ma'); d1.click('[data-re]'); assert d1.input_value('#au') == A; S.kill = False
        d1.fill('#ap', PW); d1.click('#ago'); d1.wait_for_selector('#sl'); synced(d1); d1.click('[data-sit="1"]'); assert d1.inner_text('#mr') == 'Continue, level 12' and not ev('Object.keys(clash).length')
        # all three slots full with a guest save in hand
        d1.click('#ma'); d1.click('#acct [data-out]'); d1.wait_for_function('!auth'); assert ev("Object.keys(localStorage).filter(k=>/\\.u\\..*(run|meta)$/.test(k)).length") == 0, 'nothing left behind'; ev(start, 13); go(d1, 'in', A, PW); d1.wait_for_function("document.querySelector('#acct').innerText.includes('All 3 slots')")
        d1.click('[data-del="3"]'); d1.click('[data-yes="3"]'); synced(d1); assert ev('slotNow()') == 3 and S.saves[A + '@players.last-cadence.invalid'][3]['data']['run']['lvl'] == 13; d1.click('#acct [data-x]')
    # delete asks first, and reaches the other device
    d1.click('#ma'); d1.click('[data-del="2"]'); d1.click('[data-no]'); assert 'Level 2' in card(d1, 2); d1.click('[data-del="2"]'); d1.click('[data-yes="2"]'); d1.wait_for_function("document.querySelectorAll('.sl')[1].innerText.includes('Empty')", timeout=W); d1.click('#acct [data-x]')
    d2.click('#ma'); d2.wait_for_function("document.querySelectorAll('.sl')[1].innerText.includes('Empty')", timeout=W); d2.click('#acct [data-out]'); d2.wait_for_function('!auth', timeout=W); assert not d2.is_visible('#mr') and d2.inner_text('#ma') == 'Log in'
    # another player on the same device sees none of it
    go(d2, 'up', B, PW); d2.wait_for_selector('#sl', timeout=W); d2.wait_for_timeout(500); assert d2.inner_text('#sl').count('Empty') == 3
    bad = [e for e in d1.errs + d2.errs if 'Failed to load resource' not in e]; assert not bad, bad
    print('cloud ok' + (' (live)' if LIVE else '')); b1.close(); b2.close()
