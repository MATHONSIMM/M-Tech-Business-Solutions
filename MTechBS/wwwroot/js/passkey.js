/* Passkeys in the browser: Face ID, Touch ID, fingerprint or Windows Hello. Uses window.OpsApi. */
(function () {
  'use strict';
  var A = window.OpsApi; if (!A) return;
  var b2u = function (buf) { var s = '', b = new Uint8Array(buf); for (var i = 0; i < b.length; i++) s += String.fromCharCode(b[i]); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
  var u2b = function (s) { s = String(s).replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; var r = atob(s), b = new Uint8Array(r.length); for (var i = 0; i < r.length; i++) b[i] = r.charCodeAt(i); return b.buffer; };
  var supported = !!(window.PublicKeyCredential && navigator.credentials && navigator.credentials.create && window.isSecureContext);
  var ua = navigator.userAgent;
  var label = /iPhone|iPad/.test(ua) ? 'Face ID' : /Macintosh/.test(ua) ? 'Touch ID' : /Android/.test(ua) ? 'fingerprint' : /Windows/.test(ua) ? 'Windows Hello' : 'passkey';
  function platform() { if (!supported || !PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable) return Promise.resolve(false); return PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable().catch(function () { return false; }); }
  function nice(e) {
    if (e && (e.name === 'NotAllowedError' || e.name === 'AbortError')) return new Error('Cancelled. You can try again, or use your password.');
    if (e && e.name === 'InvalidStateError') return new Error('This device already has a passkey for your account.');
    return e instanceof Error ? e : new Error('The passkey did not work. Please use your password.');
  }
  function register(tok) {
    return A.call('passkeyRegisterStart', { token: tok, origin: location.origin }).then(function (o) {
      o.challenge = u2b(o.challenge); o.user.id = u2b(o.user.id);
      o.excludeCredentials = (o.excludeCredentials || []).map(function (c) { return { type: 'public-key', id: u2b(c.id) }; });
      return navigator.credentials.create({ publicKey: o });
    }).then(function (c) {
      return A.call('passkeyRegisterFinish', { token: tok, id: b2u(c.rawId), clientDataJSON: b2u(c.response.clientDataJSON), attestationObject: b2u(c.response.attestationObject), ua: ua });
    }).catch(function (e) { throw nice(e); });
  }
  function signIn() {
    return A.call('passkeyLoginStart', { origin: location.origin }).then(function (o) {
      return navigator.credentials.get({ publicKey: { challenge: u2b(o.challenge), rpId: o.rpId, timeout: o.timeout, userVerification: 'required' } });
    }).then(function (c) {
      return A.call('passkeyLogin', { id: b2u(c.rawId), clientDataJSON: b2u(c.response.clientDataJSON), authenticatorData: b2u(c.response.authenticatorData), signature: b2u(c.response.signature) });
    }).catch(function (e) { throw nice(e); });
  }
  A.passkey = { supported: supported, label: label, platform: platform, register: register, signIn: signIn };
})();
