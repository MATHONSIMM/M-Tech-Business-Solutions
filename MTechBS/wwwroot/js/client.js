/* Client portal: opened from the client's private link (/client/?c=C-1001&t=…). Projects, files to send, quotes, invoices, support. */
(function () {
  'use strict';
  var root = document.getElementById('cp');
  if (!root) return;
  var api = root.getAttribute('data-api') || '', wa = root.getAttribute('data-wa') || '';
  var qs = new URLSearchParams(location.search), C = qs.get('c') || '', T = qs.get('t') || '';
  var $ = function (id) { return document.getElementById(id); };
  var $$ = function (sel, el) { return Array.prototype.slice.call((el || document).querySelectorAll(sel)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var R = function (n) { var v = Math.round((Number(n) || 0) * 100) / 100; var s = v.toFixed(2).replace(/\.00$/, ''); return 'R ' + s.replace(/\B(?=(\d{3})+(?!\d))/g, ' '); };
  var fdate = function (d) { if (!d) return ''; var x = new Date(String(d).slice(0, 10) + 'T00:00:00'); return isNaN(x) ? d : x.toLocaleDateString('en-ZA', { day: 'numeric', month: 'short', year: 'numeric' }); };
  var fsize = function (n) { n = Number(n) || 0; return n >= 1048576 ? (n / 1048576).toFixed(1) + ' MB' : n >= 1024 ? Math.round(n / 1024) + ' KB' : n + ' B'; };
  var okColor = function (c) { return /^#[0-9a-f]{6}$/i.test(String(c || '')) ? c : ''; };
  var UPLOAD_OK = /\.(png|jpe?g|gif|webp|svg|heic|bmp|tiff?|ico|pdf|docx?|xlsx?|pptx?|csv|txt|rtf|odt|ods|odp|md|zip|ai|psd|eps|indd|mp4|mov|mp3|wav)$/i, UPLOAD_MAX = 10 * 1024 * 1024;
  function post(body) {
    return fetch(api, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(Object.assign({ c: C, t: T }, body)) })
      .then(function (r) { return r.json(); }).then(function (d) { if (!d.ok) throw new Error(d.error || 'Something went wrong.'); return d.data; });
  }
  function fail(msg) { $('cp-loading').hidden = true; $('cp-app').hidden = true; $('cp-error').hidden = false; if (msg) $('cp-error-text').textContent = msg; }
  function toast(msg, bad) {
    var t = document.createElement('div'); t.className = 'cp-toast' + (bad ? ' cp-toast--bad' : ''); t.setAttribute('role', 'status'); t.textContent = msg;
    document.body.appendChild(t); setTimeout(function () { t.classList.add('out'); setTimeout(function () { t.remove(); }, 400); }, 4200);
  }
  if (!api || !C || !T) { fail(!api ? 'The portal is not switched on yet. Please contact us.' : 'This link is incomplete. Please open it again from the message we sent you.'); return; }

  var D = null, filesFor = '';
  function load() {
    return post({ action: 'portalView' }).then(function (d) { D = d; draw(); })
      .catch(function (e) { fail(e.message && e.message !== 'Failed to fetch' ? e.message : 'We could not reach our system. Please check your connection and try again.'); });
  }

  function draw() {
    var d = D, active = d.projects.filter(function (p) { return p.stage !== 'Completed'; });
    document.title = d.client.name + ' | Client portal | ' + d.company.name;
    $('cp-hello').textContent = 'Welcome, ' + (d.client.contact ? d.client.contact.split(' ')[0] : d.client.name);
    $('cp-sub').innerHTML = esc(d.client.name) + ' · your projects, files, quotations, invoices and support with ' + esc(d.company.name) + ', in one place.';
    var openTk = d.tickets.filter(function (t) { return t.status !== 'Resolved'; }).length;
    $('cp-kpis').innerHTML = kpi(active.length, active.length === 1 ? 'active project' : 'active projects') + kpi(d.owed ? R(d.owed) : 'R 0', d.owed ? 'still to pay' : 'nothing owed', d.owed ? 'warn' : 'ok') + kpi(openTk, openTk === 1 ? 'open request' : 'open requests');
    drawProjects(); drawMoney(); drawSupport();
    if (!filesFor && d.projects.length) filesFor = (active[0] || d.projects[0]).id;
    $('cp-foot').innerHTML = 'This private link is for ' + esc(d.client.name) + ' and works until ' + fdate(d.until) + '. Please don’t share it outside your business.' +
      (wa || d.company.whatsapp ? ' Questions? <a href="https://wa.me/' + esc(d.company.whatsapp || wa) + '?text=' + encodeURIComponent('Hi ' + d.company.name + ', it’s ' + d.client.name + '. ') + '" target="_blank" rel="noopener">WhatsApp us</a>.' : '');
    $('cp-loading').hidden = true; $('cp-app').hidden = false;
    route();
  }
  function kpi(v, l, cls) { return '<div class="cp-kpi' + (cls ? ' cp-kpi--' + cls : '') + '"><b>' + esc(v) + '</b><span>' + esc(l) + '</span></div>'; }

  /* projects: stage track, progress, next steps, files still needed */
  function drawProjects() {
    var d = D, el = $('panel-projects');
    if (!d.projects.length) { el.innerHTML = '<div class="cp-empty"><h2>No projects yet</h2><p>Once a quotation is accepted, your project appears here with every step we take.</p></div>'; return; }
    el.innerHTML = d.projects.map(function (p) {
      var c = okColor(p.color), si = d.stages.indexOf(p.stage);
      var track = '<ol class="cp-track">' + d.stages.map(function (s, i) { return '<li class="' + (i < si || p.stage === 'Completed' ? 'done' : i === si ? 'now' : '') + '"><span></span><small>' + esc(s) + '</small></li>'; }).join('') + '</ol>';
      return '<article class="cp-proj"' + (c ? ' style="--tag:' + c + '"' : '') + '><header><div><h2>' + esc(p.name) + '</h2><p>' + esc(p.stage) + (p.due ? ' · planned finish ' + fdate(p.due) : '') + '</p></div>' +
        '<div class="cp-ring" style="--p:' + Math.max(0, Math.min(100, p.progress)) + '"><b>' + Math.round(p.progress) + '%</b><small>done</small></div></header>' + track +
        '<div class="cp-proj-grid"><div><h3>Coming up</h3>' + (p.next.length ? '<ul class="cp-next">' + p.next.map(function (n) { return '<li><span>' + esc(n.title) + '</span>' + (n.due ? '<small>' + fdate(n.due) + '</small>' : '') + '</li>'; }).join('') + '</ul>' : '<p class="text-muted">Nothing outstanding right now.</p>') +
        '<p class="cp-small">' + p.tasksDone + ' of ' + p.tasksTotal + ' steps complete</p></div>' +
        '<div class="cp-proj-cta"><h3>What we need from you</h3><p class="text-muted">Logos, photos, your company profile, page wording and signed documents for this project.</p><button type="button" class="btn btn--primary" data-files="' + esc(p.id) + '">Send files for this project</button></div></div></article>';
    }).join('') + (d.systems.length ? '<article class="cp-card"><h2>Your live systems</h2><ul class="cp-systems">' + d.systems.map(function (s) {
      var up = /^(Up|OK|Healthy|Live)/i.test(s.health || '') || (!s.health && s.status === 'Live');
      return '<li><span class="cp-dot ' + (up ? 'ok' : s.health ? 'bad' : '') + '"></span><b>' + esc(s.name) + '</b><small>' + esc(s.status || '') + '</small>' + (s.url ? '<a href="' + esc(s.url) + '" target="_blank" rel="noopener">Open</a>' : '') + '</li>';
    }).join('') + '</ul></article>' : '');
  }

  /* files: checklist and upload for one project */
  function drawFiles() {
    var el = $('panel-files'), d = D;
    if (!d.projects.length) { el.innerHTML = '<div class="cp-empty"><h2>Nothing to send yet</h2><p>When your project starts, you can send us your logo, photos and documents here.</p></div>'; return; }
    var pick = d.projects.length > 1 ? '<label class="cp-pick">Project <select id="cp-proj">' + d.projects.map(function (p) { return '<option value="' + esc(p.id) + '"' + (p.id === filesFor ? ' selected' : '') + '>' + esc(p.name) + '</option>'; }).join('') + '</select></label>' : '';
    el.innerHTML = '<article class="cp-card">' + pick + '<div id="cp-files-body"><p class="text-muted">Loading…</p></div></article>';
    var sel = $('cp-proj'); if (sel) sel.addEventListener('change', function () { filesFor = sel.value; history.replaceState(null, '', '#files-' + filesFor); drawFiles(); });
    post({ action: 'portalFiles', projectId: filesFor }).then(function (f) { renderFiles(f); }).catch(function (e) { $('cp-files-body').innerHTML = '<p class="text-muted">' + esc(e.message) + '</p>'; });
  }
  function renderFiles(f) {
    var body = $('cp-files-body'), got = f.required.filter(function (q) { return q.n; }).length;
    var cats = f.categories, groups = [];
    cats.forEach(function (c) { var g = groups.filter(function (x) { return x.g === c.g; })[0]; if (!g) groups.push(g = { g: c.g, list: [] }); g.list.push(c.k); });
    var catSelect = function (val) { return '<select data-ucat>' + groups.map(function (g) { return '<optgroup label="' + esc(g.g) + '">' + g.list.map(function (k) { return '<option' + (k === val ? ' selected' : '') + '>' + esc(k) + '</option>'; }).join('') + '</optgroup>'; }).join('') + '</select>'; };
    body.innerHTML = '<h2>Files for ' + esc(f.project.name) + '</h2><p class="text-muted">Send what you have; anything missing can follow later. Up to 10 MB per file. Your files go straight into your project folder with us.</p>' +
      '<div class="cp-need"><div class="cp-need-head"><b>What we need</b><span>' + got + ' of ' + f.required.length + ' received</span></div><div class="cp-need-bar"><i style="width:' + Math.round(got / f.required.length * 100) + '%"></i></div>' +
      '<ul>' + f.required.map(function (q) { return '<li class="' + (q.n ? 'ok' : '') + '"><span class="cp-tick" aria-hidden="true">' + (q.n ? '✓' : '') + '</span><b>' + esc(q.k) + '</b>' + (q.n ? '<small>received</small>' : '<button type="button" class="btn btn--outline btn--sm" data-need="' + esc(q.k) + '">Upload</button>') + '</li>'; }).join('') + '</ul></div>' +
      '<label class="cp-drop" id="cp-drop"><input type="file" multiple id="cp-file" hidden /><b>Choose files or drop them here</b><span>Logos, photos, documents, designs you like, anything that helps</span></label>' +
      '<div id="cp-queue"></div>' +
      (f.files.length ? '<h3 class="cp-h3">Already with us (' + f.files.length + ')</h3><ul class="cp-files">' + f.files.map(function (x) { return '<li><span class="cp-ext">' + esc((/\.([a-z0-9]+)$/i.exec(x.name) || [0, 'FILE'])[1].toUpperCase()) + '</span><div><b>' + esc(x.name) + '</b><small>' + esc(x.category || 'File') + (x.note ? ' · ' + esc(x.note) : '') + ' · ' + fsize(x.size) + ' · ' + fdate(String(x.updated).slice(0, 10)) + (x.mine ? ' · sent by you' : ' · from ' + esc(D.company.name)) + '</small></div></li>'; }).join('') + '</ul>' : '');
    var input = $('cp-file'), preset = '';
    $$('[data-need]', body).forEach(function (b) { b.addEventListener('click', function () { preset = b.getAttribute('data-need'); input.click(); }); });
    input.addEventListener('change', function () { queue(input.files, preset); preset = ''; input.value = ''; });
    var drop = $('cp-drop');
    drop.addEventListener('dragover', function (e) { e.preventDefault(); drop.classList.add('over'); });
    drop.addEventListener('dragleave', function () { drop.classList.remove('over'); });
    drop.addEventListener('drop', function (e) { e.preventDefault(); drop.classList.remove('over'); queue(e.dataTransfer.files, ''); });

    function guess(file) {
      var n = file.name.toLowerCase(), img = /^image\//.test(file.type || '');
      var rules = [[/logo/, 'Logo'], [/colou?r|font|palette/, 'Brand colours and fonts'], [/brand/, 'Brand guide'], [/profile/, 'Company profile'], [/portfolio/, 'Portfolio'], [/design|mock|layout|blueprint/, 'Website design'],
        [/content|copy|wording|text/, 'Website content'], [/brief|requirement/, 'Brief and requirements'], [/agreement|contract|signed/, 'Agreement'], [/proof|pop|payment/, 'Proof of payment'],
        [/certificate|cipc|registration|bbbee/, 'Registration and certificates'], [/price|menu/, 'Price list'], [/privacy|popia/, 'Privacy policy'], [/terms/, 'Terms and conditions'], [/polic/, 'Policy'], [/product/, 'Product'], [/team|staff/, 'Team photo']];
      for (var i = 0; i < rules.length; i++) if (rules[i][0].test(n)) return rules[i][1];
      return img ? 'Photo' : 'Other';
    }
    function queue(list, pre) {
      list = Array.prototype.slice.call(list || []);
      var bad = list.filter(function (x) { return !UPLOAD_OK.test(x.name) || x.size > UPLOAD_MAX; });
      if (bad.length) toast(bad.map(function (x) { return x.name; }).join(', ') + ': only images, PDF, Office, text, zip and media files up to 10 MB can be sent.', true);
      list = list.filter(function (x) { return bad.indexOf(x) === -1; }); if (!list.length) return;
      var q = $('cp-queue');
      q.innerHTML = '<div class="cp-queue"><h3>Tell us what each file is</h3>' + list.map(function (x, i) {
        return '<div class="cp-qrow" data-i="' + i + '"><div class="cp-qname"><b>' + esc(x.name) + '</b><small>' + fsize(x.size) + '</small></div><label>What is it?' + catSelect(pre || guess(x)) + '</label><label>Note <small>(optional)</small><input data-unote maxlength="80" placeholder="e.g. which product or page" /></label></div>';
      }).join('') + '<div class="cp-qact"><button type="button" class="btn btn--ghost" id="cp-qcancel">Cancel</button><button type="button" class="btn btn--primary" id="cp-qsend">Send ' + list.length + ' file' + (list.length === 1 ? '' : 's') + '</button></div><p class="cp-prog" id="cp-prog" hidden></p></div>';
      $('cp-qcancel').addEventListener('click', function () { q.innerHTML = ''; });
      $('cp-qsend').addEventListener('click', function () {
        var btn = this, jobs = $$('.cp-qrow', q).map(function (row) { return { f: list[+row.getAttribute('data-i')], category: row.querySelector('[data-ucat]').value, note: row.querySelector('[data-unote]').value.trim() }; });
        btn.disabled = true; $('cp-qcancel').disabled = true;
        var prog = $('cp-prog'), ok = 0; prog.hidden = false;
        jobs.reduce(function (pr, j, i) {
          return pr.then(function () {
            prog.textContent = 'Sending ' + (i + 1) + ' of ' + jobs.length + ': ' + j.f.name + '…';
            return read(j.f).then(function (b64) { return (/^image\/(png|jpe?g|gif|webp|bmp)$/.test(j.f.type || '') ? preview(j.f) : Promise.resolve('')).then(function (pv) {
              return post({ action: 'portalUpload', projectId: f.project.id, name: j.f.name, mime: j.f.type || '', data: b64, category: j.category, note: j.note, preview: pv }); }); })
              .then(function () { ok++; }, function (e) { toast(j.f.name + ': ' + e.message, true); });
          });
        }, Promise.resolve()).then(function () { if (ok) toast('Thank you! ' + ok + ' file' + (ok === 1 ? '' : 's') + ' received.'); drawFiles(); });
      });
      q.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }
  function read(file) { return new Promise(function (res, rej) { var fr = new FileReader(); fr.onload = function () { res(String(fr.result).replace(/^data:[^,]*,/, '')); }; fr.onerror = function () { rej(new Error('Could not read the file.')); }; fr.readAsDataURL(file); }); }
  function preview(file) {
    return new Promise(function (res) {
      var url = URL.createObjectURL(file), img = new Image();
      img.onload = function () { try { var k = Math.min(1, 480 / Math.max(img.naturalWidth, img.naturalHeight)), c = document.createElement('canvas'); c.width = Math.max(1, Math.round(img.naturalWidth * k)); c.height = Math.max(1, Math.round(img.naturalHeight * k)); var g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height); res(c.toDataURL('image/jpeg', 0.7).replace(/^data:image\/jpeg;base64,/, '')); } catch (e) { res(''); } URL.revokeObjectURL(url); };
      img.onerror = function () { URL.revokeObjectURL(url); res(''); }; img.src = url;
    });
  }

  /* quotations and invoices, with banking details when something is owed */
  function drawMoney() {
    var d = D, el = $('panel-money');
    var qs2 = d.quotes.length ? '<table class="cp-table"><thead><tr><th>Quotation</th><th>Status</th><th class="num">Amount</th><th></th></tr></thead><tbody>' + d.quotes.map(function (q) {
      return '<tr><td><b>' + esc(q.id) + '</b><small>' + esc(q.title) + '</small></td><td><span class="cp-pill is-' + esc(q.status.toLowerCase()) + '">' + esc(q.status === 'Sent' ? 'Waiting for you' : q.status) + '</span>' + (q.status === 'Sent' && q.validUntil ? '<small>valid until ' + fdate(q.validUntil) + '</small>' : '') + '</td>' +
        '<td class="num">' + R(q.total) + (q.option === 'Subscription' && q.monthly ? '<small>+ ' + R(q.monthly) + '/month</small>' : '') + '</td><td class="num">' + (q.link ? '<a class="btn btn--' + (q.status === 'Sent' ? 'primary' : 'outline') + ' btn--sm" href="' + esc(q.link) + '">' + (q.status === 'Sent' ? 'Review and accept' : 'View') + '</a>' : '') + '</td></tr>';
    }).join('') + '</tbody></table>' : '<p class="text-muted">No quotations yet.</p>';
    var inv = d.invoices.length ? '<table class="cp-table"><thead><tr><th>Invoice</th><th>Status</th><th class="num">Total</th><th class="num">Still to pay</th></tr></thead><tbody>' + d.invoices.map(function (i) {
      return '<tr><td><b>' + esc(i.id) + '</b><small>' + esc([i.kind, i.period].filter(Boolean).join(' · ')) + ' · ' + fdate(i.issued) + '</small></td><td><span class="cp-pill is-' + esc(String(i.status).toLowerCase().replace(/\s+/g, '-')) + '">' + esc(i.status) + '</span>' + (i.balance && i.due ? '<small>due ' + fdate(i.due) + '</small>' : '') + '</td><td class="num">' + R(i.total) + '</td><td class="num"><b>' + (i.balance ? R(i.balance) : '–') + '</b></td></tr>';
    }).join('') + '</tbody></table>' : '<p class="text-muted">No invoices yet.</p>';
    var bank = d.bank && (d.bank.number || d.bank.bank) ? '<aside class="cp-bank"><h3>How to pay</h3><dl>' + [['Bank', d.bank.bank], ['Account name', d.bank.name], ['Account number', d.bank.number], ['Branch code', d.bank.branch]].filter(function (x) { return x[1]; }).map(function (x) { return '<dt>' + x[0] + '</dt><dd>' + esc(x[1]) + '</dd>'; }).join('') +
      '</dl><p>Please use the <b>invoice number</b> as your payment reference, and send proof of payment under Send files.</p></aside>' : '';
    el.innerHTML = '<div class="cp-money' + (bank ? '' : ' cp-money--solo') + '"><div><article class="cp-card"><h2>Quotations</h2>' + qs2 + '</article><article class="cp-card"><h2>Invoices</h2>' + (d.owed ? '<p class="cp-owed">Still to pay: <b>' + R(d.owed) + '</b></p>' : '') + inv + '</article></div>' + bank + '</div>';
  }

  /* support: requests and a form */
  function drawSupport() {
    var d = D, el = $('panel-support');
    el.innerHTML = '<div class="cp-support"><form class="cp-card cp-form" id="cp-tk" novalidate><h2>Ask for help</h2><p class="text-muted">Something not working, or a change you need? Tell us here and our team is notified straight away.</p>' +
      (d.systems.length ? '<label>Which system?<select name="systemId"><option value="">Not sure / general</option>' + d.systems.map(function (s) { return '<option value="' + esc(s.id) + '">' + esc(s.name) + '</option>'; }).join('') + '</select></label>' : '') +
      '<label>Short title<input name="subject" maxlength="120" required placeholder="e.g. Contact form is not sending" /></label><label>What is happening?<textarea name="detail" rows="5" maxlength="3000" required placeholder="What did you do, what did you expect, and what happened instead?"></textarea></label>' +
      '<label class="cp-check"><input type="checkbox" name="urgent" /> It is urgent (customers are affected)</label><button class="btn btn--primary" type="submit">Send request</button></form>' +
      '<article class="cp-card"><h2>Your requests</h2>' + (d.tickets.length ? '<ul class="cp-tickets">' + d.tickets.map(function (t) { return '<li><div><b>' + esc(t.subject) + '</b><small>' + esc(t.id) + ' · ' + fdate(t.created) + (t.resolved ? ' · resolved ' + fdate(t.resolved) : '') + '</small></div><span class="cp-pill is-' + esc(t.status.toLowerCase().replace(/\s+/g, '-')) + '">' + esc(t.status) + '</span></li>'; }).join('') + '</ul>' : '<p class="text-muted">No requests yet.</p>') + '</article></div>';
    $('cp-tk').addEventListener('submit', function (e) {
      e.preventDefault(); var f = e.target, btn = f.querySelector('button[type=submit]');
      if (f.subject.value.trim().length < 3 || f.detail.value.trim().length < 5) { toast('Please add a short title and a little detail.', true); return; }
      btn.disabled = true; btn.textContent = 'Sending…';
      post({ action: 'portalTicket', subject: f.subject.value, detail: f.detail.value, urgent: f.urgent.checked, systemId: f.systemId ? f.systemId.value : '' })
        .then(function (r) { toast('Request ' + r.id + ' sent. We will be in touch soon.'); return load().then(function () { show('support'); }); })
        .catch(function (x) { btn.disabled = false; btn.textContent = 'Send request'; toast(x.message, true); });
    });
  }

  /* tabs follow the address (#projects, #files-P-1001, #money, #support) */
  function show(tab) {
    $$('#cp-tabs a').forEach(function (a) { var on = a.getAttribute('data-tab') === tab; a.classList.toggle('on', on); if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    ['projects', 'files', 'money', 'support'].forEach(function (k) { $('panel-' + k).hidden = k !== tab; });
    if (tab === 'files') drawFiles();
  }
  function route() {
    var h = location.hash.replace(/^#/, ''), m = /^files-(P-\d+)$/.exec(h);
    if (m && D.projects.some(function (p) { return p.id === m[1]; })) { filesFor = m[1]; show('files'); return; }
    show(['projects', 'files', 'money', 'support'].indexOf(h) !== -1 ? h : 'projects');
  }
  window.addEventListener('hashchange', function () { if (D) route(); });
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-files]'); if (b) { location.hash = 'files-' + b.getAttribute('data-files'); }
  });
  load();
})();
