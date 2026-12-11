#!/bin/sh
set -eu
base=/opt/mashiro-dict
archive="$base/xinshiji-20261211.tar.gz"
stage="$base/releases/xinshiji-20261211"
current="$base/releases/current"
printf '%s  %s\n' 6e64000bed81cb5fc514069625ab83b37b95a4ed020a9076c6ee24f8124b06f8 "$archive" | sha256sum -c -
test ! -e "$stage"
test ! -e "$current/assets/xinshiji"
mkdir "$stage"
tar -xzf "$archive" -C "$stage"
test -f "$stage/READY"
python3 - "$stage/dictionary.sqlite3" <<'PY'
import sqlite3,sys
c=sqlite3.connect('file:'+sys.argv[1]+'?mode=ro',uri=True)
assert c.execute('pragma quick_check').fetchone()[0]=='ok'
assert [r[0] for r in c.execute('select id from dictionaries')]==['xinshiji']
PY
mv "$stage/assets/xinshiji" "$current/assets/xinshiji"
python3 - "$current/dictionary.sqlite3" "$stage/dictionary.sqlite3" <<'PY'
import sqlite3,sys
c=sqlite3.connect(sys.argv[1],timeout=60)
c.execute('ATTACH DATABASE ? AS source',(sys.argv[2],))
with c:
    assert not c.execute("SELECT id FROM dictionaries WHERE id='xinshiji'").fetchall()
    c.execute('INSERT INTO dictionaries SELECT * FROM source.dictionaries')
    c.execute('INSERT INTO entries(dict_id,key,key_norm,content) SELECT dict_id,key,key_norm,content FROM source.entries')
c.close()
PY
python3 - <<'PY'
import json,urllib.parse,urllib.request
q=urllib.parse.urlencode({'q':'これ','dicts':'xinshiji'})
with urllib.request.urlopen('http://127.0.0.1:18742/api/dict/lookup?'+q, timeout=60) as r:
    assert any(x['dict_id']=='xinshiji' for x in json.load(r))
print('新世纪日汉词典 online lookup passed',flush=True)
PY
rm -- "$archive" "$stage/dictionary.sqlite3" "$stage/READY"
rmdir "$stage/assets" "$stage"
