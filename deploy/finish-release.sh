#!/bin/sh
set -eu
base=/opt/mashiro-dict
archive="$base/data-release-1.tar.gz"
release="$base/releases/release-1"
expected=514cb1c7483bbf77d8f1a8779ba2208be20dcae118cd24682663b934050aa422
printf '%s  %s\n' "$expected" "$archive" | sha256sum -c -
test ! -e "$release"
mkdir "$release"
tar -xzf "$archive" -C "$release"
test -f "$release/READY"
python3 - "$release/dictionary.sqlite3" <<'PY'
import sqlite3, sys
db = sqlite3.connect('file:' + sys.argv[1] + '?mode=ro', uri=True)
assert db.execute('pragma quick_check').fetchone()[0] == 'ok'
assert db.execute('select count(*) from dictionaries').fetchone()[0] == 4
assert db.execute('select count(*) from entries').fetchone()[0] > 2000000
PY
ln -sfn "$release" "$base/releases/current.new"
mv -Tf "$base/releases/current.new" "$base/releases/current"
systemctl restart mashiro-dict
systemctl is-active --quiet mashiro-dict
python3 - <<'PY'
import json, time, urllib.request
for path in ('/api/dict/list', '/api/dict/lookup?q=went'):
    for attempt in range(20):
        try:
            with urllib.request.urlopen('http://127.0.0.1:18742'+path, timeout=60) as response:
                data=json.load(response)
                assert data, path
            break
        except OSError:
            if attempt == 19:
                raise
            time.sleep(1)
print('dictionary service smoke test passed')
PY
rm -- "$archive"
echo 'Release installed, upload archive removed.'
df -h "$base"
