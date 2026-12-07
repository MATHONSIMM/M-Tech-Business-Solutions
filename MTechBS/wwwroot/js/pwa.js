/* Install M-Tech as an app: registers the service worker and drives the "Install app" buttons. */
(function () {
  'use strict';
  var base = document.documentElement.getAttribute('data-base') || '';
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    window.addEventListener('load', function () { navigator.serviceWorker.register(base + '/sw.js', { scope: base + '/' }).catch(function () {}); });
  }
  var buttons = document.querySelectorAll('[data-install]');
  if (!buttons.length) return;
  var standalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  var isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var deferred = null;
  var show = function (on) { buttons.forEach(function (b) { b.hidden = !on; }); };
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferred = e; if (!standalone) show(true); });
  window.addEventListener('appinstalled', function () { deferred = null; show(false); });
  if (isIOS && !standalone) show(true);
  buttons.forEach(function (b) {
    b.addEventListener('click', function () {
      if (deferred) { deferred.prompt(); deferred.userChoice.then(function () { deferred = null; show(false); }); return; }
      var d = document.getElementById('install-help');
      if (d && d.showModal) d.showModal();
    });
  });
})();
