export const notesKey = 'dict_word_notes_v1';
export const normalizeWord = word => word.normalize('NFKC').trim().toLowerCase();
export function readNotes(storage, strict = false) {
  try {
    storage = storage || globalThis.localStorage;
    const parsed = JSON.parse(storage.getItem(notesKey) || '{}');
    if (parsed.version === undefined && Object.keys(parsed).length === 0) return {};
    if (parsed.version !== 1 || !parsed.notes || typeof parsed.notes !== 'object' || Array.isArray(parsed.notes)) throw new Error('笔记数据格式无效');
    const entries = Object.entries(parsed.notes);
    const valid = entries.filter(([key, n]) => n && typeof n.word === 'string' && typeof n.content === 'string' && Number.isFinite(n.updatedAt) && Number.isFinite(n.createdAt) && key === normalizeWord(n.word));
    if (strict && valid.length !== entries.length) throw new Error('笔记数据格式无效');
    return Object.fromEntries(valid);
  } catch (error) { if (strict) throw new Error('无法读取笔记，请检查浏览器存储或备份'); return {}; }
}
export function updateNote(word, content, storage, now = Date.now()) {
  try { storage = storage || globalThis.localStorage; } catch { throw new Error('无法访问浏览器存储，笔记未保存'); }
  const key = normalizeWord(word); if (!key) throw new Error('词头不能为空');
  const notes = readNotes(storage, true), old = Object.hasOwn(notes,key) ? notes[key] : null;
  if (!content.trim()) delete notes[key];
  else Object.defineProperty(notes,key,{value:{word: old?.word || word.trim(), content, createdAt: old?.createdAt ?? now, updatedAt: now},enumerable:true,writable:true,configurable:true});
  try { storage.setItem(notesKey, JSON.stringify({version:1, notes})); }
  catch (error) { throw new Error(error?.name === 'QuotaExceededError' ? '浏览器存储空间不足，笔记未保存' : '无法写入浏览器存储，笔记未保存'); }
  return notes;
}
export function mergeNotes(imported, storage) {
  try { storage = storage || globalThis.localStorage; } catch { throw new Error('无法访问浏览器存储，导入未完成'); }
  if (!imported || imported.version !== 1 || !imported.notes || typeof imported.notes !== 'object' || Array.isArray(imported.notes)) throw new Error('备份格式无效');
  const notes = readNotes(storage, true);
  for (const [key, item] of Object.entries(imported.notes)) {
    if (!item || typeof item.word !== 'string' || typeof item.content !== 'string' || !item.content.trim() || key !== normalizeWord(item.word) || !Number.isFinite(item.createdAt) || !Number.isFinite(item.updatedAt)) throw new Error('备份包含无效笔记，未导入');
    if (!Object.hasOwn(notes, key) || item.updatedAt > notes[key].updatedAt) Object.defineProperty(notes,key,{value:{word:item.word,content:item.content,createdAt:item.createdAt,updatedAt:item.updatedAt},enumerable:true,writable:true,configurable:true});
  }
  try { storage.setItem(notesKey, JSON.stringify({version:1,notes})); } catch (error) { throw new Error(error?.name === 'QuotaExceededError' ? '浏览器存储空间不足，导入未完成' : '无法写入浏览器存储，导入未完成'); }
  return notes;
}
export function notesTsv(notes) { return Object.values(notes).map(n => [n.word,n.content].map(s => '"' + s.replace(/\r\n?/g,'\n').replace(/"/g,'""') + '"').join('\t')).join('\r\n'); }
