import io
import json
import sqlite3
import struct
import zlib

import boto3
import pytest

from r2_mdd import R2Mdd


def test_indexed_range_and_cached_read(tmp_path, monkeypatch):
    payload=b'prefix'+b'correct image bytes'+b'suffix'
    block=struct.pack('<I',2)+struct.pack('>I',zlib.adler32(payload)&0xffffffff)+zlib.compress(payload)
    class Client:
        calls=0
        def get_object(self,**kwargs):
            self.calls+=1
            assert kwargs['Range']==f'bytes=100-{99+len(block)}'
            return {'ResponseMetadata':{'HTTPStatusCode':206},'Body':io.BytesIO(block)}
    client=Client()
    monkeypatch.setattr(boto3,'client',lambda *a,**k:client)
    creds=tmp_path/'creds.json';creds.write_text(json.dumps({'endpoint':'https://example.com','access_key':'a','secret_key':'b','bucket':'test'}))
    idx=tmp_path/'index.db';db=sqlite3.connect(idx)
    db.executescript('CREATE TABLE resources(path TEXT,raw_start INTEGER,raw_end INTEGER); CREATE TABLE blocks(id INTEGER,byte_start INTEGER,compressed_size INTEGER,raw_start INTEGER,raw_size INTEGER);')
    db.execute('INSERT INTO resources VALUES(?,?,?)',('image.jpg',6,25))
    db.execute('INSERT INTO blocks VALUES(?,?,?,?,?)',(1,100,len(block),0,len(payload)))
    db.commit();db.close()
    reader=R2Mdd(creds,idx,tmp_path/'cache','object')
    assert reader.get('image.jpg')==b'correct image bytes'
    assert reader.get('image.jpg')==b'correct image bytes'
    assert reader.get('missing.jpg') is None
    assert client.calls==1
    # New instance uses the persistent, checksummed on-disk cache.
    assert R2Mdd(creds,idx,tmp_path/'cache','object').get('image.jpg')==b'correct image bytes'
    assert client.calls==1

def test_segmented_locks_are_fixed_size(tmp_path, monkeypatch):
    monkeypatch.setattr(boto3, 'client', lambda *args, **kwargs: object())
    creds = tmp_path/'creds.json'
    creds.write_text(json.dumps({'endpoint':'https://example.com','access_key':'a','secret_key':'b','bucket':'test'}))
    reader = R2Mdd(creds, tmp_path/'index.db', tmp_path/'cache', 'object')
    assert len(reader.block_locks) == 256
    assert reader.block_locks[hash(123) % 256] is reader.block_locks[hash(123) % 256]
