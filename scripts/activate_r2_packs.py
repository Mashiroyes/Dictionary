"""Activate uploaded packs only after checking live full and ranged reads."""
import hashlib
import shutil
import sqlite3
import subprocess
import sys
import urllib.parse
import urllib.request
from pathlib import Path

base = Path('/opt/mashiro-dict')
script = str(base / 'app/scripts/migrate_packed_assets.py')
for ident in (sys.argv[1:] or ('nihon-kokugo', 'daijisen', 'kojien', 'lu-gusun', 'xinshiji')):
    folder = base / 'pack-staging' / ident
    index = base / 'indexes/packed' / (ident + '.sqlite3')
    shutil.copyfile(folder / 'index.sqlite3', index)
    db = sqlite3.connect(index)
    rows = db.execute('SELECT path,size,sha256 FROM resources ORDER BY size DESC LIMIT 2').fetchall()
    rows += db.execute('SELECT path,size,sha256 FROM resources ORDER BY path LIMIT 2').fetchall()
    db.close()
    if not rows:
        print('no remote media', ident, flush=True)
        continue
    subprocess.run(['python3', script, 'stage', ident], check=True)
    try:
        for path, size, digest in rows:
            url = 'http://127.0.0.1:18742/dict-assets/' + ident + '/' + urllib.parse.quote(path, safe='/')
            with urllib.request.urlopen(url, timeout=120) as response:
                data = response.read()
            if len(data) != size or hashlib.sha256(data).hexdigest() != digest:
                raise ValueError('online resource mismatch: ' + path)
            with urllib.request.urlopen(urllib.request.Request(url, headers={'Range': 'bytes=0-9'}), timeout=120) as response:
                if response.status != 206 or response.read() != data[:10]:
                    raise ValueError('online range mismatch: ' + path)
    except Exception:
        subprocess.run(['python3', script, 'restore', ident], check=True)
        raise
    subprocess.run(['python3', script, 'purge', ident], check=True)
    (folder / 'assets.pack').unlink(missing_ok=True)
    print('activated', ident, flush=True)
