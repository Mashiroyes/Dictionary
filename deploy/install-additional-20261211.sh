#!/bin/sh
set -eu
base=/opt/mashiro-dict
archive="$base/additional-20261211.tar.gz"
stage="$base/releases/additional-20261211"
current="$base/releases/current"
printf '%s  %s\n' '082bbbde8a9e1ccc672a91f0962bed79f59d3baF4dce84763d054b61b43bed74' "$archive" | tr 'A-F' 'a-f' | sha256sum -c -
test ! -e "$stage"
test ! -e "$current/assets/daijisen"
test ! -e "$current/assets/meikyo"
mkdir -p "$stage"
tar -xzf "$archive" -C "$stage"
test -f "$stage/READY"
python3 - "$stage/dictionary.sqlite3" <<'PY'
import sqlite3, sys
c=sqlite3.connect('file:'+sys.argv[1]+'?mode=ro',uri=True)
assert c.execute('pragma quick_check').fetchone()[0]=='ok'
assert {r[0] for r in c.execute('select id from dictionaries')} == {'daijisen','meikyo'}
print('Additional database checked',flush=True)
PY
mv "$stage/assets/daijisen" "$current/assets/daijisen"
mv "$stage/assets/meikyo" "$current/assets/meikyo"
python3 - "$current/dictionary.sqlite3" "$stage/dictionary.sqlite3" <<'PY'
import sqlite3,sys
c=sqlite3.connect(sys.argv[1],timeout=60)
c.execute('ATTACH DATABASE ? AS source',(sys.argv[2],))
with c:
    assert not c.execute("SELECT id FROM dictionaries WHERE id IN ('daijisen','meikyo')").fetchall()
    c.execute('INSERT INTO dictionaries SELECT * FROM source.dictionaries')
    c.execute('INSERT INTO entries(dict_id,key,key_norm,content) SELECT dict_id,key,key_norm,content FROM source.entries')
print('Additional entries installed',flush=True)
c.close()
PY
python3 - <<'PY'
import json, urllib.parse, urllib.request
with urllib.request.urlopen('http://127.0.0.1:18742/api/dict/list', timeout=30) as r:
    assert {'daijisen','meikyo'} <= {x['id'] for x in json.load(r)}
q=urllib.parse.urlencode({'q':'これ','dicts':'daijisen,meikyo'})
with urllib.request.urlopen('http://127.0.0.1:18742/api/dict/lookup?'+q, timeout=60) as r:
    assert {'daijisen','meikyo'} <= {x['dict_id'] for x in json.load(r)}
print('Online lookup passed',flush=True)
PY
rm -- "$archive" "$stage/dictionary.sqlite3" "$stage/READY"
rmdir "$stage/assets" "$stage"
df -h / | tail -1
