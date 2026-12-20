/* Staff sign-in: password (email or username) → first-time password → authenticator setup or code.
   Forgot / set password: emailed 6-digit code. */
(function () {
  'use strict';
  var A = window.OpsApi, BASE = A.base;
  var $ = function (s) { return document.querySelector(s); };
  var box = $('#auth-steps');
  if (!box) return;
  var state = { remember: false };
  var params = new URLSearchParams(location.search);
  if (params.get('logout')) { var t = A.token(); if (t) A.call('signOut', { token: t }).catch(function () { }); A.clear(); history.replaceState(null, '', location.pathname); }
  else if (A.token()) { A.call('me').then(function () { done(); }).catch(function () { }); }

  function esc(v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function show(id) { box.querySelectorAll('[data-step]').forEach(function (s) { s.hidden = s.getAttribute('data-step') !== id; }); var f = box.querySelector('[data-step="' + id + '"] input:not([type=checkbox])'); if (f) setTimeout(function () { f.focus(); }, 30); }
  function err(step, msg) { var e = box.querySelector('[data-step="' + step + '"] .auth-error'); if (e) { e.textContent = msg || ''; e.hidden = !msg; } }
  function busy(form, on) { var b = form.querySelector('button[type=submit]'); if (b) { b.disabled = on; b.setAttribute('aria-busy', on ? 'true' : 'false'); } }
  function done(r) {
    if (r && r.token) A.save(r.token, state.remember);
    if (r && r.token && !r.viaPasskey && !state.offered && A.passkey && A.passkey.supported && !A.demo) {
      var asked = ''; try { asked = localStorage.getItem('mtech-pk-offer') || ''; } catch (e) { }
      if (asked !== 'no' && asked !== 'yes') { state.offered = true; return A.passkey.platform().then(function (yes) { if (yes) { state.pending = r; show('pk-offer'); } else done(r); }); }
    }
    var next = params.get('next') || '';
    location.href = BASE + '/portal/' + (next && next[0] === '#' ? next : '');
  }
  function after(r, step) {
    if (r.token && r.recoveryCodes) { $('#recovery-list').innerHTML = r.recoveryCodes.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join(''); state.pending = r; show('recovery'); return; }
    if (r.token) return done(r);
    if (r.mustChangePassword) { state.challenge = r.challenge; $('#first-name').textContent = r.name ? ', ' + r.name : ''; show('first'); return; }
    if (r.mfa === 'setup') { state.challenge = r.challenge; $('#mfa-secret').textContent = r.secret.replace(/(.{4})/g, '$1 ').trim(); drawQr(r.otpauth); show('mfa-setup'); return; }
    if (r.mfa === 'verify') { state.challenge = r.challenge; show('mfa'); return; }
    err(step, 'Unexpected reply. Please try again.');
  }
  function drawQr(text) {
    var target = $('#mfa-qr'); target.innerHTML = '';
    var go = function () { try { var qr = window.qrcode(0, 'M'); qr.addData(text); qr.make(); target.innerHTML = qr.createSvgTag({ cellSize: 4, margin: 2, scalable: true }); } catch (e) { target.textContent = 'Use the key below.'; } };
    if (window.qrcode) go(); else { var s = document.createElement('script'); s.src = BASE + '/js/vendor/qrcode.js'; s.onload = go; document.head.appendChild(s); }
  }
  function submit(formId, step, fn) {
    var form = $(formId); if (!form) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault(); err(step, ''); busy(form, true);
      Promise.resolve().then(fn).then(function (r) { busy(form, false); if (r) after(r, step); }).catch(function (x) { busy(form, false); err(step, x.message || 'Something went wrong.'); });
    });
  }
  submit('#f-login', 'login', function () {
    state.remember = $('#remember').checked;
    return A.call('signIn', { email: $('#login-id').value.trim(), password: $('#login-pw').value });
  });
  submit('#f-first', 'first', function () {
    if ($('#first-pw').value !== $('#first-pw2').value) throw new Error('The two passwords are not the same.');
    return A.call('setFirstPassword', { challenge: state.challenge, password: $('#first-pw').value });
  });
  submit('#f-mfa-setup', 'mfa-setup', function () { return A.call('mfaSetupConfirm', { challenge: state.challenge, code: $('#mfa-setup-code').value }); });
  submit('#f-mfa', 'mfa', function () {
    var v = $('#mfa-code').value.trim();
    return A.call('mfaVerify', /[A-Za-z]/.test(v) ? { challenge: state.challenge, recoveryCode: v } : { challenge: state.challenge, code: v });
  });
  submit('#f-forgot', 'forgot', function () {
    state.email = $('#forgot-email').value.trim();
    return A.call('requestCode', { email: state.email }).then(function () { $('#reset-to').textContent = state.email; show('reset'); return null; });
  });
  submit('#f-reset', 'reset', function () {
    if ($('#reset-pw').value !== $('#reset-pw2').value) throw new Error('The two passwords are not the same.');
    return A.call('resetPassword', { email: state.email, code: $('#reset-code').value, password: $('#reset-pw').value });
  });
  box.addEventListener('click', function (e) {
    var go = e.target.closest('[data-go]'); if (go) { e.preventDefault(); show(go.getAttribute('data-go')); }
    if (e.target.closest('#recovery-done')) done(state.pending);
    if (e.target.closest('#pk-no')) { try { localStorage.setItem('mtech-pk-offer', 'no'); } catch (x) { } done(state.pending); }
    var yes = e.target.closest('#pk-yes');
    if (yes) { yes.disabled = true; err('pk-offer', '');
      A.passkey.register(state.pending.token).then(function () { try { localStorage.setItem('mtech-pk-offer', 'yes'); } catch (x) { } done(state.pending); })
        .catch(function (x) { yes.disabled = false; err('pk-offer', x.message); }); }
    var pk = e.target.closest('#pk-signin');
    if (pk) { pk.disabled = true; err('login', '');
      A.passkey.signIn().then(function (r) { pk.disabled = false; state.remember = true; r.viaPasskey = true; done(r); })
        .catch(function (x) { pk.disabled = false; err('login', x.message); }); }
    var sp = e.target.closest('[data-showpw]'); if (sp) { var i = sp.parentNode.querySelector('input'); i.type = i.type === 'password' ? 'text' : 'password'; sp.textContent = i.type === 'password' ? 'Show' : 'Hide'; }
    if (e.target.closest('#demo-fill')) { $('#login-id').value = window.MTechDemo ? MTechDemo.login.email : 'demo@mtech.test'; $('#login-pw').value = 'Demo-pass-2026'; $('#f-login').requestSubmit(); }
    if (e.target.closest('#demo-reset')) { A.resetDemo().then(function () { alert('The demo has been reset to its starting data.'); }); }
  });
  if (A.demo) A.loadDemo();
  if (A.passkey && A.passkey.supported) {
    box.querySelectorAll('[data-pk-label]').forEach(function (n) { n.textContent = A.passkey.label; });
    if (!A.demo) box.querySelectorAll('[data-pk-only]').forEach(function (n) { n.hidden = false; });
  }
  show('login');
})();
