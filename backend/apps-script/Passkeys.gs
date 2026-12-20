/* =====================================================================
 * Passkeys (Face ID, Touch ID, fingerprint, Windows Hello).
 *
 * After a normal sign-in (password + authenticator) a person can add a passkey on that device.
 * Next time they sign in with one tap: the device checks their face or fingerprint and signs a
 * one-time challenge with a private key that never leaves the device. We keep only the public key.
 * A passkey with user verification counts as two factors (the device + the face), so no
 * authenticator code is asked. Other devices still use password + authenticator.
 *
 * Checks: challenge (one use, 5 minutes), origin (allowed list), RP ID hash, user present AND
 * verified flags, ES256 signature (P-256), signature counter (clone detection), account status.
 * ===================================================================== */

/** Web addresses allowed to use passkeys. More can be added in Script Properties as PASSKEY_ORIGINS (comma separated). */
const PASSKEY_ORIGINS_ = ['https://mathonsimm.github.io', 'http://localhost:5217', 'http://localhost:5300'];
function passkeyOrigins_() {
  let extra = '';
  try { extra = PropertiesService.getScriptProperties().getProperty('PASSKEY_ORIGINS') || ''; } catch (e) { extra = ''; }
  const list = PASSKEY_ORIGINS_.concat(extra.split(',').map(x => x.trim()).filter(Boolean));
  if (typeof BROWSER_DEMO_ !== 'undefined' && BROWSER_DEMO_ && typeof location !== 'undefined') list.push(location.origin);
  return list;
}
function originOk_(origin) { return passkeyOrigins_().indexOf(String(origin || '')) !== -1; }
function rpIdOf_(origin) { return String(origin).replace(/^https?:\/\//, '').replace(/:\d+$/, ''); }

function b64u_(bytes) { return b64_(bytes).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
function unb64u_(s) { s = String(s || '').replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; return unb64_(s); }
function sha256b_(bytes) { return KCMCrypto.sha256(bytes); }
function bytesEq_(a, b) { if (a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a[i] ^ b[i]; return d === 0; }

/** Small CBOR reader: enough for WebAuthn attestation objects and COSE keys. Returns [value, nextOffset]. */
function cbor_(buf, pos) {
  pos = pos || 0;
  const ib = buf[pos++], major = ib >> 5, info = ib & 31;
  const len = () => {
    if (info < 24) return info;
    if (info === 24) return buf[pos++];
    if (info === 25) { const v = buf[pos] << 8 | buf[pos + 1]; pos += 2; return v; }
    if (info === 26) { const v = ((buf[pos] << 24) >>> 0) + (buf[pos + 1] << 16) + (buf[pos + 2] << 8) + buf[pos + 3]; pos += 4; return v; }
    throw new Error('cbor: length too long');
  };
  if (major === 0) return [len(), pos];
  if (major === 1) return [-1 - len(), pos];
  if (major === 2) { const n = len(); return [buf.slice(pos, pos + n), pos + n]; }
  if (major === 3) { const n = len(); return [utf8Decode_(buf.slice(pos, pos + n)), pos + n]; }
  if (major === 4) { const n = len(), out = []; for (let i = 0; i < n; i++) { const r = cbor_(buf, pos); out.push(r[0]); pos = r[1]; } return [out, pos]; }
  if (major === 5) { const n = len(), out = {}; for (let i = 0; i < n; i++) { const k = cbor_(buf, pos); const v = cbor_(buf, k[1]); out[k[0]] = v[0]; pos = v[1]; } return [out, pos]; }
  if (major === 7) { if (info === 20) return [false, pos]; if (info === 21) return [true, pos]; if (info === 22) return [null, pos]; }
  throw new Error('cbor: unsupported item');
}

/** Reads authenticator data: RP ID hash, flags, counter and (on registration) the credential and its key. */
function authData_(ad) {
  if (ad.length < 37) throw userError_('The passkey reply is incomplete.');
  const out = { rpIdHash: ad.slice(0, 32), flags: ad[32], up: !!(ad[32] & 1), uv: !!(ad[32] & 4), at: !!(ad[32] & 64), count: ((ad[33] << 24) >>> 0) + (ad[34] << 16) + (ad[35] << 8) + ad[36] };
  if (out.at) {
    const n = ad[53] << 8 | ad[54];
    out.credId = ad.slice(55, 55 + n);
    const key = cbor_(ad, 55 + n)[0];
    if (key[1] !== 2 || key[3] !== -7 || key[-1] !== 1) throw userError_('This device offered a key type we do not accept. Try Face ID, Touch ID or Windows Hello.');
    const pub = new Uint8Array(65); pub[0] = 4; pub.set(key[-2], 1); pub.set(key[-3], 33);
    out.publicKey = pub;
  }
  return out;
}
function clientData_(b64, type, challengeKey) {
  const cd = JSON.parse(utf8Decode_(unb64u_(b64)));
  if (cd.type !== type) throw userError_('The passkey reply was for something else. Please try again.');
  if (!originOk_(cd.origin)) throw userError_('Passkeys are not allowed from this web address.');
  const raw = CacheService.getScriptCache().get(challengeKey + hash_(String(cd.challenge || '')));
  if (!raw) throw userError_('This passkey request has expired. Please try again.', 'auth');
  CacheService.getScriptCache().remove(challengeKey + hash_(String(cd.challenge)));
  return { cd, state: JSON.parse(raw) };
}
function deviceName_(ua) {
  ua = String(ua || '');
  if (/iPhone/.test(ua)) return 'iPhone'; if (/iPad/.test(ua)) return 'iPad'; if (/Android/.test(ua)) return 'Android phone';
  if (/Macintosh|Mac OS X/.test(ua)) return 'Mac'; if (/Windows/.test(ua)) return 'Windows PC'; return 'This device';
}

/** Signed in: options for adding a passkey on this device. */
function passkeyRegisterStart_(b) {
  const user = requireUser_(b.token);
  if (!originOk_(b.origin)) throw userError_('Passkeys are not allowed from this web address.');
  const challenge = b64u_(randomBytes_(32));
  CacheService.getScriptCache().put('pkreg:' + hash_(challenge), JSON.stringify({ email: user.Email, origin: b.origin }), 300);
  const mine = readTable_('Passkeys').filter(p => p.Email === user.Email);
  return {
    challenge, rp: { id: rpIdOf_(b.origin), name: APP.name },
    user: { id: b64u_(sha256b_(utf8_('user:' + user.Email)).slice(0, 16)), name: user.Email, displayName: user.Name || user.Email },
    pubKeyCredParams: [{ type: 'public-key', alg: -7 }], timeout: 120000, attestation: 'none',
    authenticatorSelection: { residentKey: 'required', requireResidentKey: true, userVerification: 'required' },
    excludeCredentials: mine.map(p => ({ type: 'public-key', id: p.CredID })),
  };
}
/** Signed in: store the new passkey after checking the device's reply. */
function passkeyRegisterFinish_(b) {
  const user = requireUser_(b.token);
  const { cd, state } = clientData_(b.clientDataJSON, 'webauthn.create', 'pkreg:');
  if (state.email !== user.Email || state.origin !== cd.origin) throw userError_('Please sign in again.', 'auth');
  const att = cbor_(unb64u_(b.attestationObject))[0];
  const ad = authData_(att.authData);
  if (!bytesEq_(ad.rpIdHash, sha256b_(utf8_(rpIdOf_(cd.origin))))) throw userError_('This passkey belongs to another site.');
  if (!ad.up || !ad.uv) throw userError_('Face ID, Touch ID or the device PIN must be used to add a passkey.');
  if (!ad.at || !ad.publicKey) throw userError_('The device did not send a key. Please try again.');
  const id = b64u_(ad.credId);
  if (id !== String(b.id || '')) throw userError_('The passkey reply does not match. Please try again.');
  if (readTable_('Passkeys').some(p => p.CredID === id)) throw userError_('This passkey is already added.');
  const name = String(b.name || deviceName_(b.ua)).replace(/[<>]/g, '').slice(0, 40) || 'This device';
  withLock_(() => sheet_('Passkeys').appendRow([id, user.Email, b64u_(ad.publicKey), ad.count, safe_(name), new Date(), '']));
  log_(user.Email, 'passkey_added', user.Email, name);
  return { added: true, name };
}
/** Public: a fresh challenge for signing in with a passkey. */
function passkeyLoginStart_(b) {
  if (!originOk_(b.origin)) throw userError_('Passkeys are not allowed from this web address.');
  const c = CacheService.getScriptCache(), n = Number(c.get('pk-rate') || 0);
  if (n > 60) throw userError_('Too many attempts. Please wait a minute.');
  c.put('pk-rate', String(n + 1), 60);
  const challenge = b64u_(randomBytes_(32));
  c.put('pklog:' + hash_(challenge), JSON.stringify({ origin: b.origin }), 300);
  return { challenge, rpId: rpIdOf_(b.origin), timeout: 120000, userVerification: 'required' };
}
/** Public: sign in with a passkey. Counts as both factors; opens a session like password + authenticator does. */
function passkeyLogin_(b) {
  const { cd, state } = clientData_(b.clientDataJSON, 'webauthn.get', 'pklog:');
  if (state.origin !== cd.origin) throw userError_('Please try again.');
  const id = String(b.id || ''), cred = readTable_('Passkeys').find(p => p.CredID === id);
  const fail = userError_('This passkey is not known here any more. Sign in with your password, then add it again.');
  if (!cred) throw fail;
  const user = findUser_(cred.Email); if (!user) throw fail;
  accessGate_(user);
  if (user.MustChangePassword) throw userError_('Please sign in with your password first.');
  const adBytes = unb64u_(b.authenticatorData), ad = authData_(adBytes);
  if (!bytesEq_(ad.rpIdHash, sha256b_(utf8_(rpIdOf_(cd.origin))))) throw fail;
  if (!ad.up || !ad.uv) throw userError_('Face ID, Touch ID or the device PIN must be used.');
  const signed = new Uint8Array(adBytes.length + 32); signed.set(adBytes, 0); signed.set(sha256b_(unb64u_(b.clientDataJSON)), adBytes.length);
  let ok = false;
  try { ok = KCMEC.p256.verify(unb64u_(b.signature), sha256b_(signed), unb64u_(cred.PublicKey), { lowS: false }); } catch (e) { ok = false; }
  if (!ok) { log_(cred.Email, 'passkey_failed', cred.Email, 'bad signature'); throw userError_('The passkey could not be checked. Please try again or use your password.'); }
  const stored = Number(cred.SignCount) || 0;
  if (stored > 0 && ad.count > 0 && ad.count <= stored) { log_(cred.Email, 'passkey_failed', cred.Email, 'counter went back'); throw userError_('This passkey looks copied, so it was refused. Sign in with your password.'); }
  withLock_(() => {
    const sh = sheet_('Passkeys'), rows = sh.getDataRange().getValues(), i = rows.findIndex((r, n) => n > 0 && r[0] === id);
    if (i > 0) sh.getRange(i + 1, 4, 1, 4).setValues([[ad.count, rows[i][4], rows[i][5], new Date()]]);
  });
  log_(cred.Email, 'passkey_sign_in', cred.Email, String(cred.Name || ''));
  return startSession_(cred.Email, { provider: 'passkey', mfa: true });
}
/** Signed in: my passkeys. */
function myPasskeys_(b) {
  const user = requireUser_(b.token);
  return { passkeys: readTable_('Passkeys').filter(p => p.Email === user.Email).map(p => ({ id: p.CredID, name: String(p.Name || '').replace(/^'/, ''), created: p.Created ? ymd_(p.Created) : '', lastUsed: p.LastUsed ? ymd_(p.LastUsed) : '' })) };
}
/** Signed in: remove one of my passkeys. */
function removePasskey_(b) {
  const user = requireUser_(b.token);
  let gone = false;
  withLock_(() => {
    const sh = sheet_('Passkeys'), rows = sh.getDataRange().getValues();
    for (let i = rows.length - 1; i >= 1; i--) if (rows[i][0] === b.id && rows[i][1] === user.Email) { sh.deleteRow(i + 1); gone = true; }
  });
  if (!gone) throw userError_('Passkey not found.');
  log_(user.Email, 'passkey_removed', user.Email, '');
  return { removed: true };
}
/** Removes every passkey of a person (used when an admin resets their authenticator). */
function dropPasskeys_(email) {
  withLock_(() => { const sh = sheet_('Passkeys'), rows = sh.getDataRange().getValues(); for (let i = rows.length - 1; i >= 1; i--) if (rows[i][1] === email) sh.deleteRow(i + 1); });
}
Object.assign(ACTIONS, { passkeyRegisterStart: passkeyRegisterStart_, passkeyRegisterFinish: passkeyRegisterFinish_, passkeyLoginStart: passkeyLoginStart_, passkeyLogin: passkeyLogin_, myPasskeys: myPasskeys_, removePasskey: removePasskey_ });
