"""Runs the Supabase migration on a throwaway local Postgres and checks who can touch what.
Needs Postgres binaries, not a Supabase project. auth.users and auth.uid() are stand-ins."""
import glob, os, shutil, subprocess, sys, tempfile
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
BIN = sorted(glob.glob('/usr/lib/postgresql/*/bin'))[-1]
D = tempfile.mkdtemp(prefix='lcdb'); os.chmod(D, 0o777)
pre = ['runuser', '-u', 'postgres', '--'] if os.getuid() == 0 else []
def sh(*a): return subprocess.run([*pre, *a], check=True, capture_output=True, text=True, cwd=D)
def sql(q, uid=None, role='authenticated'):
    if uid is not None or role == 'anon': q = f"set role {role}; set app.uid='{uid or ''}'; {q}"
    r = subprocess.run([*pre, f'{BIN}/psql', '-h', D, '-p', '5499', '-U', 'postgres', '-qAtX', '-v', 'ON_ERROR_STOP=1', '-c', q], capture_output=True, text=True, cwd=D)
    return r.stdout.strip() if r.returncode == 0 else 'ERR ' + r.stderr.strip()
n = 0
def ok(what, cond, got=''):
    global n; n += 1; assert cond, f'{what}: {got}'
try:
    sh(f'{BIN}/initdb', '-D', f'{D}/d', '-U', 'postgres', '-A', 'trust')
    sh(f'{BIN}/pg_ctl', '-D', f'{D}/d', '-l', f'{D}/log', '-w', '-o', f"-k {D} -p 5499 -c listen_addresses=''", 'start')
    r = sql("""create role anon; create role authenticated; create schema auth; grant usage on schema auth, public to anon, authenticated;
      create table auth.users (id uuid primary key, email text unique, email_change text default '', raw_user_meta_data jsonb, last_sign_in_at timestamptz);
      create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('app.uid', true), '')::uuid $$;
      alter default privileges in schema public grant all on tables to anon, authenticated; alter default privileges in schema public grant all on functions to anon, authenticated;""")
    ok('stand-ins', r == '', r)
    for f in sorted((ROOT / 'supabase/migrations').glob('*.sql')): r = sql(f.read_text()); ok(f.name, r == '', r)
    A, B = 'aaaaaaaa-0000-4000-8000-000000000001', 'bbbbbbbb-0000-4000-8000-000000000002'
    R = [f'00000000-0000-4000-8000-00000000000{i}' for i in range(9)]
    new = lambda i, name, mail: sql(f"insert into auth.users(id,email,raw_user_meta_data) values('{i}','{mail}','{{\"username\":\"{name}\"}}')")
    at = '@players.last-cadence.invalid'
    ok('signup', new(A, 'Siva_1', 'siva_1' + at) == ''); ok('second player', new(B, 'bob', 'bob' + at) == '')
    C = 'cccccccc-0000-4000-8000-000000000003'
    for name, mail in (('bob2', 'someone@gmail.com'), ('x', 'x' + at), ('a b c', 'a b c' + at), ('BOB', 'bob' + at)): ok('refused ' + name, new(C, name, mail).startswith('ERR'))
    ok('address is fixed', sql(f"update auth.users set email='kim{at}' where id='{A}'").startswith('ERR')); ok('logging in still works', sql(f"update auth.users set last_sign_in_at=now(), email=email where id='{A}'") == '')
    save = lambda who, slot, data, rev, nxt: sql(f"select save_slot({slot},'{data}',{'null' if rev is None else chr(39)+rev+chr(39)},'{nxt}')->>'ok'", who)
    ok('first save', save(A, 1, '{"a":1}', None, R[1]) == 'true'); ok('next save', save(A, 1, '{"a":2}', R[1], R[2]) == 'true')
    ok('stale save refused', save(A, 1, '{"a":9}', R[1], R[3]) == 'false'); ok('occupied slot refused', save(A, 1, '{"a":9}', None, R[3]) == 'false')
    ok('refusal shows the newer save', '"a": 2' in sql(f"select save_slot(1,'{{}}','{R[1]}','{R[3]}')", A)); ok('nothing was overwritten', sql("select data->>'a' from saves", A) == '2')
    ok('slot 4', save(A, 4, '{}', None, R[4]).startswith('ERR')); ok('huge save', sql("select save_slot(2, jsonb_build_object('x', repeat('y',70000)), null, gen_random_uuid())", A).startswith('ERR'))
    ok('cannot see others', sql('select count(*) from saves', B) == '0'); ok('own slot 1 is separate', save(B, 1, '{"b":1}', None, R[5]) == 'true')
    sql("delete from saves", B); ok('delete only reaches your own', sql('select count(*) from saves') == '1')
    ok('cannot write as someone else', sql(f"insert into saves(user_id,slot,data,rev) values('{A}',2,'{{}}','{R[6]}')", B).startswith('ERR'))
    run = lambda i, extra='', val='': f"insert into runs(id,slot,won,level,hard,team,turns,parries,dodges,perfect,version,finished_at{extra}) values('{i}',1,true,15,false,'{{\"vesper\":0}}',90,40,12,8,'0.3',now(){val}) on conflict (id) do nothing"
    ok('log a run', sql(run(R[1]), A) == ''); ok('sent twice is fine', sql(run(R[1]), A) == ''); ok('counted once', sql('select count(*) from runs', A) == '1')
    ok('cannot self-verify', sql(run(R[2], ',verified', ',true'), A).startswith('ERR')); ok('history is permanent', sql('delete from runs', A).startswith('ERR') and sql("update runs set level=1", A).startswith('ERR')); ok('others cannot read it', sql('select count(*) from runs', B) == '0')
    ok('a run with its recap', sql(run(R[7], ',recap', ",'{\"r\":{\"t\":[]}}'"), A) == ''); ok('it can be read', sql(f"select recap->'r' from runs where id='{R[7]}'", A) == '{"t": []}'); ok('not by others', sql(f"select recap from runs where id='{R[7]}'", B) == '')
    ok('no endless recap', sql(run(R[8], ',recap', ",jsonb_build_object('x',repeat('a',30000))"), A).startswith('ERR')); ok('a recap is an object', sql(run(R[8], ',recap', ",'[1]'"), A).startswith('ERR')); ok('still permanent', sql("update runs set recap=null", A).startswith('ERR'))
    for t in ('profiles', 'saves', 'runs'): ok('logged out: ' + t, sql(f'select * from {t}', role='anon').startswith('ERR'))
    ok('logged out: save', sql(f"select save_slot(1,'{{}}',null,'{R[7]}')", role='anon').startswith('ERR')); ok('own profile only', sql('select username from profiles', A) == 'Siva_1')
    sql(f"delete from auth.users where id='{A}'"); ok('deleting a player clears everything', sql('select (select count(*) from saves)+(select count(*) from runs)') == '0')
    print('db ok', n)
finally:
    subprocess.run([*pre, f'{BIN}/pg_ctl', '-D', f'{D}/d', '-m', 'immediate', 'stop'], capture_output=True, cwd='/'); shutil.rmtree(D, ignore_errors=True)
