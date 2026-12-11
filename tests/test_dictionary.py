import importlib
import json
import sqlite3

import pytest
from fastapi.testclient import TestClient


@pytest.fixture
def service(tmp_path, monkeypatch):
    monkeypatch.setenv('DICT_DATA_DIR', str(tmp_path))
    monkeypatch.setenv('DICT_AUTH_TOKEN', 'test-secret')
    monkeypatch.delenv('DICT_TRUST_AUTHENTICATED_PROXY', raising=False)
    import dict_server
    mod = importlib.reload(dict_server)
    db = sqlite3.connect(tmp_path / 'dictionary.sqlite3')
    db.executescript('''CREATE TABLE dictionaries(id TEXT PRIMARY KEY,name TEXT,lang TEXT,priority INTEGER,css TEXT);
       CREATE TABLE entries(id INTEGER PRIMARY KEY,dict_id TEXT,key TEXT,key_norm TEXT,content TEXT);
       CREATE INDEX ix ON entries(dict_id,key_norm);''')
    db.executemany('INSERT INTO dictionaries VALUES(?,?,?,?,?)', [('en','English','en',1,'[]'),('ja','日本語','ja',2,'[]')])
    rows = [('en','go','go','<p>go</p>'),('ja','食べる','食べる','<p>食べる</p>'),('en','alias','alias','@@@LINK=go'),('en','loop1','loop1','@@@LINK=loop2'),('en','loop2','loop2','@@@LINK=loop1')]
    db.executemany('INSERT INTO entries(dict_id,key,key_norm,content) VALUES(?,?,?,?)', rows)
    db.commit()
    db.close()
    return mod, TestClient(mod.app, headers={'Authorization':'Bearer test-secret'})


def test_english_and_japanese_inflections(service):
    mod, client = service
    assert any(x['resolved_key'] == 'go' and not x['exact'] for x in client.get('/api/dict/lookup', params={'q':'went'}).json())
    assert any(x['resolved_key'] == '食べる' for x in client.get('/api/dict/lookup', params={'q':'食べさせられた'}).json())


def test_redirect_and_cycle(service):
    mod, client = service
    assert client.get('/api/dict/lookup',params={'q':'alias'}).json()[0]['resolved_key'] == 'go'
    assert client.get('/api/dict/lookup',params={'q':'loop1'}).json() == []


def test_rewrite_and_security(service):
    mod, _ = service
    result = mod.rewrite_html('<a href="entry://食べる">entry</a><a href="sound://pron/a.spx">listen</a><img src="img/a.png"><script>alert(1)</script>', 'ja')
    assert 'data-dict-entry="食べる"' in result
    assert 'data-dict-sound="/dict-assets/ja/pron/a.mp3"' in result
    assert 'src="/dict-assets/ja/img/a.png"' in result
    assert '<script' not in result
    assert mod.asset_url('ja', '../../etc/passwd') is None


def test_auth(service):
    mod, client = service
    assert TestClient(mod.app).get('/api/dict/list').status_code == 401
    assert len(client.get('/api/dict/list').json()) == 2


def test_remote_failure_falls_back_to_local(service, tmp_path, monkeypatch):
    mod, client = service
    class BrokenRemote:
        def get(self,path):raise RuntimeError('simulated offline')
    monkeypatch.setattr(mod,'remote_kojien',BrokenRemote())
    root=tmp_path/'assets'/'kojien';root.mkdir(parents=True)
    (root/'sample.jpg').write_bytes(b'local-image')
    assert client.get('/dict-assets/kojien/sample.jpg').content==b'local-image'
    assert client.get('/dict-assets/kojien/absent.jpg').status_code==503


def test_packed_audio_range_and_failure(service,tmp_path,monkeypatch):
    mod,client=service
    class Remote:
        def get(self,ident,path):
            if path=='failure.mp3':raise RuntimeError('offline')
            return b'0123456789' if path=='audio.mp3' else None
    idx=tmp_path/'indexes';idx.mkdir();(idx/'en.sqlite3').touch()
    monkeypatch.setenv('DICT_R2_PACKED','1')
    monkeypatch.setenv('DICT_R2_PACKED_INDEXES',str(idx))
    monkeypatch.setattr(mod,'remote_packed',Remote())
    result=client.get('/dict-assets/en/audio.mp3',headers={'Range':'bytes=2-4'})
    assert result.status_code==206 and result.content==b'234'
    assert result.headers['content-range']=='bytes 2-4/10'
    assert client.get('/dict-assets/en/audio.mp3',headers={'Range':'bytes=100-200'}).status_code==416
    assert client.get('/dict-assets/en/failure.mp3').status_code==503

def test_empty_and_anchored_redirects(service):
    mod, client = service
    with sqlite3.connect(mod.DB) as db:
        db.executemany('INSERT INTO entries(dict_id,key,key_norm,content) VALUES(?,?,?,?)', [('en','empty','empty','@@@LINK=  '),('en','anchored','anchored','@@@LINK=go#section')])
    assert client.get('/api/dict/lookup', params={'q':'empty'}).json() == []
    assert client.get('/api/dict/lookup', params={'q':'anchored'}).json()[0]['resolved_key'] == 'go'


def test_entry_anchor_stays_local(service):
    mod, _ = service
    html = mod.rewrite_html('<a href="entry://#meaning">jump</a>', 'ja')
    assert 'href="#meaning"' in html
    assert 'data-dict-entry' not in html
