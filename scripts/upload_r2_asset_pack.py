"""Upload a pack to its immutable R2 key and validate size and multipart ETag."""
import hashlib
import json
import sqlite3
import sys
import time
from pathlib import Path

sys.path.insert(0,'/opt/mashiro-dict/app/lib')
import boto3
from boto3.s3.transfer import TransferConfig

folder=Path(sys.argv[1]).resolve()
db=sqlite3.connect(f'file:{(folder/"index.sqlite3").as_posix()}?mode=ro',uri=True)
meta=dict(db.execute('SELECT key,value FROM metadata'))
db.close()
file=folder/'assets.pack';size=file.stat().st_size
assert size==int(meta['size'])
creds=json.loads(Path('/etc/mashiro-dict/r2.json').read_text(encoding='utf-8'))
c=boto3.client('s3',endpoint_url=creds['endpoint'],aws_access_key_id=creds['access_key'],aws_secret_access_key=creds['secret_key'],region_name='auto')
part_size=16*1024**2
sha=hashlib.sha256();parts=[]
with file.open('rb') as src:
    while True:
        chunk=src.read(part_size)
        if not chunk:break
        sha.update(chunk);parts.append(hashlib.md5(chunk).digest())
assert sha.hexdigest()==meta['sha256']
started=time.perf_counter()
c.upload_file(str(file),creds['bucket'],meta['object_key'],Config=TransferConfig(multipart_threshold=part_size,multipart_chunksize=part_size,max_concurrency=3))
head=c.head_object(Bucket=creds['bucket'],Key=meta['object_key'])
assert head['ContentLength']==size
etag=hashlib.md5(b''.join(parts)).hexdigest()+'-'+str(len(parts)) if size>=part_size else parts[0].hex()
if head['ETag'].strip('"')!=etag:raise RuntimeError('R2 ETag does not match the uploaded pack')
db=sqlite3.connect(folder/'index.sqlite3')
db.execute('INSERT OR REPLACE INTO metadata VALUES(?,?)',('etag',etag))
db.commit();db.close()
print('verified_upload',meta['dictionary'],'bytes',size,'seconds',round(time.perf_counter()-started,2),flush=True)
