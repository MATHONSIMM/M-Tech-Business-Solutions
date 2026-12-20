/* Browser test for Face ID / passkeys with Chrome's virtual authenticator.
   node backend/dev/mock-server.js &  then run the site on http://localhost:5217 with Site__ApiUrl=http://127.0.0.1:8787, then: NODE_PATH=<playwright-core> node backend/dev/passkey-browser-test.js */
const { chromium } = require('playwright-core');
const API = 'http://127.0.0.1:8787', S = 'http://localhost:5217', OWNER = 'owner@example.com', PW = 'Owner-pass-2026';
const call = async (action, b = {}) => (await (await fetch(API, { method: 'POST', body: JSON.stringify(Object.assign({ action }, b)) })).json());
const get = async p => (await fetch(API + p)).json();
(async () => {
  await call('requestCode', { email: OWNER }); const mail = await get('/__mail'); const code = /letter-spacing:4px">(\d{6})</.exec(mail[mail.length - 1].htmlBody)[1];
  const r1 = (await call('resetPassword', { email: OWNER, code, password: PW })).data; const c0 = (await get('/__totp?secret=' + r1.secret)).code; await call('mfaSetupConfirm', { challenge: r1.challenge, code: c0 }); while ((await get('/__totp?email=' + OWNER)).code === c0) await new Promise(r => setTimeout(r, 1000));
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const c = await b.newContext({ viewport: { width: 390, height: 844 }, userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1' });
  const p = await c.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  const cdp = await c.newCDPSession(p); await cdp.send('WebAuthn.enable');
  await cdp.send('WebAuthn.addVirtualAuthenticator', { options: { protocol: 'ctap2', transport: 'internal', hasResidentKey: true, hasUserVerification: true, isUserVerified: true, automaticPresenceSimulation: true } });
  await p.goto(S + '/portal/login/'); await p.waitForTimeout(1000);
  console.log('button:', await p.isVisible('#pk-signin'), (await p.textContent('#pk-signin')).trim());
  await p.fill('#login-id', OWNER); await p.fill('#login-pw', PW); await p.click('#f-login button[type=submit]');
  await p.waitForSelector('#mfa-code', { state: 'visible' }); await p.fill('#mfa-code', (await get('/__totp?email=' + OWNER)).code); await p.click('#f-mfa button[type=submit]');
  await p.waitForSelector('[data-step="pk-offer"]:not([hidden])', { timeout: 10000 }); console.log('offer:', (await p.textContent('[data-step="pk-offer"] h1')).trim());
  await p.screenshot({ path: '/tmp/pf/pk-offer.png' });
  await p.click('#pk-yes'); await p.waitForURL(/\/portal\/(#.*)?$/, { timeout: 15000 }); console.log('after setup url:', p.url());
  await p.goto(S + '/portal/login/?logout=1'); await p.waitForTimeout(1200);
  await p.click('#pk-signin'); await p.waitForURL(/\/portal\/(#.*)?$/, { timeout: 15000 }); await p.waitForTimeout(1500);
  console.log('signed in with Face ID:', p.url(), '| sessions with MFA:', JSON.stringify((await get('/__sheet?name=Sessions')).slice(-1)[0].slice(1, 2).concat((await get('/__sheet?name=Sessions')).slice(-1)[0][4])));
  await p.goto(S + '/portal/#account'); await p.waitForSelector('.pk-list li', { timeout: 15000 });
  console.log('account list:', (await p.textContent('.pk-list')).trim().replace(/\s+/g, ' '));
  await p.screenshot({ path: '/tmp/pf/pk-account.png', fullPage: true });
  await p.click('[data-pk-remove]'); await p.click('.modal [data-ok], .modal .btn--primary'); await p.waitForTimeout(1500);
  console.log('after remove:', await p.locator('.pk-list li').count());
  console.log('activity:', (await get('/__sheet?name=Activity')).filter(r => /passkey/.test(r[2] || r[1] || '')).map(r => r.slice(1, 3).join(' ')).slice(-4).join(' | '));
  console.log('ERRORS', JSON.stringify(errs)); await b.close();
})().catch(e => { console.error('FAIL', e.message); process.exit(1); });
