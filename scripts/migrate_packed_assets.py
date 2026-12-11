"""Reversibly stage, restore, or purge files after R2 packed-asset verification."""
import hashlib
import json
import os
import sqlite3
import sys
from pathlib import Path

sys.path.insert(0,'/opt/mashiro-dict/app/lib')
import boto3

mode,ident=sys.argv[1:3]
if mode not in ('stage','restore','purge') or not ident.replace('-','').replace('_','').isalnum():raise SystemExit('invalid arguments')
root=(Path('/opt/mashiro-dict/releases/current/assets')/ident).resolve()
backup=(Path('/opt/mashiro-dict/r2-rollback')/ident).resolve()
index=Path('/opt/mashiro-dict/indexes/packed')/(ident+'.sqlite3')
conn=sqlite3.connect(f'file:{index.as_posix()}?mode=ro',uri=True)
meta=dict(conn.execute('SELECT key,value FROM metadata'))
rows=conn.execute('SELECT path,size,sha256 FROM resources ORDER BY path').fetchall()
conn.close()
if not rows or meta.get('dictionary')!=ident or not meta.get('etag'):raise RuntimeError('unverified or empty index')
if mode=='stage':
    if backup.exists():raise RuntimeError('rollback directory already exists')
    creds=json.loads(Path('/etc/mashiro-dict/r2.json').read_text(encoding='utf-8'))
    s3=boto3.client('s3',endpoint_url=creds['endpoint'],aws_access_key_id=creds['access_key'],aws_secret_access_key=creds['secret_key'],region_name='auto')
    head=s3.head_object(Bucket=creds['bucket'],Key=meta['object_key'])
    if head['ContentLength']!=int(meta['size']) or head['ETag'].strip('"')!=meta['etag']:raise RuntimeError('R2 pack verification failed')
    # Validate the entire source set before moving any files.
    for rel,size,digest in rows:
        path=(root/rel).resolve()
        if not path.is_relative_to(root) or not path.is_file() or path.is_symlink():raise ValueError('unsafe or missing asset')
        data=path.read_bytes()
        if len(data)!=size or hashlib.sha256(data).hexdigest()!=digest:raise RuntimeError('source differs from verified pack: '+rel)
    backup.mkdir(parents=True,mode=0o700)
elif not backup.is_dir():raise RuntimeError('rollback directory does not exist')

moved=[]
try:
    for rel,size,digest in rows:
        path=(root/rel).resolve();saved=(backup/rel).resolve()
        if not path.is_relative_to(root) or not saved.is_relative_to(backup):raise ValueError('unsafe path')
        if mode=='stage':
            saved.parent.mkdir(parents=True,exist_ok=True);os.replace(path,saved);moved.append((saved,path))
        elif mode=='restore':
            if saved.is_file():path.parent.mkdir(parents=True,exist_ok=True);os.replace(saved,path)
        else:
            if not saved.is_file():raise RuntimeError('rollback file is missing: '+rel)
            saved.unlink()
except Exception:
    if mode=='stage':
        for saved,path in reversed(moved):path.parent.mkdir(parents=True,exist_ok=True);os.replace(saved,path)
    raise
if mode in ('purge','restore'):
    for parent,dirs,files in os.walk(backup,topdown=False):Path(parent).rmdir()
print(mode,ident,len(rows),'files',sum(x[1] for x in rows),'bytes',flush=True)
