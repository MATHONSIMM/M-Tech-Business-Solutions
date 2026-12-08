/* Live demo picker: opens the Operations Centre in showcase mode (in-browser sample data, never the live backend). */
(function () {
  'use strict';
  var base = document.documentElement.getAttribute('data-base') || '';
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-showcase]'); if (!b) return;
    var key = b.getAttribute('data-showcase');
    try {
      sessionStorage.setItem('mtech-showcase', key);
      sessionStorage.removeItem('mtech-ops-showcase-session');
      sessionStorage.removeItem('mtech-tour-' + key);
      localStorage.removeItem('mtech-ops-demo-v1-' + key); // start fresh every time
    } catch (x) { alert('Please allow this site to use browser storage to open the demo.'); return; }
    location.href = base + '/portal/#/dashboard';
  });
})();
