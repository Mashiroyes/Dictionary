"""Compress entries in an existing build and compact the SQLite file."""
import sqlite3
import sys
from build_dicts import pack_content

db = sqlite3.connect(sys.argv[1])
db.execute('PRAGMA journal_mode=OFF')
db.execute('PRAGMA temp_store=MEMORY')
last = 0
while True:
    rows = db.execute('SELECT id,content FROM entries WHERE id>? ORDER BY id LIMIT 5000', (last,)).fetchall()
    if not rows:
        break
    updates = []
    for ident, content in rows:
        if isinstance(content, str):
            packed = pack_content(content)
            if isinstance(packed, bytes):
                updates.append((packed, ident))
    db.executemany('UPDATE entries SET content=? WHERE id=?', updates)
    db.commit()
    last = rows[-1][0]
    if last % 100000 == 0:
        print(last, flush=True)
db.execute('CREATE INDEX IF NOT EXISTS entries_suggest ON entries(key_norm)')
db.commit()
print('vacuum', flush=True)
db.execute('VACUUM')
db.close()
print('done', flush=True)
