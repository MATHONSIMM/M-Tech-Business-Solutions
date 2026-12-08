/* Gentle entrance animations: sections and cards fade up as they scroll into view.
   Off for people who prefer reduced motion, and content is always visible without JavaScript. */
(function () {
  'use strict';
  if (!('IntersectionObserver' in window) || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
  var sel = '.section-head, .section-head-row, .svc-card, .strip-card, .industry-tile, .work-card, .post-card, .care-card, .price-card, .plan-card, .value-card, .demo-card, .guide-card, .tool-card, .split > div, .timeline li, .cta-band, .reveal, .faq-item, .team-card, .process-step';
  var els = Array.prototype.slice.call(document.querySelectorAll(sel)).filter(function (el) { return !el.closest('.hero, .assist, header, footer, .accept-wrap'); });
  if (!els.length) return;
  document.documentElement.classList.add('anim');
  // stagger siblings in the same grid
  els.forEach(function (el) {
    var sibs = Array.prototype.filter.call(el.parentNode.children, function (c) { return els.indexOf(c) !== -1; });
    var i = sibs.indexOf(el); if (i > 0) el.style.setProperty('--rv-d', Math.min(i, 6) * 70 + 'ms');
    var r = el.getBoundingClientRect(); if (r.top < window.innerHeight * 0.92) el.classList.add('is-in'); // already on screen: show at once
  });
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  els.forEach(function (el) { if (!el.classList.contains('is-in')) io.observe(el); });
})();
