import hashlib
import io
import json
import sqlite3

import boto3
import pytest

from r2_packed import R2Packed


def test_remote_pack_integrity_and_cache(tmp_path,monkeypatch):
    data=b'actual image content'
    digest=hashlib.sha256(data).hexdigest()
    class Client:
        calls=0
        def get_object(self,**kwargs):
            self.calls+=1
            assert kwargs['Range']==f'bytes=14-{13+len(data)}'
            return {'ResponseMetadata':{'HTTPStatusCode':206},'Body':io.BytesIO(data)}
    client=Client();monkeypatch.setattr(boto3,'client',lambda *args,**kwargs:client)
    credentials=tmp_path/'credentials.json';credentials.write_text(json.dumps({'endpoint':'https://example.com','access_key':'a','secret_key':'b','bucket':'test'}))
    indexes=tmp_path/'indexes';indexes.mkdir();db=sqlite3.connect(indexes/'test.sqlite3')
    db.executescript('CREATE TABLE metadata(key TEXT,value TEXT);CREATE TABLE resources(path TEXT,offset INTEGER,size INTEGER,sha256 TEXT);')
    db.execute('INSERT INTO metadata VALUES(?,?)',('object_key','object'))
    db.execute('INSERT INTO resources VALUES(?,?,?,?)',('nested/one.jpg',14,len(data),digest))
    db.commit();db.close()
    cache=tmp_path/'cache';reader=R2Packed(credentials,indexes,cache)
    assert reader.get('test','nested/one.jpg')==data
    assert reader.get('test','nested/one.jpg')==data
    assert reader.get('test','missing.jpg') is None
    assert client.calls==1
    assert R2Packed(credentials,indexes,cache).get('test','nested/one.jpg')==data
    assert client.calls==1

def test_segmented_locks_are_fixed_size(tmp_path, monkeypatch):
    monkeypatch.setattr(boto3, 'client', lambda *args, **kwargs: object())
    credentials = tmp_path/'credentials.json'
    credentials.write_text(json.dumps({'endpoint':'https://example.com','access_key':'a','secret_key':'b','bucket':'test'}))
    reader = R2Packed(credentials, tmp_path/'indexes', tmp_path/'cache')
    assert len(reader.asset_locks) == 256
    assert reader.asset_locks[hash('same') % 256] is reader.asset_locks[hash('same') % 256]
