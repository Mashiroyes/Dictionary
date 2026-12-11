"""Import checked, independently built dictionary releases from a staging folder."""
import json
import os
import sqlite3
import sys
from pathlib import Path

stage = Path(sys.argv[1]).resolve()
current = Path('/opt/mashiro-dict/releases/current')
expected = set(sys.argv[2:]) or {'shinmeikai8', 'kadokawa-kogo', 'gakken-kogo', 'guhanyu', 'shinjigen', 'jitsu', 'kanjipedia', 'scientific-ja-en'}
if any(not ident.replace('-', '').replace('_', '').isalnum() for ident in expected):
    raise ValueError('invalid dictionary ID')
dbpath = current / 'dictionary.sqlite3'
for ident in sorted(expected):
    src = stage / ident
    source_db = src / 'dictionary.sqlite3'
    if not (src / 'READY').is_file():
        raise RuntimeError('missing READY: ' + ident)
    db = sqlite3.connect(f'file:{source_db}?mode=ro', uri=True)
    if db.execute('pragma quick_check').fetchone()[0] != 'ok' or {r[0] for r in db.execute('select id from dictionaries')} != {ident}:
        raise RuntimeError('invalid database: ' + ident)
    count = db.execute('select count(*) from entries').fetchone()[0]
    db.close()
    if not count:
        raise RuntimeError('empty dictionary: ' + ident)
    print('checked', ident, count, flush=True)

for ident in sorted(expected):
    src = stage / ident
    assets = current / 'assets' / ident
    db = sqlite3.connect(dbpath, timeout=60)
    existing = db.execute('select count(*) from dictionaries where id=?', (ident,)).fetchone()[0]
    if existing:
        print('already installed', ident, flush=True)
        db.close()
        continue
    if assets.exists():
        raise RuntimeError('destination already exists: ' + str(assets))
    os.rename(src / 'assets' / ident, assets)
    try:
        db.execute('ATTACH DATABASE ? AS source', (str(src / 'dictionary.sqlite3'),))
        with db:
            db.execute('INSERT INTO dictionaries SELECT * FROM source.dictionaries')
            db.execute('INSERT INTO entries(dict_id,key,key_norm,content) SELECT dict_id,key,key_norm,content FROM source.entries')
    except Exception:
        os.rename(assets, src / 'assets' / ident)
        raise
    finally:
        db.close()
    print('installed', ident, flush=True)
