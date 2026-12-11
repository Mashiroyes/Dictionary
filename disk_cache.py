"""Bounded disk-cache index and lightweight process-local measurements."""
import collections
import threading
import time
from pathlib import Path

class DiskIndex:
    def __init__(self, directory, pattern, limit):
        self.directory=Path(directory); self.pattern=pattern; self.limit=limit
        self.lock=threading.Lock(); self.entries={}; self.total=0
        for path in self.directory.glob(pattern):
            try:
                st=path.stat();self.entries[path.name]=(st.st_size,st.st_mtime);self.total+=st.st_size
            except OSError: pass
    def touched(self,path,size=None):
        now=time.time()
        with self.lock:
            old=self.entries.get(path.name)
            if size is None:
                if old:self.entries[path.name]=(old[0],now)
                return
            if old:self.total-=old[0]
            self.entries[path.name]=(size,now);self.total+=size
            while self.total>self.limit and self.entries:
                name,(length,_) = min(self.entries.items(),key=lambda item:item[1][1])
                try:(self.directory/name).unlink(missing_ok=True)
                except OSError:break
                self.entries.pop(name,None);self.total-=length
    def removed(self,path):
        with self.lock:
            old=self.entries.pop(path.name,None)
            if old:self.total-=old[0]

class Metrics:
    def __init__(self):
        self.lock=threading.Lock();self.counts=collections.Counter();self.latencies=collections.deque(maxlen=128)
    def record(self,key,elapsed=None):
        with self.lock:
            self.counts[key]+=1
            if elapsed is not None:self.latencies.append(elapsed)
    def snapshot(self):
        with self.lock:return {**{k:self.counts[k] for k in ('mem_hit','disk_hit','r2_fetch','error_count')},'latency_ms':list(self.latencies)}


def find_casefold_path(db, path):
    """Only accept a unique normalized match; ambiguous resources fail closed."""
    import unicodedata
    normalized = unicodedata.normalize('NFC', path).casefold()
    matches=[]
    for (candidate,) in db.execute('SELECT path FROM resources'):
        if unicodedata.normalize('NFC', candidate).casefold()==normalized:
            matches.append(candidate)
            if len(matches)>1:return None
    return matches[0] if matches else None


def measured_errors(method):
    from functools import wraps
    @wraps(method)
    def wrapper(self,*args,**kwargs):
        try:return method(self,*args,**kwargs)
        except Exception:
            self.metrics.record('error_count')
            raise
    return wrapper
