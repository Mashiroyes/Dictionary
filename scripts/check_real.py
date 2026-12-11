import json
import os
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
os.environ['DICT_DATA_DIR'] = str(Path(__file__).resolve().parents[1] / 'data/release-1')
os.environ['DICT_AUTH_TOKEN'] = 'test'
from fastapi.testclient import TestClient
import dict_server

client = TestClient(dict_server.app, headers={'Authorization':'Bearer test'})
for query in ('went', 'love', '食べさせられた', '食べる', '日本'):
    response = client.get('/api/dict/lookup', params={'q':query})
    rows = response.json()
    print(query, response.status_code, [(x['dict_id'],x['key'],x['resolved_key'], len(x['html'])) for x in rows[:12]], flush=True)
