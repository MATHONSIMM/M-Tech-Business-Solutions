/* Private quotation page: the client reads the quotation and accepts it online (or asks for changes). */
(function () {
  'use strict';
  var root = document.getElementById('accept');
  if (!root) return;
  var api = root.getAttribute('data-api') || '', wa = root.getAttribute('data-wa') || '', tel = root.getAttribute('data-tel') || '';
  var qs = new URLSearchParams(location.search), q = qs.get('q') || '', t = qs.get('t') || '';
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var R = function (n) { var v = Math.round((Number(n) || 0) * 100) / 100; var s = v.toFixed(2).replace(/\.00$/, ''); return 'R ' + s.replace(/\B(?=(\d{3})+(?!\d))/g, ' '); };
  var fmtDate = function (d) { if (!d) return ''; var x = new Date(String(d).slice(0, 10) + 'T00:00:00'); return isNaN(x) ? d : x.toLocaleDateString('en-ZA', { day: 'numeric', month: 'long', year: 'numeric' }); };
  function post(body) {
    return fetch(api, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body) })
      .then(function (r) { return r.json(); }).then(function (d) { if (!d.ok) throw new Error(d.error || 'failed'); return d.data; });
  }
  function fail(msg) { $('accept-loading').hidden = true; $('accept-error').hidden = false; if (msg) $('accept-error-text').textContent = msg; }
  if (!api || !q || !t) { fail(!api ? 'Online acceptance is not switched on yet. Please contact us to accept your quotation.' : 'This link is incomplete. Please open it again from your quotation email.'); return; }

  var data;
  post({ action: 'quotePublic', q: q, t: t }).then(function (d) { data = d; draw(); }).catch(function (e) { fail(e.message && e.message !== 'Failed to fetch' ? e.message : 'We could not reach our system. Please try again in a minute.'); });

  function draw() {
    var d = data, sub = d.option === 'Subscription';
    document.title = 'Quotation ' + d.id + ' | M-Tech Business Solutions';
    $('a-id').textContent = d.id; $('a-title').textContent = d.title; $('a-client').textContent = d.client;
    $('a-created').textContent = fmtDate(d.created); $('a-valid').textContent = fmtDate(d.validUntil);
    if (d.termsUrl) $('a-terms').href = d.termsUrl;
    var st = $('a-status'); st.textContent = d.status === 'Sent' ? 'Awaiting your acceptance' : d.status; st.className = 'accept-status is-' + String(d.status).toLowerCase();
    $('a-lines').innerHTML = d.lines.map(function (l) { return '<tr><td>' + esc(l.d) + (Number(l.q) > 1 ? ' <small>× ' + esc(l.q) + '</small>' : '') + '</td><td class="num">' + R(l.q * l.p) + '</td></tr>'; }).join('');
    $('a-totals').innerHTML = (d.vatRate ? '<tr><td>Subtotal</td><td class="num">' + R(d.subtotal) + '</td></tr><tr><td>VAT ' + d.vatRate + '%</td><td class="num">' + R(d.vat) + '</td></tr>' : '') +
      '<tr class="grand"><td>' + (sub ? 'Once-off amount' : 'Total') + (d.vatRate ? '' : ' <small>(no VAT charged)</small>') + '</td><td class="num">' + R(d.total) + '</td></tr>';
    $('a-pay').innerHTML = sub
      ? '<div class="pay-row"><span>Monthly subscription' + (d.plan ? ' (' + esc(d.plan) + ')' : '') + '</span><b>' + R(d.monthly) + '<small>/month</small></b></div><p>For 24 months after go-live, billed monthly in advance. The once-off amount above is paid before work starts. When all 24 months are paid, the website made for you becomes yours.</p>'
      : '<div class="pay-steps"><div><span>50% deposit</span><b>' + R(d.total * .5) + '</b><small>to book and start</small></div><div><span>30%</span><b>' + R(d.total * .3) + '</b><small>at the agreed milestone</small></div><div><span>20%</span><b>' + R(d.total * .2) + '</b><small>before handover</small></div></div>' +
        (d.care ? '<p>Optional after launch: ' + esc(d.care.name) + ' ' + (d.care.from ? 'from ' : '') + R(d.care.monthly) + '/month for hosting, updates and support.</p>' : '');
    if (d.notes) { $('a-notes').hidden = false; $('a-notes').textContent = d.notes; }
    $('accept-loading').hidden = true; $('accept-doc').hidden = false;
    if (d.status !== 'Sent') {
      $('accept-form').hidden = true; $('changes-form').hidden = d.status !== 'Draft';
      done(d.status === 'Accepted' ? '<h2>Accepted</h2><p>This quotation was accepted' + (d.acceptedBy ? ' by <b>' + esc(d.acceptedBy) + '</b>' : '') + (d.acceptedAt ? ' on ' + fmtDate(d.acceptedAt) : '') + '. Thank you, we are on it.</p>'
        : d.status === 'Expired' ? '<h2>This quotation has expired</h2><p>Prices may have changed. Ask us for an updated quotation.</p>'
        : d.status === 'Draft' ? '<h2>Not final yet</h2><p>We are still finalising this quotation. You can send us changes below.</p>'
        : '<h2>Quotation ' + esc(String(d.status).toLowerCase()) + '</h2><p>Please contact us if you would like a new quotation.</p>');
    }
  }
  function contactButtons() {
    return '<div class="accept-help">' + (wa ? '<a class="btn btn--primary" href="https://wa.me/' + esc(wa) + '?text=' + encodeURIComponent('Hi M-Tech, about quotation ' + data.id) + '" target="_blank" rel="noopener">WhatsApp us</a>' : '') + (tel ? '<a class="btn btn--outline" href="tel:' + esc(tel) + '">Call us</a>' : '') + '</div>';
  }
  function done(html) { var b = $('accept-done'); b.innerHTML = html + contactButtons(); b.hidden = false; }

  $('accept-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var f = e.target, err = f.querySelector('.q-err'), btn = f.querySelector('button');
    err.hidden = true;
    var name = f.elements.name.value.trim();
    if (name.length < 2) { err.textContent = 'Please type your full name.'; err.hidden = false; return; }
    if (!f.elements.agree.checked) { err.textContent = 'Please tick the box to agree to the terms and conditions.'; err.hidden = false; return; }
    btn.disabled = true; btn.textContent = 'Accepting…';
    post({ action: 'quoteAccept', q: q, t: t, name: name, agree: true }).then(function (r) {
      f.hidden = true; $('changes-form').hidden = true;
      var st = $('a-status'); st.textContent = 'Accepted'; st.className = 'accept-status is-accepted';
      done('<span class="done-mark" aria-hidden="true"></span><h2>Thank you, ' + esc(name.split(' ')[0]) + '!</h2><p>Quotation ' + esc(r.quoteId) + ' is accepted and your project is set up.' +
        (r.invoiceId ? ' Invoice <b>' + esc(r.invoiceId) + '</b> for <b>' + R(r.invoiceTotal) + '</b> is ' + (r.emailed ? 'in your inbox' : 'ready; we will send it to you') + '.' : '') +
        ' We will contact you within one working day for the kick-off call.</p>');
    }).catch(function (x) { btn.disabled = false; btn.textContent = 'Accept quotation'; err.textContent = x.message && x.message !== 'Failed to fetch' ? x.message : 'We could not reach our system. Please try again.'; err.hidden = false; });
  });
  $('changes-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var f = e.target, err = f.querySelector('.q-err'), btn = f.querySelector('button'), msg = f.elements.message.value.trim();
    err.hidden = true;
    if (msg.length < 3) { err.textContent = 'Please tell us what you would like to change.'; err.hidden = false; return; }
    btn.disabled = true;
    post({ action: 'quoteChanges', q: q, t: t, message: msg }).then(function () { f.innerHTML = '<h2>Sent</h2><p>Thanks, we have your request and will send you an updated quotation.</p>'; })
      .catch(function (x) { btn.disabled = false; err.textContent = x.message || 'Please try again.'; err.hidden = false; });
  });
})();
