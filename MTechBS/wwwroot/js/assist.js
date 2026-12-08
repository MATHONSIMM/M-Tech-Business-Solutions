/* M-Tech Assist: guided quote assistant. Questions with tap-able answers plus free typing; the recommendation and
   both payment options come from pricing-engine.js (the same engine the backend uses for the emailed quotation). */
(function () {
  'use strict';
  var root = document.getElementById('assist');
  if (!root || typeof estimateQuote_ !== 'function') return;
  var api = root.getAttribute('data-api') || '', wa = root.getAttribute('data-wa') || '', tel = root.getAttribute('data-tel') || '';
  var panel = document.getElementById('assist-panel'), log = document.getElementById('assist-log'), choicesEl = document.getElementById('assist-choices');
  var form = document.getElementById('assist-form'), input = document.getElementById('assist-text'), openBtn = document.getElementById('assist-open');
  var termsHref = (document.getElementById('assist-terms') || {}).href || '/terms';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var spec, answered, step, quote, choice, channel = 'email', busy = false;
  var INDUSTRIES = ['Construction and trades', 'Travel and tourism', 'Retail', 'Hospitality and events', 'Professional services', 'Healthcare', 'Beauty and wellness', 'Education', 'Other'];
  var STEPS = ['need', 'industry', 'pages', 'design', 'features', 'timeline'];
  var ASK = {
    need: 'What can we build for you?',
    industry: 'What kind of business is it?',
    pages: 'Roughly how many pages do you need? Think Home, About, Services, Contact and so on.',
    design: 'How should it look?',
    features: 'Which of these do you need? Pick all that apply, then tap Done.',
    timeline: 'When would you like to go live?',
  };

  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var R = function (n) { return 'R ' + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); };
  var el = function (tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };

  function scroll() { log.scrollTop = log.scrollHeight; }
  function say(html, who) {
    var m = el('div', 'msg ' + (who === 'me' ? 'msg-me' : 'msg-bot'), html);
    log.appendChild(m); scroll(); return m;
  }
  function bot(html, then) {
    if (reduce) { say(html); if (then) then(); return; }
    var t = say('<span class="typing"><i></i><i></i><i></i></span>');
    setTimeout(function () { t.innerHTML = html; scroll(); if (then) then(); }, 450);
  }
  function chips(list, onPick, opts) {
    opts = opts || {};
    choicesEl.innerHTML = '';
    var picked = (opts.selected || []).slice();
    list.forEach(function (c) {
      var b = el('button', 'chip' + (picked.indexOf(c[0]) !== -1 ? ' on' : ''), esc(c[1]));
      b.type = 'button';
      if (opts.multi) b.setAttribute('aria-pressed', picked.indexOf(c[0]) !== -1 ? 'true' : 'false');
      b.addEventListener('click', function () {
        if (busy) return;
        if (!opts.multi) { onPick(c[0], c[1]); return; }
        var i = picked.indexOf(c[0]);
        if (i === -1) picked.push(c[0]); else picked.splice(i, 1);
        b.classList.toggle('on', i === -1); b.setAttribute('aria-pressed', i === -1 ? 'true' : 'false');
      });
      choicesEl.appendChild(b);
    });
    if (opts.multi) {
      var d = el('button', 'chip chip-done', 'Done'); d.type = 'button';
      d.addEventListener('click', function () { onPick(picked); });
      choicesEl.appendChild(d);
    }
  }
  function clearChips() { choicesEl.innerHTML = ''; }

  /* ---------- steps ---------- */

  function next() {
    for (var i = 0; i < STEPS.length; i++) if (!answered[STEPS[i]]) { ask(STEPS[i]); return; }
    recommend();
  }
  function ask(s) {
    step = s;
    input.placeholder = s === 'industry' ? 'Or type your industry' : 'Or type your answer';
    bot(esc(ASK[s]), function () {
      if (s === 'need') chips(SPEC_OPTIONS.need, function (v, l) { me(l); spec.need = v; answered.need = true; if (v === 'system') { spec.pages = spec.pages || 5; answered.pages = true; } next(); });
      else if (s === 'industry') chips(INDUSTRIES.map(function (x) { return [x, x]; }), function (v) { me(v); spec.industry = v === 'Other' ? '' : v; answered.industry = true; next(); });
      else if (s === 'pages') chips(SPEC_OPTIONS.pages, function (v, l) { me(l); spec.pages = v; answered.pages = true; next(); });
      else if (s === 'design') chips(SPEC_OPTIONS.design, function (v, l) { me(l); spec.design = v; answered.design = true; next(); });
      else if (s === 'features') chips(SPEC_OPTIONS.features, function (list) {
        spec.features = list; answered.features = true;
        me(list.length ? list.map(function (f) { return labelOf_(SPEC_OPTIONS.features, f); }).join(', ') : 'None of these');
        next();
      }, { multi: true, selected: spec.features });
      else if (s === 'timeline') chips(SPEC_OPTIONS.timeline, function (v, l) { me(l); spec.timeline = v; answered.timeline = true; next(); });
    });
  }
  function me(text) { clearChips(); say(esc(text), 'me'); }

  /** Free text at any point: read it into the specification, say what was understood, carry on. */
  function typed(text) {
    me(text);
    if (step === 'contact' || step === 'done') { spec.notes = (spec.notes ? spec.notes + ' ' : '') + text; bot('Thanks, I have added that to your notes.'); return; }
    if (step === 'industry' && text.length < 40 && !/\d/.test(text)) { spec.industry = text; answered.industry = true; }
    var local = parseSpecText_(text);
    var apply = function (p, mode) {
      var got = [];
      if (p.need) { spec.need = p.need; answered.need = true; got.push(labelOf_(SPEC_OPTIONS.need, p.need).toLowerCase()); }
      if (p.industry && !answered.industry) { spec.industry = p.industry; answered.industry = true; got.push(p.industry); }
      if (p.pages) { spec.pages = p.pages; answered.pages = true; got.push(p.pages + ' pages'); }
      if (p.design) { spec.design = p.design; answered.design = true; got.push(labelOf_(SPEC_OPTIONS.design, p.design).toLowerCase() + ' design'); }
      if (p.features && p.features.length) {
        p.features.forEach(function (f) { if (spec.features.indexOf(f) === -1) spec.features.push(f); });
        got.push(p.features.map(function (f) { return labelOf_(SPEC_OPTIONS.features, f).toLowerCase(); }).join(', '));
      }
      if (p.timeline) { spec.timeline = p.timeline; answered.timeline = true; }
      if (p.notes) spec.notes = (spec.notes ? spec.notes + ' ' : '') + p.notes;
      if (!got.length) {
        spec.notes = (spec.notes ? spec.notes + ' ' : '') + text;
        if (step === 'quote') { bot('Noted, I have added that to your request. Choose an option below when you are ready.', function () { optionChips(); }); return; }
        bot('Thanks, I have noted that. A few quick questions so I can price it properly.', function () { if (answered[step]) next(); else ask(step || 'need'); });
        return;
      }
      if (step === 'features' || step === 'quote') answered.features = true;
      bot('Got it: ' + esc(got.join('; ')) + '.' + (mode === 'ai' ? '' : ''), function () { quote = null; next(); });
    };
    if (api && text.length > 25) {
      busy = true;
      post({ action: 'advisorParse', text: text }).then(function (d) { busy = false; apply(d.spec || local, d.mode); })
        .catch(function () { busy = false; apply(local, 'local'); });
    } else apply(local, 'local');
  }

  /* ---------- recommendation ---------- */

  function recommend() {
    step = 'quote';
    quote = estimateQuote_(spec);
    var q = quote, o = q.onceOff, s = q.subscription;
    var card = '<div class="q-card"><span class="q-eyebrow">Recommended for you</span><strong class="q-name">' + esc(q.packageName) + '</strong>' +
      '<p class="q-why">Because you need ' + esc(q.reasons.slice(0, 3).join(', ')) + '.</p>' +
      '<div class="q-opts">' +
      '<div class="q-opt"><span>Pay once-off</span><b>' + (o.from ? 'from ' : '') + R(o.total) + '</b><small>50% deposit ' + R(o.schedule[0].amount) + ', then 30% and 20%</small></div>' +
      '<div class="q-opt q-opt-sub"><span>Monthly subscription</span><b>' + (s.monthlyFrom ? 'from ' : '') + R(s.monthly) + '<em>/month</em></b><small>' +
      (s.upfront !== null ? R(s.upfront) + ' once-off onboarding' : 'onboarding after a discovery call') + ', ' + s.termMonths + '-month term</small></div></div>' +
      (o.addons.length ? '<p class="q-note">Once-off price includes: ' + esc(o.addons.map(function (a) { return a.name; }).join(', ')) + '.</p>' : '') +
      (s.includes.length ? '<p class="q-note">' + esc(s.plan) + ' already includes ' + esc(s.includes.join(', ').toLowerCase()) + '.</p>' : '') +
      (q.needsDiscovery ? '<p class="q-note">This is a starting estimate. We confirm the full scope after a short discovery call.</p>' : '') +
      '<p class="q-note">Prices exclude VAT. Hosting and support on the once-off option: ' + esc(o.care.name) + ' ' + (o.care.from ? 'from ' : '') + R(o.care.monthly) + '/month (optional).</p></div>';
    bot('Here is what I recommend.', function () {
      say(card).classList.add('msg-wide');
      bot('Which payment option would you like?', optionChips);
    });
  }
  function optionChips() {
    chips([['onceoff', 'Pay once-off'], ['subscription', 'Monthly subscription'], ['change', 'Change my answers']], function (v, l) {
      me(l);
      if (v === 'change') { answered = { need: false }; spec.features = []; STEPS.forEach(function (k) { answered[k] = false; }); next(); return; }
      choice = v; contact();
    });
  }

  /* ---------- contact and send ---------- */

  function contact() {
    step = 'contact';
    var opts = [['email', 'By email']];
    if (wa) opts.push(['whatsapp', 'On WhatsApp'], ['both', 'Email and WhatsApp']);
    bot('Great choice. How would you like to receive your quotation? Either way it comes straight to our team with a reference number.', function () {
      chips(opts, function (v, l) { me(l); channel = v; contactForm(); });
    });
  }

  function contactForm() {
    var needEmail = channel !== 'whatsapp', needPhone = channel !== 'email';
    bot(needEmail ? 'Where should we send it?' : 'What is your WhatsApp number, so we can reply to you?', function () {
      var f = el('form', 'q-form');
      f.setAttribute('novalidate', '');
      f.innerHTML =
        '<label>Your name<input name="name" required maxlength="80" autocomplete="name"></label>' +
        '<label>Email' + (needEmail ? '' : ' <span>(optional)</span>') + '<input name="email" type="email" maxlength="120" autocomplete="email"></label>' +
        '<label>' + (needPhone ? 'WhatsApp number' : 'Phone or WhatsApp <span>(optional)</span>') + '<input name="phone" type="tel" maxlength="25" autocomplete="tel" placeholder="e.g. 072 123 4567"></label>' +
        '<label>Business name <span>(optional)</span><input name="company" maxlength="120" autocomplete="organization"></label>' +
        '<label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>' +
        '<label class="q-consent"><input type="checkbox" name="consent"> <span>I agree to the <a href="' + esc(termsHref) + '" target="_blank" rel="noopener">terms</a> and to M-Tech contacting me about this quotation.</span></label>' +
        '<p class="q-err" role="alert" hidden></p>' +
        '<button type="submit" class="btn btn--primary">' + (channel === 'whatsapp' ? 'Send on WhatsApp' : channel === 'both' ? 'Send by email and WhatsApp' : 'Email my quotation') + '</button>';
      say('').appendChild(f).parentNode.classList.add('msg-wide');
      f.addEventListener('submit', function (e) { e.preventDefault(); send(f); });
      setTimeout(function () { f.querySelector('input').focus(); }, 50);
    });
  }

  function waText(d, body) {
    return 'Hi M-Tech, I built a quotation with M-Tech Assist.' + (d.requestId ? '\nRequest: ' + d.requestId + (d.quoteId ? ' (quote ' + d.quoteId + ')' : '') : '') + '\nName: ' + body.name + (body.company ? '\nCompany: ' + body.company : '') + '\n' + (d.summary || quoteSummaryText_(quote, choice));
  }

  function send(f) {
    var v = function (n) { return (f.elements[n].value || '').trim(); };
    var err = f.querySelector('.q-err'), btn = f.querySelector('button'), label = btn.textContent;
    var fail = function (m) { err.textContent = m; err.hidden = false; };
    err.hidden = true;
    if (v('name').length < 2) return fail('Please enter your name.');
    if ((channel !== 'whatsapp' || v('email')) && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v('email'))) return fail('Please enter a valid email address.');
    if (channel !== 'email' && v('phone').replace(/\D/g, '').length < 9) return fail('Please enter your WhatsApp number.');
    if (!f.elements.consent.checked) return fail('Please tick the box so we may send your quotation.');
    btn.disabled = true; btn.textContent = 'Sending...';
    // open the WhatsApp tab now (inside the tap) so the browser doesn't block it; it gets its address once the request is saved
    var win = channel !== 'email' && wa ? window.open('', '_blank') : null;
    var body = { action: 'advisorQuote', name: v('name'), email: v('email'), phone: v('phone'), company: v('company'), website: v('website'), consent: true, channel: channel, choice: choice, spec: spec };
    var finish = function (d) {
      if (win) { var link = d.whatsapp || 'https://wa.me/' + wa + '?text=' + encodeURIComponent(waText(d, body)); try { win.location.href = link; d.waOpened = true; } catch (x) { d.waOpened = false; } }
      done(f, d, body);
    };
    if (!api) return finish({ emailed: false, offline: true });
    post(body).then(finish).catch(function (e) {
      var m = e && e.message || '';
      if (/^Please |a lot of requests/.test(m)) { if (win) win.close(); btn.disabled = false; btn.textContent = label; fail(m); return; }
      // older backend or a hiccup: still put it in the system as an enquiry so nothing is lost
      var msg = 'M-Tech Assist quotation request (wants it by ' + channel + ')\n' + quoteSummaryText_(quote, choice) + '\n\nNeed: ' + labelOf_(SPEC_OPTIONS.need, spec.need) + '\nIndustry: ' + (spec.industry || '-') + '\nPages: ' + spec.pages +
        '\nDesign: ' + labelOf_(SPEC_OPTIONS.design, spec.design) + '\nFeatures: ' + (spec.features.map(function (x) { return labelOf_(SPEC_OPTIONS.features, x); }).join(', ') || 'none extra') + '\nTimeline: ' + labelOf_(SPEC_OPTIONS.timeline, spec.timeline) + (spec.notes ? '\nNotes: ' + spec.notes : '');
      post({ action: 'submitEnquiry', name: body.name, email: body.email, phone: body.phone, company: body.company, service: spec.need === 'system' || spec.need === 'web+system' ? 'Software & Business Systems' : 'Website Development', message: msg })
        .then(function (r) { finish({ emailed: false, recorded: true, requestId: r && r.id, summary: quoteSummaryText_(quote, choice) }); })
        .catch(function () { finish({ emailed: false, offline: true }); });
    });
  }

  function done(f, d, body) {
    step = 'done';
    f.parentNode.removeChild(f);
    var first = esc(body.name.split(' ')[0]);
    var ref = d.requestId ? ' Your reference is <b>' + esc(d.requestId) + '</b>.' : '';
    var waLink = d.whatsapp || (wa ? 'https://wa.me/' + wa + '?text=' + encodeURIComponent(waText(d, body)) : '');
    var parts = [];
    if (d.emailed) parts.push('Your quotation is on its way to <b>' + esc(body.email) + '</b>.');
    if (d.offline) parts.push('We could not reach our system just now, so please send it to us on WhatsApp' + (tel ? ' or call us' : '') + '.');
    else parts.push('It is in our system and our team will check it and get back to you.');
    if (channel !== 'email' && !d.offline) parts.push(d.waOpened ? 'WhatsApp has opened with your quotation; just tap send.' : 'Tap below to send it on WhatsApp.');
    bot('Thank you, ' + first + '.' + ref + ' ' + parts.join(' '), function () {
      var a = el('div', 'q-actions');
      if (waLink && (channel !== 'email' || d.offline)) a.innerHTML += '<a class="btn q-wa" href="' + esc(waLink) + '" target="_blank" rel="noopener">' + (d.waOpened ? 'Open WhatsApp again' : 'Send to WhatsApp') + '</a>';
      if (tel) a.innerHTML += '<a class="btn btn--outline" href="tel:' + esc(tel) + '">Call us</a>';
      if (d.offline) { var to = root.getAttribute('data-email'); if (to) a.innerHTML += '<a class="btn btn--outline" href="mailto:' + esc(to) + '?subject=' + encodeURIComponent('Quotation request') + '&body=' + encodeURIComponent(waText(d, body)) + '">Email us</a>'; }
      if (a.innerHTML) say('').appendChild(a).parentNode.classList.add('msg-wide');
    });
  }

  function post(body) {
    return fetch(api, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body) })
      .then(function (r) { return r.json(); })
      .then(function (d) { if (!d.ok) throw new Error(d.error || 'failed'); return d.data; });
  }

  /* ---------- open, close, restart ---------- */

  function start() {
    spec = { need: 'new', industry: '', pages: 5, design: 'custom', features: [], timeline: 'flexible', notes: '' };
    answered = {}; quote = null; choice = null; step = 'need';
    log.innerHTML = ''; clearChips();
    bot('Hi, I am M-Tech Assist. I can price your website or business system in about a minute, with a once-off and a monthly option.', function () { ask('need'); });
  }
  function open() {
    panel.hidden = false;
    requestAnimationFrame(function () { root.classList.add('is-open'); });
    openBtn.setAttribute('aria-expanded', 'true');
    if (!spec) start();
    setTimeout(function () { input.focus(); }, 60);
    try { sessionStorage.setItem('mt-assist-seen', '1'); } catch (e) { /* storage blocked */ }
  }
  function close() {
    root.classList.remove('is-open');
    openBtn.setAttribute('aria-expanded', 'false');
    setTimeout(function () { panel.hidden = true; }, reduce ? 0 : 220);
    openBtn.focus();
  }
  openBtn.addEventListener('click', function () { if (root.classList.contains('is-open')) close(); else open(); });
  document.getElementById('assist-close').addEventListener('click', close);
  document.getElementById('assist-restart').addEventListener('click', start);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && root.classList.contains('is-open')) close(); });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var t = input.value.trim();
    if (!t || busy) return;
    input.value = '';
    typed(t.slice(0, 600));
  });
  // any "Get a quote" link on the page opens the assistant
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-assist]');
    if (a) { e.preventDefault(); open(); }
  });

  // show the dock with a short entrance, and a nudge once per visit
  setTimeout(function () { root.classList.add('is-ready'); }, reduce ? 0 : 600);
  var seen = false; try { seen = sessionStorage.getItem('mt-assist-seen') === '1'; } catch (e) { seen = false; }
  if (!seen && !reduce) setTimeout(function () { if (!root.classList.contains('is-open')) root.classList.add('nudge'); }, 6000);
})();
