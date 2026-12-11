"""Build a deterministic, indexed pack of a dictionary's existing media assets.

Fonts, stylesheets, scripts, and tiny icons stay local. Never deletes source files.
"""
import argparse
import hashlib
import json
import os
import sqlite3
import unicodedata
from pathlib import Path

parser=argparse.ArgumentParser()
parser.add_argument('dict_id')
parser.add_argument('outdir')
args=parser.parse_args()
if not args.dict_id.replace('-','').replace('_','').isalnum():raise ValueError('invalid dictionary id')
root=Path('/opt/mashiro-dict/releases/current/assets',args.dict_id).resolve()
out=Path(args.outdir).resolve()
if out.exists():raise ValueError('output directory already exists')
if not root.is_dir():raise ValueError('dictionary directory not found')
out.mkdir(parents=True)
media={'.jpg','.jpeg','.png','.webp','.mp3','.opus','.ogg','.wav','.m4a'}
minimum=16384
audio={'.mp3','.opus','.ogg','.wav','.m4a'}
files=sorted((p for p in root.rglob('*') if p.is_file() and not p.is_symlink() and p.suffix.lower() in media and (p.suffix.lower() in audio or p.stat().st_size>=minimum)),key=lambda p:p.relative_to(root).as_posix())
db=sqlite3.connect(out/'index.sqlite3')
db.executescript('CREATE TABLE metadata(key TEXT PRIMARY KEY,value TEXT NOT NULL); CREATE TABLE resources(path TEXT PRIMARY KEY,offset INTEGER NOT NULL,size INTEGER NOT NULL,sha256 TEXT NOT NULL);')
total_hash=hashlib.sha256()
with (out/'assets.pack').open('wb') as dest:
    for number,path in enumerate(files,1):
        rel=unicodedata.normalize('NFC',path.relative_to(root).as_posix())
        start=dest.tell();asset_hash=hashlib.sha256()
        with path.open('rb') as src:
            for chunk in iter(lambda:src.read(1024*1024),b''):
                dest.write(chunk);asset_hash.update(chunk);total_hash.update(chunk)
        size=dest.tell()-start
        db.execute('INSERT INTO resources VALUES(?,?,?,?)',(rel,start,size,asset_hash.hexdigest()))
        if number%2000==0: print(args.dict_id,number,'/',len(files),flush=True)
key=f'packed/{args.dict_id}/{total_hash.hexdigest()}.pack'
db.executemany('INSERT INTO metadata VALUES(?,?)',[('dictionary',args.dict_id),('object_key',key),('sha256',total_hash.hexdigest()),('size',str((out/'assets.pack').stat().st_size))])
db.commit();db.close()
print(json.dumps({'dictionary':args.dict_id,'files':len(files),'bytes':(out/'assets.pack').stat().st_size,'sha256':total_hash.hexdigest()}),flush=True)
