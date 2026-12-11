"""Read exact indexed media byte ranges from private, immutable R2 pack objects."""
import collections
import hashlib
import json
import os
import sqlite3
import threading
import time
from disk_cache import DiskIndex, Metrics, measured_errors
from disk_cache import find_casefold_path
import unicodedata
from pathlib import Path

import boto3
from botocore.config import Config


class R2Packed:
    def __init__(self,credentials,index_dir,cache_dir,max_cache=128*1024*1024):
        creds=json.loads(Path(credentials).read_text(encoding='utf-8'))
        self.client=boto3.client('s3',endpoint_url=creds['endpoint'],aws_access_key_id=creds['access_key'],aws_secret_access_key=creds['secret_key'],region_name='auto',config=Config(connect_timeout=4,read_timeout=15,retries={'max_attempts':2}))
        self.bucket=creds['bucket'];self.index_dir=Path(index_dir);self.cache_dir=Path(cache_dir)
        self.cache_dir.mkdir(parents=True,exist_ok=True);self.max_cache=max_cache
        self.disk_index=DiskIndex(self.cache_dir,'asset-*',max_cache);self.metrics=Metrics()
        self.lock=threading.Lock();self.asset_locks=[threading.Lock() for _ in range(256)];self.mem=collections.OrderedDict();self.mem_bytes=0

    def _metadata(self,ident,path):
        index=self.index_dir/(ident+'.sqlite3')
        if not index.is_file():return None
        with sqlite3.connect(f'file:{index.as_posix()}?mode=ro',uri=True) as db:
            row=db.execute('SELECT offset,size,sha256 FROM resources WHERE path=?',(unicodedata.normalize('NFC',path),)).fetchone()
            if row is None:
                match=find_casefold_path(db,unicodedata.normalize('NFC',path))
                if match is None:return None
                row=db.execute('SELECT offset,size,sha256 FROM resources WHERE path=?',(match,)).fetchone()
            key=db.execute("SELECT value FROM metadata WHERE key='object_key'").fetchone()
        if key is None:raise RuntimeError('R2 asset pack metadata missing')
        return key[0],*row

    def _read_cache(self,digest,size):
        path=self.cache_dir/('asset-'+digest)
        try:
            data=path.read_bytes()
            if len(data)!=size or hashlib.sha256(data).hexdigest()!=digest:
                path.unlink(missing_ok=True);self.disk_index.removed(path);return None
            os.utime(path,None);self.disk_index.touched(path);self.metrics.record('disk_hit');return data
        except OSError:return None

    def _save_cache(self,digest,data):
        path=self.cache_dir/('asset-'+digest)
        tmp=self.cache_dir/f'.asset-{digest}.{threading.get_ident()}.tmp'
        try:
            tmp.write_bytes(data);os.replace(tmp,path)
            self.disk_index.touched(path,len(data))
        except OSError:tmp.unlink(missing_ok=True)

    @measured_errors
    def get(self,ident,path):
        meta=self._metadata(ident,path)
        if meta is None:return None
        key,offset,size,digest=meta
        if size<=0 or offset<0:raise RuntimeError('invalid asset range')
        with self.lock:
            if digest in self.mem:
                self.mem.move_to_end(digest);self.metrics.record('mem_hit');return self.mem[digest]
            lock=self.asset_locks[hash(digest) % len(self.asset_locks)]
        with lock:
            with self.lock:
                if digest in self.mem:
                    self.mem.move_to_end(digest);self.metrics.record('mem_hit');return self.mem[digest]
            data=self._read_cache(digest,size)
            if data is None:
                start=time.monotonic()
                try: result=self.client.get_object(Bucket=self.bucket,Key=key,Range=f'bytes={offset}-{offset+size-1}')
                except Exception:
                    raise
                self.metrics.record('r2_fetch',(time.monotonic()-start)*1000)
                if result['ResponseMetadata']['HTTPStatusCode']!=206:raise RuntimeError('R2 did not honor byte range')
                with result['Body'] as stream:data=stream.read(size+1)
                if len(data)!=size or hashlib.sha256(data).hexdigest()!=digest:raise RuntimeError('R2 asset checksum mismatch')
                self._save_cache(digest,data)
            with self.lock:
                if len(data)<=16*1024*1024:
                    self.mem[digest]=data;self.mem_bytes+=len(data)
                    while self.mem_bytes>16*1024*1024:
                        _,old=self.mem.popitem(last=False);self.mem_bytes-=len(old)
            return data
