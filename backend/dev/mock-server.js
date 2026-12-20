#!/usr/bin/env node
/**
 * Local test server: runs the real Apps Script backend (backend/apps-script/*.gs) in Node with in-memory
 * stand-ins for Google's services (gas-shim.js). Nothing is saved; restart = empty database.
 *
 *   node backend/dev/mock-server.js                 # http://127.0.0.1:8787, owner owner@example.com
 *   OWNER=me@example.com PORT=8787 node backend/dev/mock-server.js
 *
 * Test-only helpers: GET /__mail (sent emails, sign-in codes), GET /__seed?what=current|demo|removedemo,
 * GET /__sheet?name=Leads, GET /__totp?email=… (current authenticator code for a user, from the stored secret).
 */
const http = require('http'), fs = require('fs'), path = require('path'), vm = require('vm'), crypto = require('crypto');
const { createGas } = require('./gas-shim.js');

const PORT = Number(process.env.PORT || 8787);
const OWNER = (process.env.OWNER || 'owner@example.com').toLowerCase();
const down = new Set((process.env.DOWN_URLS || '').split(',').filter(Boolean));

const gas = createGas({
  owner: OWNER,
  sha256: bytes => crypto.createHash('sha256').update(Buffer.from(bytes)).digest(),
  uuid: () => crypto.randomUUID(),
  onMail: m => { const code = /letter-spacing:4px">(\d{6})</.exec(m.htmlBody || ''); console.log(`[mail] to ${m.to}: ${m.subject}${code ? '  (code ' + code[1] + ')' : ''}`); },
  fetchStatus: url => (down.has(url) ? 503 : 200),
});
const context = Object.assign({}, gas.globals);
vm.createContext(context);
const FILES = ['Vendor.gs', 'VendorEC.gs', 'Security.gs', 'Core.gs', 'Ops.gs', 'Seed.gs', 'Knowledge.gs', 'Pricing.gs', 'Advisor.gs', 'Accept.gs', 'Files.gs', 'Portal.gs', 'Passkeys.gs'];
const code = FILES.map(f => fs.readFileSync(path.join(__dirname, '..', 'apps-script', f), 'utf8')).join('\n;\n');
vm.runInContext(code + '\n;this.__api = { handle_, setup, loadCurrentWork_, loadDemo_, removeDemo_, findUser_, decrypt_, totpAt_, dailySystemCheck };', context, { filename: 'MTech-Backend.gs' });
gas.props.set('SITE_URL', process.env.SITE_URL || 'http://127.0.0.1:5300');
console.log(context.__api.setup());

http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Content-Type', 'application/json');
  if (req.method === 'OPTIONS') { res.setHeader('Access-Control-Allow-Headers', 'Content-Type'); res.end(); return; }
  const u = new URL(req.url, 'http://x');
  if (req.method === 'GET' && u.pathname === '/__mail') { res.end(JSON.stringify(gas.mail)); return; }
  if (req.method === 'GET' && u.pathname === '/__seed') {
    const w = u.searchParams.get('what');
    const out = w === 'demo' ? context.__api.loadDemo_() : w === 'removedemo' ? context.__api.removeDemo_() : w === 'check' ? context.__api.dailySystemCheck() : context.__api.loadCurrentWork_();
    res.end(JSON.stringify({ out })); return;
  }
  if (req.method === 'GET' && u.pathname === '/__sheet') { const s = gas.sheets.get(u.searchParams.get('name')); res.end(JSON.stringify(s ? s.rows : [])); return; }
  if (req.method === 'GET' && u.pathname === '/__totp') {
    const usr = context.__api.findUser_(u.searchParams.get('email'));
    const secret = usr && usr.MfaSecret ? context.__api.decrypt_(usr.MfaSecret) : u.searchParams.get('secret');
    res.end(JSON.stringify({ code: secret ? context.__api.totpAt_(secret, Math.floor(Date.now() / 30000)) : null })); return;
  }
  if (req.method === 'GET') { res.end(JSON.stringify({ ok: true, data: { name: 'M-Tech mock backend' } })); return; }
  let body = '';
  req.on('data', c => { body += c; if (body.length > 25e6) req.destroy(); });
  req.on('end', () => {
    let parsed = {};
    try { parsed = JSON.parse(body || '{}'); } catch (e) { res.end(JSON.stringify({ ok: false, error: 'Bad request' })); return; }
    try { res.end(JSON.stringify(context.__api.handle_(parsed))); }
    catch (e) { console.error(e); res.statusCode = 500; res.end(JSON.stringify({ ok: false, error: String(e) })); }
  });
}).listen(PORT, '127.0.0.1', () => console.log(`M-Tech mock backend on http://127.0.0.1:${PORT} (owner ${OWNER})`));
