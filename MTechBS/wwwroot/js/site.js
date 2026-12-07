/* M-Tech Business Solutions: public site interactions. No framework, no external scripts.
   Everything on the page is visible without this file; it only adds behaviour. */
(function () {
  'use strict';

  // Mobile menu
  var toggle = document.getElementById('nav-toggle');
  var nav = document.getElementById('main-nav');
  if (toggle && nav) {
    var setOpen = function (open) {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      nav.classList.toggle('is-open', open);
    };
    toggle.addEventListener('click', function (e) { e.stopPropagation(); setOpen(toggle.getAttribute('aria-expanded') !== 'true'); });
    document.addEventListener('click', function (e) { if (!nav.contains(e.target) && !toggle.contains(e.target)) setOpen(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('is-open')) { setOpen(false); toggle.focus(); } });
    nav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { setOpen(false); }); });
  }


  // Mega menus: hover/focus opens on desktop (CSS); the chevron button toggles on touch and mobile
  var megas = document.querySelectorAll('.has-mega');
  var closeAll = function (except) {
    megas.forEach(function (m) { if (m !== except) { m.classList.remove('is-open'); var b = m.querySelector('.mega-btn'); if (b) b.setAttribute('aria-expanded', 'false'); } });
  };
  megas.forEach(function (m) {
    var btn = m.querySelector('.mega-btn');
    var inner = m.querySelector('.mega-inner');
    if (btn) btn.addEventListener('click', function (e) {
      e.preventDefault(); e.stopPropagation();
      var open = !m.classList.contains('is-open');
      closeAll(m); m.classList.remove('is-closed');
      m.classList.toggle('is-open', open); btn.setAttribute('aria-expanded', String(open));
    });
    // Hover intent on desktop: open quickly, close only after the pointer has been away for a moment
    var desk = function () { return window.innerWidth > 1060 && window.matchMedia('(hover: hover)').matches; };
    var openT, closeT;
    m.addEventListener('mouseenter', function () {
      if (!desk()) return;
      clearTimeout(closeT); clearTimeout(openT);
      openT = setTimeout(function () { closeAll(m); m.classList.remove('is-closed'); m.classList.add('is-open'); if (btn) btn.setAttribute('aria-expanded', 'true'); }, 70);
    });
    m.addEventListener('mouseleave', function () {
      if (!desk()) return;
      clearTimeout(openT); clearTimeout(closeT);
      closeT = setTimeout(function () { m.classList.remove('is-open', 'is-closed'); if (btn) btn.setAttribute('aria-expanded', 'false'); }, 450);
    });
    if (inner) inner.addEventListener('mousemove', function (e) {
      var r = inner.getBoundingClientRect();
      inner.style.setProperty('--mx', (e.clientX - r.left) + 'px'); inner.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });
  document.addEventListener('click', function (e) { if (!e.target.closest('.has-mega')) closeAll(); });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var openM = document.querySelector('.has-mega.is-open, .has-mega:focus-within');
    if (openM) { closeAll(); openM.classList.add('is-closed'); var b = openM.querySelector('.mega-btn'); if (b) b.focus(); }
  });
  megas.forEach(function (m) { m.addEventListener('focusout', function () { setTimeout(function () { if (!m.contains(document.activeElement)) m.classList.remove('is-closed'); }, 0); }); });

  // Old links like /services#automation now have their own page
  (function () {
    var h = location.hash.slice(1);
    if (!h || !/^[a-z-]+$/.test(h)) return;
    var path = location.pathname.replace(/\/+$/, '');
    var m = path.match(/\/(services|solutions)$/);
    if (m && document.querySelector('a[href$="/' + m[1] + '/' + h + '"], a[href$="/' + m[1] + '/' + h + '/"]')) {
      var a = document.querySelector('a[href$="/' + m[1] + '/' + h + '"], a[href$="/' + m[1] + '/' + h + '/"]');
      location.replace(a.getAttribute('href'));
    }
  })();


  // Pricing model tabs (once-off / monthly / care); #monthly etc. opens a tab directly
  var tabs = document.querySelectorAll('.model-tab');
  if (tabs.length) {
    var show = function (id, focus) {
      tabs.forEach(function (t) {
        var on = t.getAttribute('data-tab') === id;
        t.classList.toggle('is-on', on); t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1;
        var panel = document.getElementById(t.getAttribute('data-tab'));
        if (panel) { panel.hidden = !on; panel.classList.toggle('is-on', on); }
        if (on && focus) t.focus();
      });
    };
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { show(t.getAttribute('data-tab')); history.replaceState(null, '', '#' + t.getAttribute('data-tab')); });
      t.addEventListener('keydown', function (e) {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        var n = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length]; show(n.getAttribute('data-tab'), true);
      });
    });
    var h = location.hash.slice(1);
    if (document.getElementById(h) && document.querySelector('.model-tab[data-tab="' + h + '"]')) show(h);
  }

  // Header shadow once the page scrolls
  var header = document.getElementById('site-header');
  if (header) {
    var onScroll = function () { header.classList.toggle('is-scrolled', window.scrollY > 8); };
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  }

  // Portfolio filter
  var grid = document.getElementById('work-grid');
  if (grid) {
    var buttons = document.querySelectorAll('.filter-tabs button');
    buttons.forEach(function (b) {
      b.addEventListener('click', function () {
        var f = b.getAttribute('data-filter');
        buttons.forEach(function (x) { x.classList.toggle('is-on', x === b); x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        grid.querySelectorAll('.work-card').forEach(function (c) { c.hidden = !(f === 'all' || c.getAttribute('data-cat') === f); });
      });
    });
  }

  // Contact form with the Operations Centre backend connected: the enquiry goes straight into Leads
  var root = document.documentElement;
  var apiForm = document.querySelector('form[action$="/contact"][data-api]:not([data-api=""])');
  if (apiForm) apiForm.addEventListener('submit', function (e) {
    e.preventDefault(); e.stopImmediatePropagation();
    if (!apiForm.checkValidity()) { apiForm.reportValidity(); return; }
    var v = function (n) { var f = apiForm.querySelector('[name="' + n + '"]'); return f ? f.value.trim() : ''; };
    var consent = apiForm.querySelector('[name="PaiaConsent"]');
    if (consent && !consent.checked) { consent.focus(); alert('Please tick the consent box so we can reply to you.'); return; }
    var btn = apiForm.querySelector('button[type=submit]'); if (btn) btn.disabled = true;
    fetch(apiForm.getAttribute('data-api'), { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ action: 'submitEnquiry', name: v('Name'), email: v('Email'), phone: v('Phone'), company: v('Company'), service: v('Service'), message: v('Message'), website: v('Website') }) })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (!d.ok) throw new Error(d.error || 'failed');
        apiForm.innerHTML = '<div class="form-done"><h3>Thank you, ' + v('Name').split(' ')[0].replace(/[<>&"]/g, '') + '.</h3><p>Your enquiry reached our team. We reply within one business day.</p></div>';
      })
      .catch(function (err) { if (btn) btn.disabled = false; alert((err && err.message && err.message !== 'failed' && err.message !== 'Failed to fetch') ? err.message : 'We could not send your enquiry just now. Please email us instead.'); });
  }, true);

  // Contact form on the static GitHub Pages copy without a backend: the message opens in the visitor's email app
  if (root.getAttribute('data-static') === '1' && !apiForm) {
    var cf = document.querySelector('form[action$="/contact"]');
    if (cf) cf.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!cf.checkValidity()) { cf.reportValidity(); return; }
      var v = function (n) { var f = cf.querySelector('[name="' + n + '"]'); return f ? f.value.trim() : ''; };
      if (v('Website')) return;
      var consent = cf.querySelector('[name="PaiaConsent"]');
      if (consent && !consent.checked) { consent.focus(); alert('Please tick the consent box so we can reply to you.'); return; }
      var to = cf.getAttribute('data-email') || '';
      var body = 'Name: ' + v('Name') + '\nEmail: ' + v('Email') + '\nPhone: ' + v('Phone') + '\nCompany: ' + v('Company') + '\nService: ' + v('Service') + '\n\n' + v('Message');
      window.location.href = 'mailto:' + to + '?subject=' + encodeURIComponent('Website enquiry: ' + (v('Service') || 'general')) + '&body=' + encodeURIComponent(body);
      var note = document.getElementById('static-note'); if (note) note.hidden = false;
    }, true);
  }

  // Contact form: stop double submits
  document.querySelectorAll('form[action$="/contact"]').forEach(function (form) {
    form.addEventListener('submit', function () {
      var btn = form.querySelector('button[type="submit"]');
      if (btn && form.checkValidity() && root.getAttribute('data-static') !== '1') { btn.disabled = true; btn.firstChild.textContent = 'Sending… '; }
    });
  });
})();
