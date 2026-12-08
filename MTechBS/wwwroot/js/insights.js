/* Insights & resources: article filters and search, reading progress, share links, checklists and free tools. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var R = function (n) { return 'R ' + String(Math.round(n || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); };
  var BASE = document.documentElement.getAttribute('data-base') || '';
  var store = { get: function (k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }, set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage blocked */ } } };

  /* ---- hub: topic chips and search ---- */
  var grid = $('#res-grid');
  if (grid) {
    var cat = '', q = '', cards = $$('.post-card', grid), empty = $('#res-empty');
    var apply = function () {
      var shown = 0;
      cards.forEach(function (c) { var ok = (!cat || c.getAttribute('data-cat') === cat) && (!q || c.getAttribute('data-text').toLowerCase().indexOf(q) !== -1); c.hidden = !ok; if (ok) shown++; });
      empty.hidden = shown > 0;
    };
    $$('.res-chip').forEach(function (b) { b.addEventListener('click', function () { $$('.res-chip').forEach(function (x) { x.classList.toggle('on', x === b); }); cat = b.getAttribute('data-cat'); apply(); }); });
    var qi = $('#res-q');
    if (qi) qi.addEventListener('input', function () { q = qi.value.trim().toLowerCase(); if (q && location.hash !== '#articles') { var a = $('#articles'); if (a && a.getBoundingClientRect().top > window.innerHeight) a.scrollIntoView({ behavior: 'smooth' }); } apply(); });
  }

  /* ---- article: reading progress, copy link ---- */
  var bar = $('#read-bar'), art = $('.article');
  if (bar && art) {
    var upd = function () { var r = art.getBoundingClientRect(), h = r.height - window.innerHeight * 0.6; bar.style.width = Math.max(0, Math.min(100, (-r.top + 120) / Math.max(1, h) * 100)) + '%'; };
    window.addEventListener('scroll', upd, { passive: true }); upd();
  }
  $$('[data-copy]').forEach(function (b) {
    b.addEventListener('click', function () {
      var t = b.getAttribute('data-copy'), done = function () { var o = b.textContent; b.textContent = 'Link copied'; setTimeout(function () { b.textContent = o; }, 1800); };
      if (navigator.clipboard) navigator.clipboard.writeText(t).then(done, done); else done();
    });
  });

  /* ---- checklists ---- */
  var gw = $('#guide');
  if (gw) {
    var key = 'mtech-guide-' + gw.getAttribute('data-guide'), boxes = $$('input[type=checkbox]', gw), saved = store.get(key) || {};
    var paint = function () {
      var n = boxes.filter(function (b) { return b.checked; }).length;
      $('#g-done').textContent = n; $('#g-fill').style.width = (n / boxes.length * 100) + '%';
      $('#g-complete').hidden = n !== boxes.length;
    };
    boxes.forEach(function (b) { b.checked = !!saved[b.getAttribute('data-i')]; b.addEventListener('change', function () { saved[b.getAttribute('data-i')] = b.checked; store.set(key, saved); paint(); }); });
    $('[data-print]', gw).addEventListener('click', function () { window.print(); });
    $('[data-reset]', gw).addEventListener('click', function () { saved = {}; store.set(key, saved); boxes.forEach(function (b) { b.checked = false; }); paint(); });
    paint();
  }

  /* ---- tools ---- */
  var tool = $('#tool'), kind = tool && tool.getAttribute('data-tool');
  if (kind === 'admin-time-calculator') {
    var rowsEl = $('#calc-rows'), K = 'mtech-tool-admin';
    var tasks = store.get(K) || [['Typing quotations', 8, 25], ['Chasing payments', 6, 10], ['Updating spreadsheets', 10, 15], ['Answering the same questions', 20, 5]];
    var drawRows = function () {
      rowsEl.innerHTML = tasks.map(function (t, i) {
        return '<div class="calc-row" data-i="' + i + '"><input aria-label="Task" value="' + String(t[0]).replace(/"/g, '&quot;') + '" data-f="0" maxlength="60">' +
          '<input aria-label="Times a week" type="number" min="0" inputmode="numeric" value="' + t[1] + '" data-f="1"><input aria-label="Minutes each" type="number" min="0" inputmode="numeric" value="' + t[2] + '" data-f="2">' +
          '<button type="button" class="calc-del" aria-label="Remove task">&times;</button></div>';
      }).join('');
    };
    var calc = function () {
      var rate = Number($('#calc-rate').value) || 0, pct = Number($('#calc-pct').value) / 100;
      var mins = tasks.reduce(function (a, t) { return a + (Number(t[1]) || 0) * (Number(t[2]) || 0); }, 0) * 4.33;
      var hrs = mins / 60, month = hrs * rate;
      $('#calc-pct-out').textContent = Math.round(pct * 100) + '%';
      $('#r-hours').textContent = (hrs < 10 ? hrs.toFixed(1) : Math.round(hrs)) + ' hours';
      $('#r-month').textContent = R(month); $('#r-year').textContent = R(month * 12);
      $('#r-save').textContent = R(month * pct) + ' a month';
      $('#r-save-h').textContent = 'and about ' + Math.round(hrs * pct) + ' hours back every month';
      store.set(K, tasks);
    };
    rowsEl.addEventListener('input', function (e) { var r = e.target.closest('.calc-row'); if (!r) return; tasks[+r.getAttribute('data-i')][+e.target.getAttribute('data-f')] = e.target.value; calc(); });
    rowsEl.addEventListener('click', function (e) { var d = e.target.closest('.calc-del'); if (!d) return; tasks.splice(+d.parentNode.getAttribute('data-i'), 1); drawRows(); calc(); });
    $('#calc-add').addEventListener('click', function () { tasks.push(['New task', 5, 10]); drawRows(); calc(); var last = $$('.calc-row input', rowsEl); if (last.length) last[last.length - 3].select(); });
    $('#calc-rate').addEventListener('input', calc); $('#calc-pct').addEventListener('input', calc);
    drawRows(); calc();
  }
  if (kind === 'payment-options-planner' && typeof PRICE_BOOK !== 'undefined') {
    var gridP = $('#pl-grid'), cash = $('#pl-cash');
    var drawP = function () {
      var c = Number(cash.value); $('#pl-out').textContent = R(c) + (c >= 30000 ? '+' : '');
      gridP.innerHTML = PRICE_BOOK.order.map(function (k) {
        var t = PRICE_BOOK.tiers[k], dep = t.price * 0.5, fromP = t.from ? 'from ' : '';
        var okOnce = dep <= c, okSub = t.onboarding !== null && t.onboarding <= c;
        return '<article class="pl-card' + (okOnce || okSub ? ' fits' : '') + '"><h3>' + t.name.replace('M-Tech ', '') + '</h3><p class="pl-blurb">' + t.blurb + '</p>' +
          '<div class="pl-opt' + (okOnce ? ' ok' : '') + '"><span>Once-off</span><div><small>To start (50% deposit)</small><b>' + fromP + R(dep) + '</b></div><div><small>Project price</small><b>' + fromP + R(t.price) + '</b></div><div><small>Optional care plan</small><b>' + fromP + R(t.careMonthly) + '/mo</b></div></div>' +
          '<div class="pl-opt' + (okSub ? ' ok' : '') + '"><span>Monthly · ' + t.plan.replace('M-Tech ', '') + '</span><div><small>To start (onboarding)</small><b>' + (t.onboarding === null ? 'After discovery' : R(t.onboarding)) + '</b></div><div><small>Then each month</small><b>' + fromP + R(t.monthly) + '/mo</b></div><div><small>Includes</small><b>Hosting and support</b></div></div>' +
          '<a class="btn btn--sm ' + (okOnce || okSub ? 'btn--primary' : 'btn--outline') + '" href="' + BASE + '/contact" data-assist>Get a quote</a></article>';
      }).join('');
    };
    cash.addEventListener('input', drawP); drawP();
  }
  if (kind === 'website-health-check') {
    var form = $('#hc-form'), arc = $('#hc-arc'), C = 2 * Math.PI * 52;
    arc.style.strokeDasharray = '0 ' + C;
    var score = function () {
      var qs = $$('.hc-q', form), answered = 0, pts = 0, fixes = [];
      qs.forEach(function (f) { var v = $('input:checked', f); if (!v) return; answered++; pts += Number(v.value); if (v.value !== '1') fixes.push(f); });
      var pct = answered ? Math.round(pts / qs.length * 100) : 0;
      $('#hc-score').textContent = answered ? pct : 0;
      arc.style.strokeDasharray = (C * pct / 100) + ' ' + C;
      arc.setAttribute('class', 'hc-fg ' + (pct >= 75 ? 'good' : pct >= 50 ? 'mid' : 'low'));
      $('#hc-verdict').textContent = answered < qs.length ? answered + ' of ' + qs.length + ' answered' + (answered ? ': keep going.' : '.') :
        pct >= 85 ? 'Excellent. Your website is working hard for you.' : pct >= 65 ? 'Good foundations, with a few quick wins available.' : pct >= 40 ? 'Your website is leaving enquiries on the table.' : 'Your website needs attention. The fixes below are a great start.';
      $('#hc-fixes').innerHTML = fixes.length ? '<p>Top fixes</p><ol>' + fixes.slice(0, 5).map(function (f) { return '<li><a href="' + BASE + f.getAttribute('data-link') + '">' + f.getAttribute('data-fix') + '</a></li>'; }).join('') + '</ol>' : '';
    };
    form.addEventListener('change', score);
  }
})();
