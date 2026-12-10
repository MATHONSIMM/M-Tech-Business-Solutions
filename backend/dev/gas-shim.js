/**
 * Stand-ins for the Google Apps Script services the backend uses (SpreadsheetApp, PropertiesService, CacheService,
 * LockService, Utilities, MailApp, UrlFetchApp, ScriptApp, ContentService, Session).
 * Used by backend/dev/mock-server.js (Node tests) and bundled into wwwroot/js/demo-backend.js (the browser demo).
 *
 * createGas({ owner, sha256, uuid, onMail, store }) returns the globals.
 *   store: optional { load(): object|null, save(object) } to persist sheets, properties and cache (browser localStorage).
 */
function createGas(opts) {
  opts = opts || {};
  const sheets = new Map(), props = new Map(), cache = new Map(), mail = [];
  const toSigned = arr => Array.from(arr, b => (b > 127 ? b - 256 : b));
  const enc = s => { const b = unescape(encodeURIComponent(String(s))); const o = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) o[i] = b.charCodeAt(i); return o; };

  class Range {
    constructor(sheet, r, c, nr, nc) { Object.assign(this, { sheet, r, c, nr: nr || 1, nc: nc || 1 }); }
    setValues(vals) { vals.forEach((row, i) => row.forEach((v, j) => this.sheet.set(this.r + i, this.c + j, v))); return this; }
    setValue(v) { this.sheet.set(this.r, this.c, v); return this; }
    getValues() { return Array.from({ length: this.nr }, (_, i) => Array.from({ length: this.nc }, (_, j) => this.sheet.get(this.r + i, this.c + j))); }
    setFontWeight() { return this; } setBackground() { return this; } setFontColor() { return this; }
  }
  class Sheet {
    constructor(name, rows) { this.name = name; this.rows = rows || []; this.hidden = false; }
    set(r, c, v) { if (typeof v === 'string' && v[0] === "'") v = v.slice(1); while (this.rows.length < r) this.rows.push([]); const row = this.rows[r - 1]; while (row.length < c) row.push(''); row[c - 1] = v; }
    get(r, c) { const v = (this.rows[r - 1] || [])[c - 1]; return v === undefined || v === null ? '' : v; }
    width() { return Math.max(1, ...this.rows.map(r => r.length)); }
    getDataRange() { const w = this.width(); const rows = this.rows.length ? this.rows : [[]]; return { getValues: () => rows.map(r => Array.from({ length: w }, (_, i) => (r[i] === undefined || r[i] === null ? '' : r[i]))) }; }
    appendRow(row) { this.rows.push(row.map(v => (typeof v === 'string' && v[0] === "'" ? v.slice(1) : v))); return this; }
    getLastRow() { return this.rows.length; }
    getLastColumn() { return this.rows.length ? this.rows[0].length : 0; }
    deleteRow(i) { this.rows.splice(i - 1, 1); }
    getRange(r, c, nr, nc) { return new Range(this, r, c, nr, nc); }
    setFrozenRows() { } hideSheet() { this.hidden = true; }
  }

  // persistence (browser demo)
  const reviveDate = v => (v && typeof v === 'object' && v.__d ? new Date(v.__d) : v);
  function load() {
    const data = opts.store && opts.store.load();
    if (!data) return;
    Object.keys(data.sheets || {}).forEach(n => sheets.set(n, new Sheet(n, data.sheets[n].map(r => r.map(reviveDate)))));
    Object.keys(data.props || {}).forEach(k => props.set(k, data.props[k]));
    Object.keys(data.cache || {}).forEach(k => cache.set(k, data.cache[k]));
  }
  function save() {
    if (!opts.store) return;
    const out = { sheets: {}, props: {}, cache: {} };
    sheets.forEach((s, n) => { out.sheets[n] = s.rows.map(r => r.map(v => (v instanceof Date ? { __d: v.toISOString() } : v))); });
    props.forEach((v, k) => { out.props[k] = v; });
    const now = Date.now();
    cache.forEach((v, k) => { if (v.exp > now) out.cache[k] = v; });
    opts.store.save(out);
  }
  load();

  const spreadsheet = {
    getId: () => drive._sheetId,
    getSheetByName: n => sheets.get(n) || null,
    insertSheet: n => { const s = new Sheet(n); sheets.set(n, s); return s; },
    getUrl: () => 'about:blank', getName: () => 'M-Tech Operations (local)',
  };

  // In-memory Google Drive stand-in: folders and files with ids, parents and trash (never touches a real Drive).
  const dnodes = new Map(); let dseq = 0;
  const iter = list => { let i = 0; return { hasNext: () => i < list.length, next: () => list[i++] }; };
  const live = (pid, kind) => [...dnodes.values()].filter(n => n.parent === pid && n.kind === kind && !n.trashed).map(n => n.api);
  const dnode = (kind, name, parent, extra) => {
    const id = 'drv' + kind[0] + (++dseq) + 'x' + Math.random().toString(36).slice(2, 8);
    const n = Object.assign({ id, kind, name, parent, trashed: false, desc: '', updated: new Date() }, extra || {});
    n.api = {
      getId: () => id, getName: () => n.name, setName: v => { n.name = v; return n.api; }, isTrashed: () => n.trashed, setTrashed: v => { n.trashed = !!v; return n.api; },
      getUrl: () => 'https://drive.google.com/' + (kind === 'folder' ? 'drive/folders/' : 'file/d/') + id, getParents: () => iter(n.parent && dnodes.has(n.parent) ? [dnodes.get(n.parent).api] : []),
      getFoldersByName: nm => iter(live(id, 'folder').filter(f => f.getName() === nm)), getFilesByName: nm => iter(live(id, 'file').filter(f => f.getName() === nm)), getFolders: () => iter(live(id, 'folder')), getFiles: () => iter(live(id, 'file')),
      createFolder: nm => dnode('folder', nm, id).api,
      createFile: blob => dnode('file', blob.name, id, { size: (blob.bytes || []).length, mime: blob.type, bytes: blob.bytes || [] }).api,
      getSize: () => n.size || 0, getMimeType: () => n.mime || 'application/vnd.google-apps.folder', getLastUpdated: () => n.updated,
      setDescription: v => { n.desc = v; return n.api; }, getDescription: () => n.desc,
      getThumbnail: () => null, getBlob: () => ({ getBytes: () => n.bytes || [], getContentType: () => n.mime }),
    };
    dnodes.set(id, n); return n;
  };
  const droot = dnode('folder', 'My Drive', null), dsheet = dnode('file', 'M-Tech Operations', droot.id, { mime: 'application/vnd.google-apps.spreadsheet' });
  const dget = (id, kind) => { const n = dnodes.get(String(id)); if (!n || n.kind !== kind) throw new Error('No item with the given ID could be found.'); return n.api; };
  const drive = { getRootFolder: () => droot.api, getFolderById: id => dget(id, 'folder'), getFileById: id => dget(id, 'file'), _nodes: dnodes, _sheetId: dsheet.id };
  const globals = {
    console,
    SpreadsheetApp: { getActiveSpreadsheet: () => spreadsheet, getUi: () => { throw new Error('No UI here'); } },
    PropertiesService: { getScriptProperties: () => ({ getProperty: k => (props.has(k) ? props.get(k) : null), setProperty: (k, v) => props.set(k, String(v)), deleteProperty: k => props.delete(k) }) },
    CacheService: { getScriptCache: () => ({
      get: k => { const e = cache.get(k); if (!e) return null; if (e.exp < Date.now()) { cache.delete(k); return null; } return e.v; },
      put: (k, v, sec) => cache.set(k, { v: String(v), exp: Date.now() + (sec || 600) * 1000 }),
      remove: k => cache.delete(k),
      getAll(keys) { const o = {}; keys.forEach(k => { const v = this.get(k); if (v !== null) o[k] = v; }); return o; },
      putAll(obj, sec) { Object.keys(obj).forEach(k => this.put(k, obj[k], sec)); },
    }) },
    LockService: { getScriptLock: () => ({ waitLock() { }, releaseLock() { } }) },
    Session: { getEffectiveUser: () => ({ getEmail: () => opts.owner || 'owner@example.com' }) },
    MailApp: {
      sendEmail: m => { mail.push(Object.assign({ time: new Date().toISOString() }, m)); if (opts.onMail) opts.onMail(m); },
      getRemainingDailyQuota: () => 100,
    },
    Utilities: {
      getUuid: () => opts.uuid(),
      DigestAlgorithm: { SHA_256: 'sha256' },
      newBlob: (data, type, name) => ({ bytes: data, type, name, getAs: () => ({ setName() { return this; }, data, type: 'application/pdf' }) }),
      base64Encode: bytes => { if (typeof Buffer !== 'undefined') return Buffer.from(bytes.map(x => x & 255)).toString('base64'); let bin = ''; bytes.forEach(x => { bin += String.fromCharCode(x & 255); }); return btoa(bin); },
      base64Decode: b64 => { if (typeof Buffer !== 'undefined') return Array.from(Buffer.from(b64, 'base64')); const bin = atob(b64), out = new Array(bin.length); for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i); return out; },
      computeDigest: (alg, s) => toSigned(opts.sha256(typeof s === 'string' ? enc(s) : Uint8Array.from(s, b => b & 255))),
    },
    UrlFetchApp: {
      fetch: url => (opts.fetchStatus ? { getResponseCode: () => opts.fetchStatus(url), getContentText: () => '' } : { getResponseCode: () => 200, getContentText: () => '' }),
      fetchAll: reqs => reqs.map(r => globals.UrlFetchApp.fetch(r.url)),
    },
    ScriptApp: { getProjectTriggers: () => [], deleteTrigger() { }, newTrigger: () => { const c = { timeBased: () => c, everyDays: () => c, atHour: () => c, create: () => ({}) }; return c; } },
    Logger: { log: () => { } },
    DriveApp: drive,
    ContentService: { MimeType: { JSON: 'json' }, createTextOutput: s => ({ content: s, setMimeType() { return this; } }) },
  };
  return { globals, sheets, props, cache, mail, save, reset() { sheets.clear(); props.clear(); cache.clear(); mail.length = 0; [...dnodes.keys()].forEach(k => { if (k !== droot.id && k !== dsheet.id) dnodes.delete(k); }); }, drive };
}
if (typeof module !== 'undefined') module.exports = { createGas };
