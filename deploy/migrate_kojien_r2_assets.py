"""Stage/restore/purge JPEGs only after independently verifying the R2 MDD."""
import hashlib
import json
import os
import sys
from pathlib import Path

root=Path('/opt/mashiro-dict/releases/current/assets/kojien').resolve()
backup=Path('/opt/mashiro-dict/kojien-jpeg-r2-rollback').resolve()
manifest=json.loads(Path('/opt/mashiro-dict/indexes/kojien-jpg-manifest.json').read_text(encoding='utf-8'))
mode=sys.argv[1]
if mode not in ('stage','restore','purge'):raise SystemExit('expected stage, restore or purge')
if mode=='stage' and backup.exists():raise SystemExit('rollback directory already exists')
if mode in ('restore','purge') and not backup.is_dir():raise SystemExit('rollback directory is missing')
if mode=='stage':backup.mkdir(mode=0o700)
count=total=0
for rel,entry in manifest.items():
    source=(root/rel).resolve();saved=(backup/rel).resolve()
    if not source.is_relative_to(root) or not saved.is_relative_to(backup) or source.suffix.lower() not in ('.jpg','.jpeg'):
        raise ValueError('unsafe manifest path')
    if mode=='stage':
        data=source.read_bytes()
        if len(data)!=entry['size'] or hashlib.sha256(data).hexdigest()!=entry['sha256']:
            raise RuntimeError('source changed: '+rel)
        saved.parent.mkdir(parents=True,exist_ok=True)
        os.replace(source,saved)
    elif mode=='restore':
        if saved.is_file():
            source.parent.mkdir(parents=True,exist_ok=True)
            os.replace(saved,source)
    else:
        if not saved.is_file():raise RuntimeError('missing staged backup: '+rel)
        saved.unlink()
    count+=1;total+=entry['size']
if mode in ('restore','purge'):
    for parent,dirs,files in os.walk(backup,topdown=False):
        Path(parent).rmdir()
print(mode,count,'files',total,'bytes',flush=True)
