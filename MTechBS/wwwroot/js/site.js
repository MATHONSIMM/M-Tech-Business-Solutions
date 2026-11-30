/* M-Tech Business Solutions – site.js
   Public-site interactions: nav toggle, header behaviour, misc UX.
   No framework dependencies. */

(function () {
  'use strict';

  /* ── Mobile nav toggle ─────────────────────────────────────────── */
  const toggle = document.getElementById('nav-toggle');
  const nav    = document.getElementById('site-nav');

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      const isOpen = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!isOpen));
      nav.classList.toggle('is-open', !isOpen);
    });

    // Close on outside click
    document.addEventListener('click', function (e) {
      if (!toggle.contains(e.target) && !nav.contains(e.target)) {
        toggle.setAttribute('aria-expanded', 'false');
        nav.classList.remove('is-open');
      }
    });

    // Close on Escape
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        toggle.setAttribute('aria-expanded', 'false');
        nav.classList.remove('is-open');
        toggle.focus();
      }
    });
  }

  /* ── Header: hide on scroll down, reveal on scroll up ─────────── */
  const header = document.querySelector('.site-header');
  if (header) {
    let lastY = 0;
    let ticking = false;

    window.addEventListener('scroll', function () {
      if (!ticking) {
        window.requestAnimationFrame(function () {
          const y = window.scrollY;
          if (y > 80) {
            header.classList.toggle('header--hidden', y > lastY);
          } else {
            header.classList.remove('header--hidden');
          }
          lastY = y;
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  /* ── Smooth scroll for anchor links ───────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ── Auto-dismiss alerts ──────────────────────────────────────── */
  document.querySelectorAll('.alert[data-dismiss]').forEach(function (el) {
    const ms = parseInt(el.getAttribute('data-dismiss'), 10) || 5000;
    setTimeout(function () {
      el.style.transition = 'opacity .4s';
      el.style.opacity = '0';
      setTimeout(function () { el.remove(); }, 400);
    }, ms);
  });

  /* ── Contact form: prevent double-submit ─────────────────────── */
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function () {
      const btn = contactForm.querySelector('button[type="submit"]');
      if (btn) {
        btn.disabled = true;
        btn.textContent = 'Sending…';
      }
    });
  }

  /* ── Scroll-reveal (Intersection Observer) ───────────────────── */
  (function () {
    if (!('IntersectionObserver' in window)) {
      // Fallback: show everything immediately
      document.querySelectorAll('.reveal, .reveal-group, .cards-stagger').forEach(function (el) {
        el.classList.add('is-visible');
      });
      return;
    }

    var opts = { threshold: 0.12, rootMargin: '0px 0px -48px 0px' };
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, opts);

    document.querySelectorAll('.reveal, .reveal-group, .cards-stagger').forEach(function (el) {
      observer.observe(el);
    });
  }());

  /* ── Hero background image: add class when loaded ────────────── */
  (function () {
    var heroBg = document.querySelector('.hero-bg');
    if (!heroBg) return;
    var hero = document.getElementById('hero');
    if (!hero) return;

    var imgUrl = window.getComputedStyle(heroBg).backgroundImage.replace(/url\(["']?|["']?\)/g, '');
    if (!imgUrl || imgUrl === 'none') { hero.classList.add('is-loaded'); return; }

    var img = new Image();
    img.onload = function () { hero.classList.add('is-loaded'); };
    img.onerror = function () { hero.classList.add('is-loaded'); };
    img.src = imgUrl;
  }());

  /* ── Page enter fade ─────────────────────────────────────────── */
  (function () {
    var main = document.getElementById('main-content');
    if (main) main.classList.add('page-enter');
  }());

})();
