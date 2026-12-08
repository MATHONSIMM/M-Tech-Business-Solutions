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
    getSheetByName: n => sheets.get(n) || null,
    insertSheet: n => { const s = new Sheet(n); sheets.set(n, s); return s; },
    getUrl: () => 'about:blank', getName: () => 'M-Tech Operations (local)',
  };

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
      newBlob: (data, type, name) => ({ getAs: () => ({ setName() { return this; }, data, type: 'application/pdf' }) }),
      computeDigest: (alg, s) => toSigned(opts.sha256(typeof s === 'string' ? enc(s) : Uint8Array.from(s, b => b & 255))),
    },
    UrlFetchApp: {
      fetch: url => (opts.fetchStatus ? { getResponseCode: () => opts.fetchStatus(url), getContentText: () => '' } : { getResponseCode: () => 200, getContentText: () => '' }),
      fetchAll: reqs => reqs.map(r => globals.UrlFetchApp.fetch(r.url)),
    },
    ScriptApp: { getProjectTriggers: () => [], deleteTrigger() { }, newTrigger: () => { const c = { timeBased: () => c, everyDays: () => c, atHour: () => c, create: () => ({}) }; return c; } },
    ContentService: { MimeType: { JSON: 'json' }, createTextOutput: s => ({ content: s, setMimeType() { return this; } }) },
  };
  return { globals, sheets, props, cache, mail, save, reset() { sheets.clear(); props.clear(); cache.clear(); mail.length = 0; } };
}
if (typeof module !== 'undefined') module.exports = { createGas };
