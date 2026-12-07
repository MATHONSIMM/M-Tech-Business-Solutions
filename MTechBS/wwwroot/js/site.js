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

  // Contact form on the static GitHub Pages copy: there is no server, so the message opens in the visitor's email app
  var root = document.documentElement;
  if (root.getAttribute('data-static') === '1') {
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
