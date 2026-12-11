#!/bin/sh
set -eu
base=/opt/mashiro-dict
archive="$base/ingo-20261211.tar.gz"
stage="$base/releases/ingo-20261211"
current="$base/releases/current"
printf '%s  %s\n' 41367437be1ae2c9d0f8b1277f109e1577b2f18b6c56b3bde2bfd35c54263bdd "$archive" | sha256sum -c -
test ! -e "$stage"
test ! -e "$current/assets/ingo"
mkdir "$stage"
tar -xzf "$archive" -C "$stage"
test -f "$stage/READY"
python3 - "$stage/dictionary.sqlite3" <<'PY'
import sqlite3,sys
c=sqlite3.connect('file:'+sys.argv[1]+'?mode=ro',uri=True)
assert c.execute('pragma quick_check').fetchone()[0]=='ok'
assert [r[0] for r in c.execute('select id from dictionaries')]==['ingo']
PY
mv "$stage/assets/ingo" "$current/assets/ingo"
python3 - "$current/dictionary.sqlite3" "$stage/dictionary.sqlite3" <<'PY'
import sqlite3,sys
c=sqlite3.connect(sys.argv[1],timeout=60)
c.execute('ATTACH DATABASE ? AS source',(sys.argv[2],))
with c:
    assert not c.execute("SELECT id FROM dictionaries WHERE id='ingo'").fetchall()
    c.execute('INSERT INTO dictionaries SELECT * FROM source.dictionaries')
    c.execute('INSERT INTO entries(dict_id,key,key_norm,content) SELECT dict_id,key,key_norm,content FROM source.entries')
c.close()
PY
python3 - <<'PY'
import json,urllib.parse,urllib.request
q=urllib.parse.urlencode({'q':'やばい','dicts':'ingo'})
with urllib.request.urlopen('http://127.0.0.1:18742/api/dict/lookup?'+q, timeout=60) as r:
    assert any(x['dict_id']=='ingo' for x in json.load(r))
print('隠語大辞典 online lookup passed',flush=True)
PY
rm -- "$archive" "$stage/dictionary.sqlite3" "$stage/READY"
rmdir "$stage/assets" "$stage"

