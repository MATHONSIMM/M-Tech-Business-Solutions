/* A software passkey for tests: makes real WebAuthn registration and sign-in replies (ES256). */
const crypto = require('crypto');
const b64u = b => Buffer.from(b).toString('base64url');
function cborEnc(v) {
  const head = (major, n) => n < 24 ? Buffer.from([major << 5 | n]) : n < 256 ? Buffer.from([major << 5 | 24, n]) : n < 65536 ? Buffer.from([major << 5 | 25, n >> 8, n & 255]) : Buffer.from([major << 5 | 26, n >>> 24, n >> 16 & 255, n >> 8 & 255, n & 255]);
  if (typeof v === 'number') return v >= 0 ? head(0, v) : head(1, -1 - v);
  if (typeof v === 'string') { const b = Buffer.from(v, 'utf8'); return Buffer.concat([head(3, b.length), b]); }
  if (Buffer.isBuffer(v) || v instanceof Uint8Array) return Buffer.concat([head(2, v.length), Buffer.from(v)]);
  if (v instanceof Map) { const parts = [head(5, v.size)]; for (const [k, x] of v) parts.push(cborEnc(k), cborEnc(x)); return Buffer.concat(parts); }
  throw new Error('cborEnc');
}
function makeKey() {
  const { privateKey, publicKey } = crypto.generateKeyPairSync('ec', { namedCurve: 'P-256' });
  const jwk = publicKey.export({ format: 'jwk' });
  return { privateKey, x: Buffer.from(jwk.x, 'base64url'), y: Buffer.from(jwk.y, 'base64url'), id: crypto.randomBytes(16), count: 0 };
}
const flagsOf = ({ up = true, uv = true, at = false }) => (up ? 1 : 0) | (uv ? 4 : 0) | (at ? 64 : 0);
function authData(rpId, flags, count, extra) {
  const c = Buffer.alloc(4); c.writeUInt32BE(count);
  return Buffer.concat([crypto.createHash('sha256').update(rpId).digest(), Buffer.from([flags]), c, extra || Buffer.alloc(0)]);
}
function register(key, opts, origin, f = {}) {
  const cd = Buffer.from(JSON.stringify({ type: 'webauthn.create', challenge: opts.challenge, origin, crossOrigin: false }));
  const cose = cborEnc(new Map([[1, 2], [3, -7], [-1, 1], [-2, key.x], [-3, key.y]]));
  const len = Buffer.from([key.id.length >> 8, key.id.length & 255]);
  const ad = authData(f.rpId || opts.rp.id, flagsOf(Object.assign({ at: true }, f)), 0, Buffer.concat([Buffer.alloc(16), len, key.id, cose]));
  const att = cborEnc(new Map([['fmt', 'none'], ['attStmt', new Map()], ['authData', ad]]));
  return { id: b64u(key.id), clientDataJSON: b64u(cd), attestationObject: b64u(att), ua: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)' };
}
function login(key, opts, origin, f = {}) {
  key.count += 1;
  const cd = Buffer.from(JSON.stringify({ type: 'webauthn.get', challenge: opts.challenge, origin }));
  const ad = authData(f.rpId || opts.rpId, flagsOf(f), f.count !== undefined ? f.count : key.count);
  const sig = crypto.sign('sha256', Buffer.concat([ad, crypto.createHash('sha256').update(cd).digest()]), key.privateKey);
  return { id: b64u(key.id), clientDataJSON: b64u(cd), authenticatorData: b64u(ad), signature: b64u(f.badSig ? Buffer.from(sig).reverse() : sig) };
}
module.exports = { makeKey, register, login };
