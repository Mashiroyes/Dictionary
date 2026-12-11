"""Restore a verified R2 asset pack to a directory without modifying the bucket."""
import hashlib
import json
import os
import sqlite3
import sys
import tempfile
from pathlib import Path

sys.path.insert(0, '/opt/mashiro-dict/app/lib')
import boto3

ident = sys.argv[1]
if not ident.replace('-', '').replace('_', '').isalnum():
    raise SystemExit('invalid dictionary ID')
destination = Path(sys.argv[2] if len(sys.argv) > 2 else '/opt/mashiro-dict/releases/current/assets/' + ident).resolve()
destination.mkdir(parents=True, exist_ok=True)
index = Path('/opt/mashiro-dict/indexes/packed') / (ident + '.sqlite3')
db = sqlite3.connect(f'file:{index.as_posix()}?mode=ro', uri=True)
meta = dict(db.execute('SELECT key,value FROM metadata'))
rows = db.execute('SELECT path,offset,size,sha256 FROM resources').fetchall()
db.close()
if meta.get('dictionary') != ident or not meta.get('etag'):
    raise ValueError('invalid pack index')
creds = json.loads(Path('/etc/mashiro-dict/r2.json').read_text(encoding='utf-8'))
s3 = boto3.client('s3', endpoint_url=creds['endpoint'], aws_access_key_id=creds['access_key'], aws_secret_access_key=creds['secret_key'], region_name='auto')
head = s3.head_object(Bucket=creds['bucket'], Key=meta['object_key'])
if head['ContentLength'] != int(meta['size']) or head['ETag'].strip('"') != meta['etag']:
    raise ValueError('R2 object differs from verified pack')
with tempfile.TemporaryDirectory(prefix='dict-restore-', dir=destination.parent) as tmp:
    pack = Path(tmp) / 'assets.pack'
    s3.download_file(creds['bucket'], meta['object_key'], str(pack))
    h = hashlib.sha256()
    with pack.open('rb') as source:
        for chunk in iter(lambda: source.read(1024 * 1024), b''):
            h.update(chunk)
        if h.hexdigest() != meta['sha256']:
            raise ValueError('pack SHA256 mismatch')
        for rel, offset, size, digest in rows:
            target = (destination / rel).resolve()
            if not target.is_relative_to(destination):
                raise ValueError('unsafe resource path')
            source.seek(offset)
            data = source.read(size)
            if len(data) != size or hashlib.sha256(data).hexdigest() != digest:
                raise ValueError('resource SHA256 mismatch: ' + rel)
            if target.exists():
                if hashlib.sha256(target.read_bytes()).hexdigest() != digest:
                    raise ValueError('existing resource differs: ' + rel)
                continue
            target.parent.mkdir(parents=True, exist_ok=True)
            pending = Path(tmp) / 'resource.tmp'
            pending.write_bytes(data)
            os.replace(pending, target)
print('restored', ident, len(rows), 'resources')
