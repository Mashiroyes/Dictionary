"""Restore server-local Kojien JPEGs from the verified R2 archive if needed.

Run as root. Requires mdict-utils and boto3 in /opt/mashiro-dict/app/lib.
"""
import hashlib
import json
import os
import sys
import tempfile
from pathlib import Path

sys.path.insert(0,'/opt/mashiro-dict/app/lib')
import boto3
from mdict_utils.base.readmdict import MDD

source='prototype/kojien/kojien-9687b4df.mdd'
expected='9687b4df833c5fc54f1b74794ab267617e91de70c968e7200e1fb6ce3ab62469'
creds=json.loads(Path('/etc/mashiro-dict/r2.json').read_text(encoding='utf-8'))
manifest=json.loads(Path('/opt/mashiro-dict/indexes/kojien-jpg-manifest.json').read_text(encoding='utf-8'))
root=Path('/opt/mashiro-dict/releases/current/assets/kojien').resolve()
client=boto3.client('s3',endpoint_url=creds['endpoint'],aws_access_key_id=creds['access_key'],aws_secret_access_key=creds['secret_key'],region_name='auto')
with tempfile.TemporaryDirectory(prefix='kojien-restore-',dir='/opt/mashiro-dict') as tmp:
    tmp=Path(tmp)
    archive=tmp/'kojien.mdd'
    client.download_file(creds['bucket'],source,str(archive))
    h=hashlib.sha256()
    with archive.open('rb') as file:
        for chunk in iter(lambda:file.read(1024*1024),b''):h.update(chunk)
    if h.hexdigest()!=expected:raise RuntimeError('R2 object SHA-256 mismatch')
    staging=tmp/'assets';staging.mkdir()
    verified=0
    for key,data in MDD(str(archive)).items():
        name=key.decode('utf-8').replace('\\','/').lstrip('/')
        if name not in manifest:continue
        info=manifest[name]
        if len(data)!=info['size'] or hashlib.sha256(data).hexdigest()!=info['sha256']:
            raise RuntimeError('resource mismatch: '+name)
        dest=(staging/name).resolve()
        if not dest.is_relative_to(staging):raise RuntimeError('unsafe asset path')
        dest.parent.mkdir(parents=True,exist_ok=True);dest.write_bytes(data);verified+=1
    if verified!=len(manifest):raise RuntimeError('restored asset count does not match manifest')
    for name in manifest:
        dest=(root/name).resolve()
        if not dest.is_relative_to(root):raise RuntimeError('unsafe target path')
        dest.parent.mkdir(parents=True,exist_ok=True)
        os.replace(staging/name,dest)
    print('restored and verified',verified,'JPEGs')
