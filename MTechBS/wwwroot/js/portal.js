/* M-Tech Business Solutions – portal.js
   Browser-side portal data layer.
   All data comes from the Google Apps Script backend via MtechApi.call().
   No data is ever fetched through public (unauthenticated) routes.

   Phase 1 shell: wires up the UI; real API calls go in when the backend
   is deployed. Demo data shown when window.MTECH_DEMO === true. */

(function () {
  'use strict';

  /* ── Config (injected by _PortalLayout or ClientPortal) ───────── */
  const CFG = document.body.dataset || {};
  const API_URL   = CFG.apiUrl || window.MTECH_API_URL || '';
  const DEMO_MODE = !API_URL;

  /* ── Minimal API wrapper (mirrors KCM kcm-api.js pattern) ────── */
  const MtechApi = {
    _token: null,

    setToken: function (t) { this._token = t; },

    call: function (action, payload) {
      if (!API_URL) {
        return Promise.reject(new Error('Backend URL not configured. Set MTECH_API_URL.'));
      }
      const body = JSON.stringify({ action: action, token: this._token, data: payload || {} });
      return fetch(API_URL, {
        method: 'POST',
        // text/plain avoids a CORS preflight (Apps Script requirement)
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: body
      })
        .then(function (r) { return r.json(); })
        .then(function (json) {
          if (json && json.ok === false) throw new Error(json.error || 'API error');
          return json;
        });
    }
  };

  /* ── Token from session storage (set on login response) ────────── */
  const storedToken = sessionStorage.getItem('mtech_token');
  if (storedToken) MtechApi.setToken(storedToken);

  /* ── Utility helpers ─────────────────────────────────────────── */
  function fmt(rand) {
    if (rand == null || rand === '') return '—';
    const n = parseFloat(rand);
    if (isNaN(n)) return rand;
    // South African rand format: R12 345 or R12 345.50
    const parts = n.toFixed(n % 1 === 0 ? 0 : 2).split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    return 'R' + parts.join('.');
  }

  function fmtDate(d) {
    if (!d) return '—';
    const dt = new Date(d);
    if (isNaN(dt)) return d;
    return dt.toLocaleDateString('en-ZA', { day: 'numeric', month: 'short', year: 'numeric' });
  }

  function statusBadgeClass(status) {
    const map = {
      'New': 'badge--info',
      'Contacted': 'badge--pending',
      'Quoted': 'badge--pending',
      'Won': 'badge--active',
      'Lost': 'badge--inactive',
      'Active': 'badge--active',
      'Inactive': 'badge--inactive',
      'Draft': 'badge--pending',
      'Sent': 'badge--pending',
      'Accepted': 'badge--active',
      'Declined': 'badge--inactive',
      'Expired': 'badge--inactive',
      'Paid': 'badge--active',
      'Partial': 'badge--pending',
      'Overdue': 'badge--error',
      'Cancelled': 'badge--inactive',
      'Planning': 'badge--pending',
      'On Hold': 'badge--inactive',
      'Complete': 'badge--active',
      'To Do': 'badge--pending',
      'In Progress': 'badge--info',
      'Blocked': 'badge--error',
      'Done': 'badge--active',
      'Proposal sent': 'badge--violet',
      'Discovery call': 'badge--info',
      'High': 'badge--error',
      'Medium': 'badge--pending',
      'Low': 'badge--inactive',
    };
    return map[status] || 'badge--pending';
  }

  function badge(status) {
    return '<span class="badge ' + statusBadgeClass(status) + '">' + (status || '—') + '</span>';
  }

  function el(id) { return document.getElementById(id); }

  function setTd(id, val) {
    const e = el(id);
    if (e) e.textContent = val || '—';
  }

  function emptyRow(cols, msg) {
    return '<tr><td colspan="' + cols + '" class="table-empty">' + msg + '</td></tr>';
  }

  var ICON = {
    users: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7"/></svg>',
    file: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></svg>',
    receipt: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/></svg>',
    checksquare: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="m8 12 3 3 5-6"/></svg>',
    layers: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/></svg>'
  };

  /* ── Demo data (shown when the backend is not connected). Every record is marked "(demo)". ── */
  const DEMO = {
    kpis: { leads: 124, leadsSub: '+18 this month', projects: 12, tasks: 36, revenue: 486000, unpaid: 4 },
    months: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    series: { leads: [12, 15, 14, 19, 22, 26], projects: [3, 4, 4, 6, 7, 9] },
    spark: { leads: [8, 10, 9, 12, 14, 13, 16], projects: [4, 5, 5, 6, 7, 8, 9], tasks: [9, 7, 8, 6, 7, 5, 6], revenue: [40, 52, 48, 61, 70, 76, 88] },
    pipeline: [['New', 31], ['Contacted', 24], ['Discovery call', 14], ['Proposal sent', 11], ['Won', 9], ['Lost', 6]],
    invoices: [['Paid', 18, '#16a34a'], ['Sent', 6, '#2563eb'], ['Partial', 3, '#f59e0b'], ['Overdue', 2, '#dc2626']],
    activity: [
      ['users', 'info', 'New enquiry from Lindiwe Khumalo (demo)', '12 min ago'],
      ['file', 'violet', 'Quotation Q-2026-031 sent to Ridge Logistics (demo)', '1 hour ago'],
      ['receipt', 'ok', 'Invoice INV-2026-014 paid by Thuso Dental (demo)', '3 hours ago'],
      ['checksquare', 'warn', 'Task "Homepage wireframes" assigned to Sipho (demo)', 'Yesterday'],
      ['layers', 'info', 'Project "Retail stock dashboard (demo)" moved to Testing', 'Yesterday']
    ],
    milestones: [['2026-12-10', 'Design sign-off', 'Ridge Logistics portal (demo)'], ['2026-12-15', 'Go-live', 'Thuso Dental website (demo)'], ['2026-12-19', 'Data import', 'Nkosi Retail dashboard (demo)']],
    leads: [
      { id: 'L-1024', name: 'Lindiwe Khumalo', company: 'Khumalo Interiors (demo)', service: 'Website Development', date: '2026-12-05', status: 'New', email: 'lindiwe@example.com', phone: '082 000 0001', message: 'We need a website with a project gallery and a quote form. (demo)' },
      { id: 'L-1023', name: 'Pieter van Wyk', company: 'Ridge Logistics (demo)', service: 'Software & Business Systems', date: '2026-12-03', status: 'Proposal sent', email: 'pieter@example.com', phone: '082 000 0002', message: 'Looking for a dispatch and invoicing system. (demo)' },
      { id: 'L-1022', name: 'Ayanda Mthembu', company: 'Thuso Dental (demo)', service: 'Professional Website', date: '2026-12-01', status: 'Won', email: 'ayanda@example.com', phone: '082 000 0003', message: 'Practice website with appointment requests. (demo)' },
      { id: 'L-1021', name: 'Ravi Pillay', company: 'Nkosi Retail (demo)', service: 'Data & Business Intelligence', date: '2026-11-28', status: 'Discovery call', email: 'ravi@example.com', phone: '082 000 0004', message: 'Stock and sales dashboard across three stores. (demo)' },
      { id: 'L-1020', name: 'Grace Molefe', company: 'Molefe Events (demo)', service: 'Automation & AI', date: '2026-11-25', status: 'Contacted', email: 'grace@example.com', phone: '082 000 0005', message: 'Automate booking confirmations and invoices. (demo)' },
      { id: 'L-1019', name: 'Johan Botha', company: 'Botha Engineering (demo)', service: 'Business Strategy & Blueprints', date: '2026-11-20', status: 'New', email: 'johan@example.com', phone: '082 000 0006', message: 'Technology roadmap for next year. (demo)' },
      { id: 'L-1018', name: 'Naledi Sithole', company: 'Sithole Florists (demo)', service: 'E-commerce Website', date: '2026-11-17', status: 'Proposal sent', email: 'naledi@example.com', phone: '082 000 0007', message: 'Online shop with delivery areas. (demo)' },
      { id: 'L-1017', name: 'Michael Smith', company: 'Smith Auto Repairs (demo)', service: 'Starter Website', date: '2026-11-12', status: 'Lost', email: 'michael@example.com', phone: '082 000 0008', message: 'Simple website. Chose another supplier. (demo)' }
    ],
    clients: [
      { id: 'C-108', company: 'Thuso Dental (demo)', contact: 'Ayanda Mthembu', email: 'ayanda@example.com', phone: '082 000 0003', industry: 'Healthcare', status: 'Active', since: '2026-12-01', address: 'Johannesburg', notes: 'Website project in progress. (demo)' },
      { id: 'C-107', company: 'Ridge Logistics (demo)', contact: 'Pieter van Wyk', email: 'pieter@example.com', phone: '082 000 0002', industry: 'Logistics', status: 'Active', since: '2026-10-14', address: 'Midrand', notes: 'Dispatch portal phase 1. (demo)' },
      { id: 'C-106', company: 'Nkosi Retail (demo)', contact: 'Ravi Pillay', email: 'ravi@example.com', phone: '082 000 0004', industry: 'Retail', status: 'Active', since: '2026-09-02', address: 'Soweto', notes: 'Dashboard retainer. (demo)' },
      { id: 'C-105', company: 'Molefe Events (demo)', contact: 'Grace Molefe', email: 'grace@example.com', phone: '082 000 0005', industry: 'Hospitality', status: 'Active', since: '2026-07-21', address: 'Pretoria', notes: '(demo)' },
      { id: 'C-104', company: 'Botha Engineering (demo)', contact: 'Johan Botha', email: 'johan@example.com', phone: '082 000 0006', industry: 'Construction', status: 'Inactive', since: '2026-03-11', address: 'Centurion', notes: '(demo)' }
    ],
    quotes: [
      { id: 'Q-031', ref: 'Q-2026-031', client: 'Ridge Logistics (demo)', description: 'Dispatch and invoicing portal', amount: 42000, vat: 6300, total: 48300, issued: '2026-12-03', expires: '2026-12-17', status: 'Sent', terms: 'Deposit before work starts, balance on milestones. (demo)' },
      { id: 'Q-030', ref: 'Q-2026-030', client: 'Thuso Dental (demo)', description: 'Professional website', amount: 15000, vat: 2250, total: 17250, issued: '2026-11-29', expires: '2026-12-13', status: 'Accepted', terms: '(demo)' },
      { id: 'Q-029', ref: 'Q-2026-029', client: 'Sithole Florists (demo)', description: 'E-commerce website', amount: 25000, vat: 3750, total: 28750, issued: '2026-11-18', expires: '2026-12-02', status: 'Expired', terms: '(demo)' },
      { id: 'Q-028', ref: 'Q-2026-028', client: 'Nkosi Retail (demo)', description: 'Stock dashboard', amount: 12000, vat: 1800, total: 13800, issued: '2026-11-10', expires: '2026-11-24', status: 'Accepted', terms: '(demo)' },
      { id: 'Q-027', ref: 'Q-2026-027', client: 'Molefe Events (demo)', description: 'Booking automation', amount: 8000, vat: 1200, total: 9200, issued: '2026-11-04', expires: '2026-11-18', status: 'Draft', terms: '(demo)' }
    ],
    invoices: [
      { id: 'I-014', number: 'INV-2026-014', client: 'Thuso Dental (demo)', description: 'Website deposit', amount: 7500, vat: 1125, total: 8625, paid: 8625, balance: 0, issued: '2026-12-02', due: '2026-12-09', status: 'Paid' },
      { id: 'I-013', number: 'INV-2026-013', client: 'Nkosi Retail (demo)', description: 'Dashboard, December retainer', amount: 4500, vat: 675, total: 5175, paid: 0, balance: 5175, issued: '2026-12-01', due: '2026-12-15', status: 'Sent' },
      { id: 'I-012', number: 'INV-2026-012', client: 'Ridge Logistics (demo)', description: 'Blueprint workshop', amount: 4500, vat: 675, total: 5175, paid: 2500, balance: 2675, issued: '2026-11-20', due: '2026-11-27', status: 'Partial' },
      { id: 'I-011', number: 'INV-2026-011', client: 'Molefe Events (demo)', description: 'Automation phase 1', amount: 8000, vat: 1200, total: 9200, paid: 0, balance: 9200, issued: '2026-11-01', due: '2026-11-15', status: 'Overdue' },
      { id: 'I-010', number: 'INV-2026-010', client: 'Nkosi Retail (demo)', description: 'Dashboard build', amount: 12000, vat: 1800, total: 13800, paid: 13800, balance: 0, issued: '2026-10-15', due: '2026-10-29', status: 'Paid' }
    ],
    projects: [
      { id: 'P-021', name: 'Thuso Dental website (demo)', client: 'Thuso Dental (demo)', start: '2026-12-02', deadline: '2026-12-15', progress: 70, status: 'In Progress', description: 'Practice website with appointment requests. (demo)' },
      { id: 'P-020', name: 'Ridge Logistics portal (demo)', client: 'Ridge Logistics (demo)', start: '2026-11-21', deadline: '2027-01-30', progress: 25, status: 'In Progress', description: 'Dispatch and invoicing portal. (demo)' },
      { id: 'P-019', name: 'Nkosi Retail dashboard (demo)', client: 'Nkosi Retail (demo)', start: '2026-10-16', deadline: '2026-12-19', progress: 85, status: 'In Progress', description: 'Stock and sales dashboard. (demo)' },
      { id: 'P-018', name: 'Molefe Events automation (demo)', client: 'Molefe Events (demo)', start: '2026-11-02', deadline: '2026-12-20', progress: 40, status: 'On Hold', description: 'Waiting for invoice payment. (demo)' },
      { id: 'P-017', name: 'Botha Engineering blueprint (demo)', client: 'Botha Engineering (demo)', start: '2026-03-12', deadline: '2026-04-02', progress: 100, status: 'Complete', description: '(demo)' }
    ],
    tasks: [
      { task: 'Homepage wireframes', project: 'Thuso Dental website (demo)', assignee: 'Sipho (demo)', due: '2026-12-08', priority: 'High', status: 'In Progress' },
      { task: 'Appointment form to WhatsApp', project: 'Thuso Dental website (demo)', assignee: 'Lerato (demo)', due: '2026-12-10', priority: 'Medium', status: 'To Do' },
      { task: 'Import stock history', project: 'Nkosi Retail dashboard (demo)', assignee: 'Ravi (demo)', due: '2026-12-09', priority: 'High', status: 'In Progress' },
      { task: 'Driver roles and permissions', project: 'Ridge Logistics portal (demo)', assignee: 'Sipho (demo)', due: '2026-12-12', priority: 'Medium', status: 'To Do' },
      { task: 'Follow up overdue invoice', project: 'Molefe Events automation (demo)', assignee: 'Admin', due: '2026-12-07', priority: 'High', status: 'Blocked' },
      { task: 'Write go-live checklist', project: 'Thuso Dental website (demo)', assignee: 'Lerato (demo)', due: '2026-12-14', priority: 'Low', status: 'To Do' },
      { task: 'Monthly KPI report', project: 'Nkosi Retail dashboard (demo)', assignee: 'Ravi (demo)', due: '2026-12-15', priority: 'Low', status: 'To Do' }
    ],
    team: [
      { name: 'Admin', email: 'admin@example.com', role: 'Administrator', speciality: 'Management', status: 'Active', load: 5 },
      { name: 'Sipho (demo)', email: 'sipho@example.com', role: 'Developer', speciality: 'Web and systems', status: 'Active', load: 8 },
      { name: 'Lerato (demo)', email: 'lerato@example.com', role: 'Consultant', speciality: 'Design and content', status: 'Active', load: 6 },
      { name: 'Ravi (demo)', email: 'ravi.analyst@example.com', role: 'Developer', speciality: 'Data and dashboards', status: 'Active', load: 7 }
    ],
    report: { revenue: 486000, invoicesIssued: 29, quotesSent: 41, conversionRate: 22 }
  };
  function demoFind(list, id) { return list.find(function (x) { return x.id === id; }) || list[0]; }
  function initials(n) { return (n || '?').replace(/\(demo\)/g, '').trim().split(/\s+/).map(function (w) { return w[0]; }).join('').slice(0, 2).toUpperCase(); }
  function esc(v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  /* ── Page bootstrap: detect which page we're on ──────────────── */
  // On GitHub Pages the site lives under /<repo>; data-base holds that prefix (empty when run locally)
  const BASE = document.documentElement.getAttribute('data-base') || '';
  // static pages are folders (…/dashboard/), so add the trailing slash there to skip a redirect
  const go = function (p) { window.location.href = BASE + (BASE ? p.replace(/^([^?#]*?)\/?([?#]|$)/, '$1/$2') : p); };
  const path = (window.location.pathname.slice(BASE.length) || '/').toLowerCase().replace(/\/index\.html$/, '').replace(/(.)\/$/, '$1');
  if (BASE) {
    // links built by this script start with "/"; add the prefix when they are clicked
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href^="/"]');
      if (a && a.getAttribute('href').indexOf(BASE + '/') !== 0 && a.getAttribute('href').indexOf('//') !== 0) { e.preventDefault(); go(a.getAttribute('href')); }
    }, true);
  }

  // ── Dashboard ───────────────────────────────────────────────────
  if (path === '/portal/dashboard' || path === '/portal') {
    if (DEMO_MODE || !API_URL) {
      renderDashboardDemo();
    } else {
      loadDashboard();
    }
  }

  // ── Leads list ──────────────────────────────────────────────────
  if (path === '/portal/leads') {
    loadLeads();
    document.getElementById('leads-search')
      .addEventListener('input', debounce(filterLeads, 250));
  }

  // ── Lead detail ─────────────────────────────────────────────────
  if (path.startsWith('/portal/leads/')) {
    loadLeadDetail(path.split('/').pop());
  }

  // ── Clients ─────────────────────────────────────────────────────
  if (path === '/portal/clients') loadClients();
  if (path.startsWith('/portal/clients/')) loadClientDetail(path.split('/').pop());

  // ── Finance ─────────────────────────────────────────────────────
  if (path === '/portal/quotations') loadQuotations();
  if (path.startsWith('/portal/quotations/')) loadQuotationDetail(path.split('/').pop());
  if (path === '/portal/invoices') loadInvoices();
  if (path.startsWith('/portal/invoices/')) loadInvoiceDetail(path.split('/').pop());

  // ── Delivery ────────────────────────────────────────────────────
  if (path === '/portal/projects') loadProjects();
  if (path.startsWith('/portal/projects/')) loadProjectDetail(path.split('/').pop());
  if (path === '/portal/tasks') loadTasks();

  // ── Ops ─────────────────────────────────────────────────────────
  if (path === '/portal/team') loadTeam();
  if (path === '/portal/reports') initReports();
  if (path === '/portal/settings') loadSettings();

  // ── Login ───────────────────────────────────────────────────────
  if (path === '/portal/login' || path === '/client/login') {
    initLogin();
  }

  // ── Client portal ───────────────────────────────────────────────
  if (path === '/client') initClientPortal();

  /* ════════════════════════════════════════════════════════════════
     DASHBOARD
  ════════════════════════════════════════════════════════════════ */
  function spark(id, data) {
    var svg = el(id); if (!svg) return;
    var max = Math.max.apply(null, data), min = Math.min.apply(null, data), w = 90, h = 34;
    var pts = data.map(function (v, i) { return [i * (w / (data.length - 1)), h - 4 - ((v - min) / ((max - min) || 1)) * (h - 8)]; });
    svg.innerHTML = '<polyline fill="none" stroke="rgba(255,255,255,.9)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="' + pts.map(function (p) { return p.join(','); }).join(' ') + '"/>';
  }

  function lineChart(box, labels, series) {
    var wrap = el(box); if (!wrap) return;
    var svg = wrap.querySelector('svg'), tip = wrap.querySelector('.chart-tip');
    var W = wrap.clientWidth || 600, H = wrap.clientHeight || 260, pad = { l: 34, r: 12, t: 12, b: 28 };
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    var all = []; series.forEach(function (s) { all = all.concat(s.data); });
    var step = Math.max(1, Math.ceil(Math.max.apply(null, all) / 4)), max = step * 4;
    var x = function (i) { return pad.l + i * ((W - pad.l - pad.r) / (labels.length - 1)); };
    var y = function (v) { return pad.t + (1 - v / max) * (H - pad.t - pad.b); };
    var out = '<defs>';
    series.forEach(function (s, k) { out += '<linearGradient id="lg' + k + '" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="' + s.color + '" stop-opacity=".22"/><stop offset="1" stop-color="' + s.color + '" stop-opacity="0"/></linearGradient>'; });
    out += '</defs>';
    for (var g = 0; g <= 4; g++) {
      var gv = max * g / 4, gy = y(gv);
      out += '<line x1="' + pad.l + '" x2="' + (W - pad.r) + '" y1="' + gy + '" y2="' + gy + '" stroke="currentColor" stroke-opacity=".08"/>';
      out += '<text x="' + (pad.l - 8) + '" y="' + (gy + 4) + '" text-anchor="end" font-size="11" fill="currentColor" fill-opacity=".5">' + Math.round(gv) + '</text>';
    }
    labels.forEach(function (l, i) { out += '<text x="' + x(i) + '" y="' + (H - 8) + '" text-anchor="middle" font-size="11" fill="currentColor" fill-opacity=".55">' + l + '</text>'; });
    series.forEach(function (s, k) {
      var d = s.data.map(function (v, i) { return (i ? 'L' : 'M') + x(i) + ' ' + y(v); }).join(' ');
      out += '<path d="' + d + ' L' + x(s.data.length - 1) + ' ' + y(0) + ' L' + x(0) + ' ' + y(0) + 'Z" fill="url(#lg' + k + ')"/>';
      out += '<path d="' + d + '" fill="none" stroke="' + s.color + '" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>';
      s.data.forEach(function (v, i) { out += '<circle cx="' + x(i) + '" cy="' + y(v) + '" r="3.5" fill="#fff" stroke="' + s.color + '" stroke-width="2"/>'; });
    });
    labels.forEach(function (l, i) { out += '<rect class="hit" data-i="' + i + '" x="' + (x(i) - 20) + '" y="0" width="40" height="' + H + '" fill="transparent"/>'; });
    svg.innerHTML = out; svg.style.color = getComputedStyle(document.body).color;
    svg.querySelectorAll('.hit').forEach(function (r) {
      r.addEventListener('mouseenter', function () {
        var i = +r.getAttribute('data-i');
        tip.innerHTML = '<b>' + labels[i] + '</b>' + series.map(function (s) { return s.name + ': ' + s.data[i]; }).join(' · ');
        tip.style.left = (x(i) / W * 100) + '%'; tip.style.top = (y(series[0].data[i]) / H * 100) + '%'; tip.style.opacity = 1;
      });
      r.addEventListener('mouseleave', function () { tip.style.opacity = 0; });
    });
  }

  function donut(id, legendId, parts) {
    var svg = el(id), lg = el(legendId); if (!svg) return;
    var total = parts.reduce(function (a, p) { return a + p[1]; }, 0), off = 25, out = '<circle cx="21" cy="21" r="15.9" fill="none" stroke="currentColor" stroke-opacity=".08" stroke-width="6"/>';
    parts.forEach(function (p) { var pct = p[1] / total * 100; out += '<circle cx="21" cy="21" r="15.9" fill="none" stroke="' + p[2] + '" stroke-width="6" stroke-dasharray="' + pct + ' ' + (100 - pct) + '" stroke-dashoffset="' + off + '"/>'; off -= pct; });
    out += '<text x="21" y="22" text-anchor="middle" font-size="7" font-weight="800" fill="currentColor">' + total + '</text><text x="21" y="27.5" text-anchor="middle" font-size="3" fill="currentColor" fill-opacity=".6">invoices</text>';
    svg.innerHTML = out; svg.style.color = getComputedStyle(document.body).color;
    if (lg) lg.innerHTML = parts.map(function (p) { return '<li><i style="background:' + p[2] + '"></i>' + p[0] + '<b>' + p[1] + '</b></li>'; }).join('');
  }

  function renderDashboardDemo() {
    const d = DEMO;
    const h = new Date().getHours();
    setTd('dash-greeting', (h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening') + ', Admin');
    setTd('kpi-leads', String(d.kpis.leads)); setTd('kpi-leads-sub', d.kpis.leadsSub);
    setTd('kpi-projects', String(d.kpis.projects));
    setTd('kpi-tasks', String(d.kpis.tasks));
    setTd('kpi-revenue', 'R' + Math.round(d.kpis.revenue / 1000) + 'k');
    setTd('kpi-invoices', 'unpaid invoices: ' + d.kpis.unpaid);
    spark('spark-leads', d.spark.leads); spark('spark-projects', d.spark.projects); spark('spark-tasks', d.spark.tasks); spark('spark-revenue', d.spark.revenue);
    var draw = function () { lineChart('overview-chart', d.months, [{ name: 'Leads', data: d.series.leads, color: '#2563eb' }, { name: 'Projects', data: d.series.projects, color: '#06b6d4' }]); };
    draw(); window.addEventListener('resize', debounce(draw, 150));
    const aw = el('activity-wrap');
    if (aw) aw.innerHTML = d.activity.map(function (a) { return '<li><span class="act-ic ' + a[1] + '">' + ICON[a[0]] + '</span><span><b>' + esc(a[2]) + '</b><small>' + a[3] + '</small></span></li>'; }).join('');
    const pw = el('pipeline-wrap'), pmax = Math.max.apply(null, d.pipeline.map(function (p) { return p[1]; }));
    if (pw) pw.innerHTML = d.pipeline.map(function (p) { return '<li><div class="pipe-row"><span>' + p[0] + '</span><b>' + p[1] + '</b></div><div class="bar"><i style="width:' + (p[1] / pmax * 100) + '%"></i></div></li>'; }).join('');
    donut('invoice-donut', 'invoice-legend', d.invoices);
    const mw = el('milestones-wrap');
    if (mw) mw.innerHTML = d.milestones.map(function (m) { var dt = new Date(m[0]); return '<li><span class="ms-date"><b>' + dt.getDate() + '</b><small>' + dt.toLocaleDateString('en-ZA', { month: 'short' }) + '</small></span><div><b>' + esc(m[1]) + '</b><small>' + esc(m[2]) + '</small></div></li>'; }).join('');
    const lt = el('recent-leads');
    if (lt) lt.querySelector('tbody').innerHTML = d.leads.slice(0, 5).map(function (l) {
      return '<tr><td><div class="cell-person"><span class="avatar">' + initials(l.name) + '</span><span><a href="/portal/leads/' + l.id + '">' + esc(l.name) + '</a><small>' + esc(l.company) + '</small></span></div></td><td>' + esc(l.service) + '</td><td>' + fmtDate(l.date) + '</td><td>' + badge(l.status) + '</td></tr>';
    }).join('');
    const tt = el('open-tasks');
    if (tt) tt.querySelector('tbody').innerHTML = d.tasks.slice(0, 5).map(function (t) {
      return '<tr><td><b style="color:var(--text);font-weight:600">' + esc(t.task) + '</b><br><small class="text-muted">' + esc(t.project) + '</small></td><td>' + fmtDate(t.due) + '</td><td>' + badge(t.priority) + '</td></tr>';
    }).join('');
  }


  function loadDashboard() {
    MtechApi.call('dashboard_summary').then(function (data) {
      setTd('kpi-leads',    String(data.openLeads || 0));
      setTd('kpi-projects', String(data.activeProjects || 0));
      setTd('kpi-invoices', String(data.unpaidInvoices || 0));
      setTd('kpi-revenue',  fmt(data.revenueMtd));
      // TODO: render tables from data.recentLeads / data.openTasks
    }).catch(apiError);
  }

  /* ════════════════════════════════════════════════════════════════
     LEADS
  ════════════════════════════════════════════════════════════════ */
  var _leads = [];

  function loadLeads() {
    if (!API_URL) {
      _leads = DEMO.leads;
      renderLeads(_leads);
      return;
    }
    MtechApi.call('leads_list').then(function (data) {
      _leads = data.leads || [];
      renderLeads(_leads);
    }).catch(apiError);
  }

  function renderLeads(list) {
    const tbody = document.querySelector('#leads-table tbody');
    if (!tbody) return;
    if (!list.length) { tbody.innerHTML = emptyRow(7, 'No leads found.'); return; }
    tbody.innerHTML = list.map(function (l) {
      return '<tr>'
        + '<td class="ref">' + esc(l.id || '—') + '</td>'
        + '<td><div class="cell-person"><span class="avatar">' + initials(l.name) + '</span><a href="/portal/leads/' + esc(l.id || '') + '">' + esc(l.name || '—') + '</a></div></td>'
        + '<td>' + (l.company || '—') + '</td>'
        + '<td>' + (l.service || '—') + '</td>'
        + '<td>' + fmtDate(l.date) + '</td>'
        + '<td>' + badge(l.status) + '</td>'
        + '<td><a href="/portal/leads/' + (l.id || '') + '" class="btn btn--ghost btn--sm">View</a></td>'
        + '</tr>';
    }).join('');
    const c = el('leads-count');
    if (c) c.textContent = list.length + ' lead' + (list.length !== 1 ? 's' : '');
  }

  function filterLeads() {
    const q = (el('leads-search') || {}).value.toLowerCase();
    const s = (el('leads-status-filter') || {}).value;
    const filtered = _leads.filter(function (l) {
      return (!q || (l.name + l.company + l.service).toLowerCase().includes(q))
        && (!s || l.status === s);
    });
    renderLeads(filtered);
  }

  function loadLeadDetail(id) {
    var showFn = function (l) {
      const ld = el('lead-detail');
      const ll = el('lead-loading');
      if (ll) ll.style.display = 'none';
      if (ld) ld.style.display = '';
      setTd('lead-name', l.name);
      const em = el('lead-email');
      if (em) { em.textContent = l.email || '—'; em.href = 'mailto:' + l.email; }
      setTd('lead-phone', l.phone);
      setTd('lead-company', l.company);
      setTd('lead-service', l.service);
      setTd('lead-date', fmtDate(l.date));
      setTd('lead-message', l.message);
      setTd('lead-ref', l.id);
      const sb = el('lead-status-badge');
      if (sb) { sb.textContent = l.status || 'New'; sb.className = 'badge ' + statusBadgeClass(l.status); }
      const sel = el('lead-status-select');
      if (sel) sel.value = l.status || 'New';
      const act = el('lead-actions');
      if (act) act.style.display = '';
    };

    if (!API_URL) {
      showFn(demoFind(DEMO.leads, id));
      return;
    }
    MtechApi.call('lead_get', { id: id }).then(showFn).catch(apiError);
  }

  /* ════════════════════════════════════════════════════════════════
     CLIENTS
  ════════════════════════════════════════════════════════════════ */
  function loadClients() {
    if (!API_URL) {
      renderClients(DEMO.clients);
      return;
    }
    MtechApi.call('clients_list').then(function (data) {
      renderClients(data.clients || []);
    }).catch(apiError);
  }

  function renderClients(list) {
    const tbody = document.querySelector('#clients-table tbody');
    if (!tbody) return;
    if (!list.length) { tbody.innerHTML = emptyRow(7, 'No clients yet. Leads that convert will appear here.'); return; }
    tbody.innerHTML = list.map(function (c) {
      return '<tr>'
        + '<td><a href="/portal/clients/' + (c.id || '') + '">' + (c.company || c.name || '—') + '</a></td>'
        + '<td>' + (c.contact || '—') + '</td>'
        + '<td><a href="mailto:' + (c.email || '') + '">' + (c.email || '—') + '</a></td>'
        + '<td>' + (c.phone || '—') + '</td>'
        + '<td>' + (c.industry || '—') + '</td>'
        + '<td>' + badge(c.status) + '</td>'
        + '<td><a href="/portal/clients/' + (c.id || '') + '" class="btn btn--ghost btn--sm">View</a></td>'
        + '</tr>';
    }).join('');
  }

  function loadClientDetail(id) {
    (API_URL ? MtechApi.call('client_get', { id: id }) : Promise.resolve(demoFind(DEMO.clients, id))).then(function (c) {
      const ld = el('client-detail');
      const ll = el('client-loading');
      if (ll) ll.style.display = 'none';
      if (ld) ld.style.display = '';
      setTd('client-name', c.company || c.name);
      setTd('client-contact', c.contact);
      const em = el('client-email');
      if (em) { em.textContent = c.email || '—'; em.href = 'mailto:' + c.email; }
      setTd('client-phone', c.phone);
      setTd('client-industry', c.industry);
      setTd('client-since', fmtDate(c.since));
      const sb = el('client-status-badge');
      if (sb) { sb.textContent = c.status || '—'; sb.className = 'badge ' + statusBadgeClass(c.status); }
      setTd('client-address', c.address);
      setTd('client-notes', c.notes);
      el('client-actions').style.display = '';
    }).catch(apiError);
  }

  /* ════════════════════════════════════════════════════════════════
     QUOTATIONS
  ════════════════════════════════════════════════════════════════ */
  function loadQuotations() {
    if (!API_URL) { renderQuotations(DEMO.quotes); return; }
    MtechApi.call('quotes_list').then(function (d) { renderQuotations(d.quotes || []); }).catch(apiError);
  }

  function renderQuotations(list) {
    const tbody = document.querySelector('#quotes-table tbody');
    if (!tbody) return;
    if (!list.length) { tbody.innerHTML = emptyRow(8, 'No quotations yet.'); return; }
    tbody.innerHTML = list.map(function (q) {
      return '<tr>'
        + '<td style="font-family:monospace; font-size:12px">' + (q.ref || '—') + '</td>'
        + '<td>' + (q.client || '—') + '</td>'
        + '<td>' + (q.description || '—') + '</td>'
        + '<td style="text-align:right">' + fmt(q.total) + '</td>'
        + '<td>' + fmtDate(q.issued) + '</td>'
        + '<td>' + fmtDate(q.expires) + '</td>'
        + '<td>' + badge(q.status) + '</td>'
        + '<td><a href="/portal/quotations/' + (q.id || '') + '" class="btn btn--ghost btn--sm">View</a></td>'
        + '</tr>';
    }).join('');
  }

  function loadQuotationDetail(id) {
    (API_URL ? MtechApi.call('quote_get', { id: id }) : Promise.resolve(demoFind(DEMO.quotes, id))).then(function (q) {
      el('quote-loading').style.display = 'none';
      el('quote-detail').style.display = '';
      setTd('quote-ref', q.ref);
      setTd('quote-description', q.description);
      setTd('quote-client', q.client);
      setTd('quote-amount', fmt(q.amount));
      setTd('quote-vat', fmt(q.vat));
      setTd('quote-total', fmt(q.total));
      setTd('quote-issued', fmtDate(q.issued));
      setTd('quote-expires', fmtDate(q.expires));
      setTd('quote-terms', q.terms);
      const sb = el('quote-status-badge');
      if (sb) { sb.textContent = q.status; sb.className = 'badge ' + statusBadgeClass(q.status); }
      el('quote-actions').style.display = '';
    }).catch(apiError);
  }

  /* ════════════════════════════════════════════════════════════════
     INVOICES
  ════════════════════════════════════════════════════════════════ */
  function loadInvoices() {
    if (!API_URL) { renderInvoices(DEMO.invoices); return; }
    MtechApi.call('invoices_list').then(function (d) { renderInvoices(d.invoices || []); }).catch(apiError);
  }

  function renderInvoices(list) {
    const tbody = document.querySelector('#invoices-table tbody');
    if (!tbody) return;
    if (!list.length) { tbody.innerHTML = emptyRow(8, 'No invoices yet.'); return; }
    tbody.innerHTML = list.map(function (i) {
      return '<tr>'
        + '<td style="font-family:monospace; font-size:12px">' + (i.number || '—') + '</td>'
        + '<td>' + (i.client || '—') + '</td>'
        + '<td style="text-align:right">' + fmt(i.total) + '</td>'
        + '<td style="text-align:right">' + fmt(i.balance) + '</td>'
        + '<td>' + fmtDate(i.issued) + '</td>'
        + '<td>' + fmtDate(i.due) + '</td>'
        + '<td>' + badge(i.status) + '</td>'
        + '<td><a href="/portal/invoices/' + (i.id || '') + '" class="btn btn--ghost btn--sm">View</a></td>'
        + '</tr>';
    }).join('');
  }

  function loadInvoiceDetail(id) {
    (API_URL ? MtechApi.call('invoice_get', { id: id }) : Promise.resolve(demoFind(DEMO.invoices, id))).then(function (inv) {
      el('invoice-loading').style.display = 'none';
      el('invoice-detail').style.display = '';
      setTd('invoice-number', inv.number);
      setTd('invoice-description', inv.description);
      setTd('invoice-client', inv.client);
      setTd('invoice-amount', fmt(inv.amount));
      setTd('invoice-vat', fmt(inv.vat));
      setTd('invoice-total', fmt(inv.total));
      setTd('invoice-paid', fmt(inv.paid));
      setTd('invoice-balance', fmt(inv.balance));
      setTd('invoice-issued', fmtDate(inv.issued));
      setTd('invoice-due', fmtDate(inv.due));
      const sb = el('invoice-status-badge');
      if (sb) { sb.textContent = inv.status; sb.className = 'badge ' + statusBadgeClass(inv.status); }
      el('invoice-actions').style.display = '';
    }).catch(apiError);
  }

  /* ════════════════════════════════════════════════════════════════
     PROJECTS
  ════════════════════════════════════════════════════════════════ */
  function loadProjects() {
    if (!API_URL) { renderProjects(DEMO.projects); return; }
    MtechApi.call('projects_list').then(function (d) { renderProjects(d.projects || []); }).catch(apiError);
  }

  function renderProjects(list) {
    const tbody = document.querySelector('#projects-table tbody');
    if (!tbody) return;
    if (!list.length) { tbody.innerHTML = emptyRow(7, 'No projects yet. Convert a quotation to start a project.'); return; }
    tbody.innerHTML = list.map(function (p) {
      const pct = Math.min(100, Math.max(0, parseInt(p.progress, 10) || 0));
      const bar = '<div style="display:flex;align-items:center;gap:.5rem">'
        + '<div style="flex:1;height:5px;background:var(--c-border);border-radius:2px;overflow:hidden">'
        + '<div style="height:100%;background:var(--c-blue);width:' + pct + '%"></div></div>'
        + '<span style="font-size:12px;white-space:nowrap">' + pct + '%</span></div>';
      return '<tr>'
        + '<td><a href="/portal/projects/' + (p.id || '') + '">' + (p.name || '—') + '</a></td>'
        + '<td>' + (p.client || '—') + '</td>'
        + '<td>' + fmtDate(p.start) + '</td>'
        + '<td>' + fmtDate(p.deadline) + '</td>'
        + '<td>' + bar + '</td>'
        + '<td>' + badge(p.status) + '</td>'
        + '<td><a href="/portal/projects/' + (p.id || '') + '" class="btn btn--ghost btn--sm">View</a></td>'
        + '</tr>';
    }).join('');
  }

  function loadProjectDetail(id) {
    (API_URL ? MtechApi.call('project_get', { id: id }) : Promise.resolve(demoFind(DEMO.projects, id))).then(function (p) {
      el('project-loading').style.display = 'none';
      el('project-detail').style.display = '';
      setTd('project-name', p.name);
      setTd('project-client', p.client);
      setTd('project-start', fmtDate(p.start));
      setTd('project-deadline', fmtDate(p.deadline));
      setTd('project-description', p.description);
      const pct = Math.min(100, Math.max(0, parseInt(p.progress, 10) || 0));
      const bar = el('project-progress-bar');
      const pctEl = el('project-progress-pct');
      if (bar) bar.style.width = pct + '%';
      if (pctEl) pctEl.textContent = pct + '%';
      const sb = el('project-status-badge');
      if (sb) { sb.textContent = p.status; sb.className = 'badge ' + statusBadgeClass(p.status); }
      const sel = el('project-status-select');
      if (sel) sel.value = p.status;
      el('project-actions').style.display = '';
    }).catch(apiError);
  }

  /* ════════════════════════════════════════════════════════════════
     TASKS
  ════════════════════════════════════════════════════════════════ */
  function loadTasks() {
    if (!API_URL) { renderTasks(DEMO.tasks); return; }
    MtechApi.call('tasks_list').then(function (d) { renderTasks(d.tasks || []); }).catch(apiError);
  }

  function renderTasks(list) {
    const tbody = document.querySelector('#tasks-table tbody');
    if (!tbody) return;
    if (!list.length) { tbody.innerHTML = emptyRow(7, 'No tasks found.'); return; }
    tbody.innerHTML = list.map(function (t) {
      return '<tr>'
        + '<td>' + (t.task || t.title || '—') + '</td>'
        + '<td>' + (t.project || '—') + '</td>'
        + '<td>' + (t.assignee || '—') + '</td>'
        + '<td>' + fmtDate(t.due) + '</td>'
        + '<td>' + badge(t.priority) + '</td>'
        + '<td>' + badge(t.status) + '</td>'
        + '<td></td>'
        + '</tr>';
    }).join('');
  }

  /* ════════════════════════════════════════════════════════════════
     TEAM
  ════════════════════════════════════════════════════════════════ */
  function loadTeam() {
    if (!API_URL) { renderTeam(DEMO.team); return; }
    MtechApi.call('team_list').then(function (d) { renderTeam(d.members || []); }).catch(apiError);
  }

  function renderTeam(list) {
    const tbody = document.querySelector('#team-table tbody');
    if (!tbody) return;
    if (!list.length) { tbody.innerHTML = emptyRow(6, 'No team members found.'); return; }
    tbody.innerHTML = list.map(function (m) {
      return '<tr>'
        + '<td>' + (m.name || '—') + '</td>'
        + '<td><a href="mailto:' + (m.email || '') + '">' + (m.email || '—') + '</a></td>'
        + '<td>' + (m.role || '—') + '</td>'
        + '<td>' + (m.speciality || '—') + '</td>'
        + '<td>' + badge(m.status) + '</td>'
        + '<td></td>'
        + '</tr>';
    }).join('');
  }

  /* ════════════════════════════════════════════════════════════════
     REPORTS
  ════════════════════════════════════════════════════════════════ */
  function initReports() {
    const btn = el('run-report-btn');
    if (btn) btn.addEventListener('click', loadReport);
    loadReport();
  }

  function loadReport() {
    const period = (el('report-period') || {}).value || 'this_month';
    (API_URL ? MtechApi.call('report_summary', { period: period }) : Promise.resolve(DEMO.report)).then(function (d) {
      setTd('rpt-revenue',    fmt(d.revenue));
      setTd('rpt-invoices',   String(d.invoicesIssued || 0));
      setTd('rpt-quotes',     String(d.quotesSent || 0));
      setTd('rpt-conversion', (d.conversionRate || 0) + '%');
    }).catch(apiError);
  }

  /* ════════════════════════════════════════════════════════════════
     SETTINGS
  ════════════════════════════════════════════════════════════════ */
  function loadSettings() {
    el('settings-loading').style.display = 'none';
    el('settings-content').style.display = '';

    const apiUrl = el('s-api-url');
    if (apiUrl) apiUrl.value = API_URL || '(not configured)';

    if (!API_URL) {
      setTd('s-api-version', 'Not connected');
      const sb = el('api-status-badge');
      if (sb) { sb.textContent = 'Not configured'; sb.className = 'badge badge--inactive'; }
      return;
    }

    const pingBtn = el('ping-backend-btn');
    if (pingBtn) {
      pingBtn.addEventListener('click', function () {
        pingBtn.disabled = true;
        pingBtn.textContent = 'Testing…';
        MtechApi.call('ping').then(function (d) {
          setTd('s-api-version', d.version || '—');
          const sb = el('api-status-badge');
          if (sb) { sb.textContent = 'Connected'; sb.className = 'badge badge--active'; }
          pingBtn.disabled = false;
          pingBtn.textContent = 'Test connection';
        }).catch(function () {
          const sb = el('api-status-badge');
          if (sb) { sb.textContent = 'Error'; sb.className = 'badge badge--error'; }
          pingBtn.disabled = false;
          pingBtn.textContent = 'Test connection';
        });
      });
    }
  }

  /* ════════════════════════════════════════════════════════════════
     LOGIN
  ════════════════════════════════════════════════════════════════ */
  function initLogin() {
    if (new URLSearchParams(window.location.search).get('logout') === '1') {
      sessionStorage.removeItem('mtech_token');
    }

    const form = document.getElementById('login-form') || document.getElementById('client-login-form');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const email    = form.querySelector('[name="email"]').value.trim();
      const password = form.querySelector('[name="password"]').value;
      const btn      = form.querySelector('button[type="submit"]');
      if (btn) { btn.disabled = true; btn.textContent = 'Signing in…'; }

      if (!API_URL) {
        // Demo mode: no backend yet, open the demo workspace
        go(form.id === 'client-login-form' ? '/client' : '/portal/dashboard');
        return;
      }

      MtechApi.call('login', { email: email, password: password }).then(function (d) {
        if (d.token) {
          sessionStorage.setItem('mtech_token', d.token);
          MtechApi.setToken(d.token);
          go(d.redirect || '/portal/dashboard');
        }
      }).catch(function () {
        const alertEl = document.querySelector('.alert--error');
        if (alertEl) {
          alertEl.textContent = 'Incorrect email or password. Please try again.';
          alertEl.style.display = '';
        } else {
          const div = document.createElement('div');
          div.className = 'alert alert--error';
          div.textContent = 'Incorrect email or password. Please try again.';
          form.prepend(div);
        }
        if (btn) { btn.disabled = false; btn.textContent = 'Sign in'; }
      });
    });
  }

  /* ════════════════════════════════════════════════════════════════
     CLIENT PORTAL
  ════════════════════════════════════════════════════════════════ */
  function initClientPortal() {
    // Section switching
    document.querySelectorAll('[data-section]').forEach(function (link) {
      link.addEventListener('click', function (e) {
        e.preventDefault();
        const sec = this.getAttribute('data-section');
        document.querySelectorAll('[data-section]').forEach(function (l) { l.classList.remove('is-active'); });
        this.classList.add('is-active');
        document.querySelectorAll('[id^="section-"]').forEach(function (s) { s.style.display = 'none'; });
        const target = document.getElementById('section-' + sec);
        if (target) target.style.display = '';
        const title = el('section-title');
        const labels = { overview: 'Overview', projects: 'My projects', invoices: 'Invoices', documents: 'Documents' };
        if (title) title.textContent = labels[sec] || sec;
      });
    });

    if (!API_URL) {
      el('client-loading').style.display = 'none';
      el('client-overview').style.display = '';
      setTd('c-kpi-projects', '0');
      setTd('c-kpi-invoices', '0');
      setTd('c-kpi-balance', 'R0');
      return;
    }

    MtechApi.call('client_portal_summary').then(function (d) {
      el('client-loading').style.display = 'none';
      el('client-overview').style.display = '';
      setTd('c-kpi-projects', String(d.activeProjects || 0));
      setTd('c-kpi-invoices', String(d.openInvoices || 0));
      setTd('c-kpi-balance',  fmt(d.balanceDue));
      const nameEl = el('client-name-display');
      if (nameEl && d.clientName) nameEl.textContent = d.clientName;
    }).catch(apiError);
  }

  /* ════════════════════════════════════════════════════════════════
     UTILS
  ════════════════════════════════════════════════════════════════ */
  function apiError(err) {
    console.warn('[M-Tech portal] API error:', err && err.message || err);
  }

  function debounce(fn, ms) {
    var t;
    return function () {
      clearTimeout(t);
      t = setTimeout(fn, ms);
    };
  }

  // Demo mode: fill the tables on detail pages from the sample data
  function rows(id, html, cols) { var t = el(id); if (t && t.querySelector('tbody')) t.querySelector('tbody').innerHTML = html || emptyRow(cols, 'Nothing here yet.'); }
  if (!API_URL) {
    var last = path.split('/').pop();
    if (path.startsWith('/portal/quotations/')) { var q = demoFind(DEMO.quotes, last); rows('quote-items', '<tr><td>' + esc(q.description) + '</td><td>1</td><td class="num">' + fmt(q.amount) + '</td><td class="num">' + fmt(q.amount) + '</td></tr>', 4); }
    if (path.startsWith('/portal/invoices/')) {
      var iv = demoFind(DEMO.invoices, last); rows('invoice-items', '<tr><td>' + esc(iv.description) + '</td><td>1</td><td class="num">' + fmt(iv.amount) + '</td><td class="num">' + fmt(iv.amount) + '</td></tr>', 4);
      var pl = el('payments-list'); if (pl) pl.innerHTML = iv.paid ? '<p><b>' + fmt(iv.paid) + '</b> received · EFT (demo)</p>' : '<p class="text-muted">No payments yet.</p>';
    }
    if (path.startsWith('/portal/projects/')) { var pr = demoFind(DEMO.projects, last); rows('project-tasks', DEMO.tasks.filter(function (t) { return t.project === pr.name; }).map(function (t) { return '<tr><td>' + esc(t.task) + '</td><td>' + esc(t.assignee) + '</td><td>' + fmtDate(t.due) + '</td><td>' + badge(t.priority) + '</td><td>' + badge(t.status) + '</td></tr>'; }).join(''), 5); }
    if (path.startsWith('/portal/clients/')) {
      var cl = demoFind(DEMO.clients, last);
      rows('client-projects', DEMO.projects.filter(function (x) { return x.client === cl.company; }).map(function (x) { return '<tr><td><a href="/portal/projects/' + x.id + '">' + esc(x.name) + '</a></td><td>' + fmtDate(x.start) + '</td><td>' + badge(x.status) + '</td><td></td></tr>'; }).join(''), 4);
      rows('client-invoices', DEMO.invoices.filter(function (x) { return x.client === cl.company; }).map(function (x) { return '<tr><td><a href="/portal/invoices/' + x.id + '">' + esc(x.number) + '</a></td><td>' + fmt(x.total) + '</td><td>' + fmtDate(x.due) + '</td><td>' + badge(x.status) + '</td></tr>'; }).join(''), 4);
    }
    setTimeout(function () { document.querySelectorAll('td.table-loading, p.table-loading').forEach(function (c) { c.textContent = 'Nothing here yet.'; }); }, 50);
  }

  // Show / hide password on sign-in pages
  document.querySelectorAll('[data-showpw]').forEach(function (b) {
    b.addEventListener('click', function () { var i = document.getElementById('password'); var show = i.type === 'password'; i.type = show ? 'text' : 'password'; b.textContent = show ? 'Hide' : 'Show'; });
  });

  // Mobile sidebar
  var st = el('side-toggle'), scrim = el('side-scrim');
  if (st) st.addEventListener('click', function () { document.body.classList.toggle('side-open'); });
  if (scrim) scrim.addEventListener('click', function () { document.body.classList.remove('side-open'); });
  // Top search: jump to leads with the search filled in
  var ps = el('portal-search');
  if (ps) ps.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && ps.value.trim()) {
      if (path === '/portal/leads') { var ls = el('leads-search'); if (ls) { ls.value = ps.value; filterLeads(); } }
      else go('/portal/leads?q=' + encodeURIComponent(ps.value.trim()));
    }
  });
  if (path === '/portal/leads') { var q0 = new URLSearchParams(location.search).get('q'); if (q0 && el('leads-search')) { el('leads-search').value = q0; setTimeout(filterLeads, 0); } }

  // Expose API for inline scripts if needed
  window.MtechApi = MtechApi;

})();
