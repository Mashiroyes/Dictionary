"""Bounded, checked, read-only R2 access to indexed MDict v1/v2 resource blocks."""
import collections
import json
import os
import sqlite3
import struct
import threading
import time
from disk_cache import DiskIndex, Metrics, measured_errors
from disk_cache import find_casefold_path
import unicodedata
import zlib
from pathlib import Path

import boto3
from botocore.config import Config


class R2Mdd:
    def __init__(self, credentials_path, index_path, cache_dir, bucket_key, max_cache=128*1024*1024):
        creds=json.loads(Path(credentials_path).read_text(encoding='utf-8'))
        self.client=boto3.client('s3',endpoint_url=creds['endpoint'],aws_access_key_id=creds['access_key'],aws_secret_access_key=creds['secret_key'],region_name='auto',config=Config(connect_timeout=4,read_timeout=15,retries={'max_attempts':2}))
        self.bucket=creds['bucket']
        self.key=bucket_key
        self.index_path=Path(index_path)
        self.cache_dir=Path(cache_dir)
        self.cache_dir.mkdir(parents=True,exist_ok=True)
        self.max_cache=max_cache
        self.disk_index=DiskIndex(self.cache_dir,'kojien-9687b4df-*.block',max_cache)
        self.metrics=Metrics()
        self.lock=threading.Lock()
        self.block_locks=[threading.Lock() for _ in range(256)]
        self.mem=collections.OrderedDict()
        self.mem_bytes=0

    def _cache_path(self, block_id):
        return self.cache_dir / f'kojien-9687b4df-{block_id}.block'

    def _disk_get(self,block_id,raw_size):
        path=self._cache_path(block_id)
        try:
            data=path.read_bytes()
            if len(data)!=raw_size+4 or zlib.adler32(data[4:])&0xffffffff!=struct.unpack('>I',data[:4])[0]:
                path.unlink(missing_ok=True)
                self.disk_index.removed(path)
                return None
            os.utime(path,None)
            self.disk_index.touched(path);self.metrics.record('disk_hit')
            return data[4:]
        except OSError:
            return None

    def _disk_put(self,block_id,data):
        path=self._cache_path(block_id)
        tmp=self.cache_dir / f'.{path.name}.{threading.get_ident()}.tmp'
        try:
            tmp.write_bytes(struct.pack('>I',zlib.adler32(data)&0xffffffff)+data)
            os.replace(tmp,path)
            self.disk_index.touched(path,len(data)+4)
        except OSError:
            tmp.unlink(missing_ok=True)

    def _block(self,row):
        ident,start,size,raw_start,raw_size=row
        with self.lock:
            if ident in self.mem:
                self.mem.move_to_end(ident)
                self.metrics.record('mem_hit')
                return self.mem[ident]
            lock=self.block_locks[hash(ident) % len(self.block_locks)]
        # Concurrent requests for different images can proceed in parallel.
        with lock:
            with self.lock:
                if ident in self.mem:
                    self.mem.move_to_end(ident)
                    self.metrics.record('mem_hit')
                    return self.mem[ident]
            decoded=self._disk_get(ident,raw_size)
            if decoded is None:
                began=time.monotonic()
                try: response=self.client.get_object(Bucket=self.bucket,Key=self.key,Range=f'bytes={start}-{start+size-1}')
                except Exception:
                    raise
                self.metrics.record('r2_fetch',(time.monotonic()-began)*1000)
                if response['ResponseMetadata']['HTTPStatusCode']!=206:
                    raise RuntimeError('R2 did not honor the byte range')
                with response['Body'] as body:data=body.read(size+1)
                if len(data)!=size or struct.unpack('<I',data[:4])[0]!=2:
                    raise RuntimeError('unsupported or truncated MDD block')
                decoded=zlib.decompress(data[8:])
                if len(decoded)!=raw_size or zlib.adler32(decoded)&0xffffffff!=struct.unpack('>I',data[4:8])[0]:
                    raise RuntimeError('MDD block checksum mismatch')
                self._disk_put(ident,decoded)
            with self.lock:
                if len(decoded)<=16*1024*1024:
                    self.mem[ident]=decoded;self.mem_bytes+=len(decoded)
                    while self.mem_bytes>16*1024*1024:
                        _,old=self.mem.popitem(last=False);self.mem_bytes-=len(old)
            return decoded

    @measured_errors
    def get(self,path):
        path=unicodedata.normalize('NFC',path.replace('\\','/').lstrip('/'))
        with sqlite3.connect(f'file:{self.index_path.as_posix()}?mode=ro',uri=True) as db:
            result=db.execute('SELECT raw_start,raw_end FROM resources WHERE path=?',(path,)).fetchone()
            if result is None:
                match=find_casefold_path(db,path)
                if match is None:return None
                result=db.execute('SELECT raw_start,raw_end FROM resources WHERE path=?',(match,)).fetchone()
            begin,end=result
            rows=db.execute('SELECT id,byte_start,compressed_size,raw_start,raw_size FROM blocks WHERE raw_start<? AND raw_start+raw_size>? ORDER BY raw_start',(end,begin)).fetchall()
        chunks=[]
        for row in rows:
            decoded=self._block(row);base=row[3]
            chunks.append(decoded[max(begin,base)-base:min(end,base+row[4])-base])
        result=b''.join(chunks)
        if len(result)!=end-begin:raise RuntimeError('incomplete MDD resource')
        return result
