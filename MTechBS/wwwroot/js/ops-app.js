/* M-Tech Operations Centre: the staff app (one page, screens chosen by the address after #).
   Data comes from the backend through OpsApi (js/ops-api.js). The backend checks every permission;
   this script only hides what a person can't use. Built from frontend/ops-app.src.js by scripts/build_backend.py (icons inlined). */
(function () {
  'use strict';
  var A = window.OpsApi, BASE = A.base;
  var ICONS = {"dot": "<circle cx=\"12\" cy=\"12\" r=\"3\"/>", "monitor": "<rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"2\"/><path d=\"M8 20h8M12 16v4\"/><path d=\"M3 9h18\" opacity=\".5\"/>", "code": "<path d=\"m8 8-4 4 4 4M16 8l4 4-4 4M14 5l-4 14\"/>", "chart": "<path d=\"M4 20V10M10 20V4M16 20v-7M22 20H2\"/>", "cpu": "<rect x=\"7\" y=\"7\" width=\"10\" height=\"10\" rx=\"1.5\"/><path d=\"M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4\"/><path d=\"M10 10h4v4h-4z\"/>", "compass": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"m15.5 8.5-2 5-5 2 2-5z\"/>", "arrow": "<path d=\"M5 12h14M13 6l6 6-6 6\"/>", "info": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 16v-4M12 8h.01\"/>", "chevron": "<path d=\"m6 9 6 6 6-6\"/>", "check": "<path d=\"m5 12.5 4.5 4.5L19 7.5\"/>", "phone": "<path d=\"M5 3h3l2 5-2.5 1.5a11 11 0 0 0 7 7L16 14l5 2v3a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2Z\"/>", "mail": "<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"/><path d=\"m3 7 9 6 9-6\"/>", "pin": "<path d=\"M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12Z\"/><circle cx=\"12\" cy=\"9\" r=\"2.5\"/>", "clock": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3 2\"/>", "bulb": "<path d=\"M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V17h5v-1.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3Z\"/>", "shield": "<path d=\"M12 3 5 6v6c0 4.2 3 7.6 7 9 4-1.4 7-4.8 7-9V6z\"/><path d=\"m9 12 2 2 4-4\"/>", "star": "<path d=\"m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z\"/>", "handshake": "<path d=\"m11 17 2 2a2 2 0 0 0 3-3\"/><path d=\"m14 14 2.5 2.5a2 2 0 0 0 3-3l-3.9-3.9a3 3 0 0 0-4.2 0l-.9.9a2 2 0 1 1-3-3L10.5 4.5a3 3 0 0 1 3.7-.4l.5.3a3 3 0 0 0 2.2.4L21 4\"/><path d=\"m3 4 4 .8M3 13l5 5 2-2\"/>", "growth": "<path d=\"M3 17l6-6 4 4 8-8\"/><path d=\"M14 7h7v7\"/>", "users": "<circle cx=\"9\" cy=\"8\" r=\"3.5\"/><path d=\"M2.5 20a6.5 6.5 0 0 1 13 0\"/><path d=\"M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6\"/>", "layers": "<path d=\"m12 3 9 5-9 5-9-5z\"/><path d=\"m3 13 9 5 9-5\"/>", "calendar": "<rect x=\"3\" y=\"5\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M3 10h18M8 3v4M16 3v4\"/>", "search": "<circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"m20 20-3.5-3.5\"/>", "menu": "<path d=\"M4 7h16M4 12h16M4 17h16\"/>", "close": "<path d=\"M6 6l12 12M18 6 6 18\"/>", "whatsapp": "<path d=\"M4 20l1.3-4A8 8 0 1 1 8.3 19Z\"/><path d=\"M9.2 8.6c.2-.5.5-.5.8-.5h.5c.2 0 .4.1.5.4l.6 1.5c.1.2 0 .4-.1.6l-.5.6c.6 1.2 1.6 2.1 2.8 2.7l.6-.6c.2-.2.4-.2.6-.1l1.5.7c.2.1.3.3.3.5v.5c0 .3-.1.6-.5.8-.6.4-1.5.6-2.6.2a8.6 8.6 0 0 1-4.6-4.4c-.4-1-.3-2 .1-2.9Z\"/>", "linkedin": "<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"3\"/><path d=\"M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7\"/>", "facebook": "<path d=\"M14 8h3V4h-3a4 4 0 0 0-4 4v2H7v4h3v7h4v-7h3l1-4h-4V8.5a.5.5 0 0 1 .5-.5Z\"/>", "youtube": "<rect x=\"2.5\" y=\"6\" width=\"19\" height=\"12\" rx=\"3.5\"/><path d=\"m10 9.5 5 2.5-5 2.5z\"/>", "instagram": "<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"5\"/><circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M17.5 6.5v.01\"/>", "external": "<path d=\"M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5\"/>", "rocket": "<path d=\"M5 15c-1.5 1.5-2 5-2 5s3.5-.5 5-2\"/><path d=\"M9 15l-3-3c1-4 5-9 12-9 0 7-5 11-9 12z\"/><circle cx=\"14.5\" cy=\"9.5\" r=\"1.5\"/>", "target": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><circle cx=\"12\" cy=\"12\" r=\"5\"/><circle cx=\"12\" cy=\"12\" r=\"1\"/>", "globe": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M3 12h18M12 3c2.5 3 3.5 6 3.5 9s-1 6-3.5 9c-2.5-3-3.5-6-3.5-9s1-6 3.5-9Z\"/>", "sun": "<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4\"/>", "moon": "<path d=\"M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z\"/>", "lock": "<rect x=\"4\" y=\"11\" width=\"16\" height=\"10\" rx=\"2\"/><path d=\"M8 11V7a4 4 0 0 1 8 0v4\"/>", "grid": "<rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/>", "briefcase": "<rect x=\"3\" y=\"7\" width=\"18\" height=\"13\" rx=\"2\"/><path d=\"M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18\"/>", "receipt": "<path d=\"M6 3h12v18l-3-2-3 2-3-2-3 2z\"/><path d=\"M9 8h6M9 12h6M9 16h3\"/>", "checksquare": "<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"3\"/><path d=\"m8 12 3 3 5-6\"/>", "settings": "<circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 0 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 0 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 0 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 0 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z\"/>", "folder": "<path d=\"M3 6a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\"/>", "bell": "<path d=\"M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9\"/><path d=\"M10.3 21a1.9 1.9 0 0 0 3.4 0\"/>", "logout": "<path d=\"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9\"/>", "user": "<circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21a8 8 0 0 1 16 0\"/>", "money": "<rect x=\"2\" y=\"6\" width=\"20\" height=\"12\" rx=\"2\"/><circle cx=\"12\" cy=\"12\" r=\"2.5\"/><path d=\"M6 12h.01M18 12h.01\"/>", "install": "<path d=\"M12 4v11M7 10l5 5 5-5\"/><path d=\"M5 19h14\"/>", "file": "<path d=\"M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z\"/><path d=\"M14 3v5h5M9 13h6M9 17h6\"/>", "image": "<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><circle cx=\"9\" cy=\"10\" r=\"2\"/><path d=\"m21 16-5-5-9 9\"/>", "upload": "<path d=\"M12 16V4M7 9l5-5 5 5M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3\"/>", "trash": "<path d=\"M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3\"/>"};
  var S = { me: null, lists: null, names: {}, colors: {}, refCache: {}, settings: null };
  var view = document.getElementById('ops-view');

  /* ---------------- helpers ---------------- */
  function esc(v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function ic(n, cls) { return '<svg class="ic ' + (cls || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[n] || '') + '</svg>'; }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function can(p) { return !!(S.me && S.me.permissions.indexOf(p) !== -1); }
  function money(n, dec) { var v = Math.round((Number(n) || 0) * 100) / 100; var p = Math.abs(v).toFixed(2).split('.'); return (v < 0 ? '-' : '') + 'R\u00a0' + p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + (dec || p[1] !== '00' ? '.' + p[1] : ''); }
  function moneyShort(n) { n = Number(n) || 0; if (n >= 1e6) return 'R ' + (n / 1e6).toFixed(1).replace('.0', '') + 'm'; if (n >= 1e4) return 'R ' + Math.round(n / 1e3) + 'k'; return money(n); }
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function date(d) { if (!d) return ''; var t = new Date(String(d).length === 10 ? d + 'T00:00:00' : d); if (isNaN(t)) return esc(d); return t.getDate() + ' ' + MON[t.getMonth()] + ' ' + t.getFullYear(); }
  function ago(d) { var t = new Date(d).getTime(); if (!t) return ''; var s = (Date.now() - t) / 1000; if (s < 60) return 'just now'; if (s < 3600) return Math.floor(s / 60) + ' min ago'; if (s < 86400) return Math.floor(s / 3600) + ' h ago'; if (s < 172800) return 'yesterday'; return date(d); }
  function today() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function nm(id) { return id ? (S.names[id] || id) : ''; }
  /* Colour tags: a client, project or system has a colour; everything linked to it shows the same one. */
  var SWATCHES = [['#2563eb', 'Blue'], ['#4f46e5', 'Indigo'], ['#7c3aed', 'Violet'], ['#c026d3', 'Magenta'], ['#db2777', 'Pink'], ['#dc2626', 'Red'],
    ['#ea580c', 'Orange'], ['#d97706', 'Amber'], ['#65a30d', 'Lime'], ['#16a34a', 'Green'], ['#0d9488', 'Teal'], ['#0891b2', 'Cyan'], ['#475569', 'Slate'], ['#92400e', 'Brown']];
  function okColor(c) { return /^#[0-9a-f]{6}$/i.test(String(c || '')) ? String(c).toLowerCase() : ''; }
  function mergeRefs(d) { if (!d) return; Object.assign(S.names, d.names || {}); if (d.colors) S.colors = d.colors; }
  /** [colour, the name it belongs to] for any record. */
  function tagOf(entity, r) {
    if (!r) return ['', ''];
    if (entity === 'clients' || entity === 'projects' || entity === 'systems') {
      var own = okColor(S.colors[r.id] || r.Color);
      if (own) return [own, okColor(r.Color) ? cardTitle(entity, r) : (okColor(S.colors[r.ProjectID]) && entity === 'systems' ? nm(r.ProjectID) : nm(r.ClientID))];
    }
    var keys = ['SystemID', 'ProjectID', 'InvoiceID', 'ClientID'];
    for (var i = 0; i < keys.length; i++) { var c = okColor(S.colors[r[keys[i]]]); if (c) return [c, keys[i] === 'InvoiceID' ? nm(r.ClientID) || r[keys[i]] : nm(r[keys[i]])]; }
    return ['', ''];
  }
  function tagStyle(c) { return c ? ' style="--tag:' + c + '"' : ''; }
  function tagDot(c, title) { return c ? '<i class="tag-dot"' + tagStyle(c) + (title ? ' title="' + esc(title) + '"' : '') + '></i>' : ''; }
  function initials(n) { return String(n || '?').replace(/\(.*?\)/g, '').trim().split(/[\s@.]+/).filter(Boolean).slice(0, 2).map(function (w) { return w[0]; }).join('').toUpperCase(); }
  var BADGE = { active: ['Won', 'Active', 'Live', 'Paid', 'Accepted', 'Done', 'Completed', 'Resolved', 'Verified', 'On track', 'Up'],
    pending: ['New', 'Contacted', 'Pending', 'Draft', 'Waiting', 'Part paid', 'Waiting on client', 'At risk', 'Recorded', 'Planned', 'To do', 'Testing', 'Launch'],
    error: ['Lost', 'Overdue', 'Declined', 'Blocked', 'Cancelled', 'Suspended', 'Down', 'Urgent', 'Expired'],
    info: ['Discovery call', 'Proposal sent', 'Sent', 'In progress', 'In discussion', 'Revised', 'Confirmed', 'Open', 'Build', 'Design', 'Discovery', 'Support', 'High'],
    inactive: ['Prospect', 'Past', 'On hold', 'Paused', 'Retired', 'Low', 'Normal'] };
  function badge(s) { if (!s) return ''; var k = 'inactive'; Object.keys(BADGE).forEach(function (x) { if (BADGE[x].indexOf(s) !== -1) k = x; }); return '<span class="badge badge--' + k + '">' + esc(s) + '</span>'; }
  function toast(msg, kind) { var w = $('#toasts'); var t = document.createElement('div'); t.className = 'toast toast--' + (kind || 'ok'); t.textContent = msg; w.appendChild(t); setTimeout(function () { t.classList.add('out'); setTimeout(function () { t.remove(); }, 400); }, 3200); }
  function fail(e) { toast((e && e.message) || 'Something went wrong.', 'bad'); }
  function link(entity, id, text) { return id ? '<a href="#/' + entity + '/' + encodeURIComponent(id) + '">' + esc(text || nm(id)) + '</a>' : ''; }
  function ext(url, text) { return url ? '<a href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(text || url.replace(/^https?:\/\//, '').replace(/\/$/, '')) + ' ' + ic('external', 'ic-xs') + '</a>' : ''; }
  function api(action, payload) { return A.call(action, payload); }
  function csv(rows) { return rows.map(function (r) { return r.map(function (c) { c = String(c == null ? '' : c); return /[",\n]/.test(c) ? '"' + c.replace(/"/g, '""') + '"' : c; }).join(','); }).join('\r\n'); }
  function download(name, text) { var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['﻿' + text], { type: 'text/csv' })); a.download = name; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500); }

  /* ---------------- menu ---------------- */
  var NAV = [
    { g: 'Overview', items: [['dashboard', 'Dashboard', 'grid', 'dashboard.view']] },
    { g: 'Pipeline', items: [['requests', 'Website requests', 'mail', 'leads.view'], ['leads', 'Leads', 'users', 'leads.view'], ['clients', 'Clients', 'briefcase', 'clients.view']] },
    { g: 'Delivery', items: [['projects', 'Projects', 'layers', 'projects.view'], ['tasks', 'Tasks', 'checksquare', 'projects.view'], ['systems', 'Systems', 'monitor', 'systems.view'], ['systemDocs', 'System docs', 'file', 'systems.view'], ['tickets', 'Support', 'handshake', 'support.view']] },
    { g: 'Finance', items: [['quotes', 'Quotations', 'file', 'quotes.view'], ['quote-builder', 'Quote builder', 'bulb', 'quotes.edit'], ['invoices', 'Invoices', 'receipt', 'invoices.view'], ['payments', 'Payments', 'money', 'invoices.view'], ['subscriptions', 'Subscriptions', 'calendar', 'subs.view']] },
    { g: 'Company', items: [['reports', 'Reports', 'chart', 'reports.view'], ['team', 'Team and access', 'user', 'users.view'], ['activity', 'Activity log', 'clock', 'audit.view'], ['settings', 'Settings', 'settings', 'settings.view']] },
  ];
  function drawNav() {
    $('#ops-nav').innerHTML = NAV.map(function (g) {
      var items = g.items.filter(function (i) { return can(i[3]); });
      if (!items.length) return '';
      return '<div class="sidebar-group"><div class="sidebar-group-label">' + g.g + '</div>' + items.map(function (i) { return '<a href="#/' + i[0] + '" data-nav="' + i[0] + '">' + ic(i[2]) + ' ' + i[1] + '<span class="count" data-count="' + i[0] + '" hidden></span></a>'; }).join('') + '</div>';
    }).join('');
  }
  function setActive(r) { $$('#ops-nav a').forEach(function (a) { a.classList.toggle('is-active', a.getAttribute('data-nav') === r); }); }
  function setTitle(t) { $('#ops-title').textContent = t; document.title = t + ' | M-Tech Operations Centre'; }

  /* ---------------- field definitions (forms and detail pages) ---------------- */
  function L(k) { return (S.lists && S.lists[k]) || []; }
  var F = {
    leads: function () { return [
      { k: 'Name', l: 'Contact name', req: 1 }, { k: 'Company', l: 'Company' }, { k: 'Email', l: 'Email', t: 'email' }, { k: 'Phone', l: 'Phone', t: 'tel' },
      { k: 'Service', l: 'Service', t: 'select', o: L('services') }, { k: 'Source', l: 'Where they found us', t: 'select', o: L('leadSources') },
      { k: 'Stage', l: 'Stage', t: 'select', o: L('leadStages') }, { k: 'Owner', l: 'Owner', t: 'staff' }, { k: 'Value', l: 'Estimated value', t: 'money' },
      { k: 'Budget', l: 'Budget they mentioned' }, { k: 'NextAction', l: 'Next action' }, { k: 'NextDate', l: 'Next action date', t: 'date' },
      { k: 'ClientID', l: 'Client', t: 'ref', ref: 'clients' }, { k: 'LostReason', l: 'Reason lost (if lost)' }, { k: 'Message', l: 'Message or notes', t: 'textarea', full: 1 }]; },
    clients: function () { return [
      { k: 'Name', l: 'Business name', req: 1 }, { k: 'Industry', l: 'Industry' }, { k: 'ContactPerson', l: 'Contact person' }, { k: 'Email', l: 'Email', t: 'email' },
      { k: 'Phone', l: 'Phone', t: 'tel' }, { k: 'Website', l: 'Website', t: 'url' }, { k: 'VatNumber', l: 'VAT number' }, { k: 'Status', l: 'Status', t: 'select', o: L('clientStatuses') },
      { k: 'Owner', l: 'Account owner', t: 'staff' }, { k: 'Address', l: 'Address', t: 'textarea' }, { k: 'Color', l: 'Colour: their projects, systems, tickets and invoices use it unless they have their own', t: 'color', full: 1 }, { k: 'Notes', l: 'Notes', t: 'textarea', full: 1 }]; },
    projects: function () { return [
      { k: 'Name', l: 'Project name', req: 1, full: 1 }, { k: 'ClientID', l: 'Client', t: 'ref', ref: 'clients' }, { k: 'Service', l: 'Service', t: 'select', o: L('services') },
      { k: 'Model', l: 'How it is paid', t: 'select', o: L('models') }, { k: 'Package', l: 'Package or plan' }, { k: 'Stage', l: 'Stage', t: 'select', o: L('projectStages') },
      { k: 'Health', l: 'Health', t: 'select', o: L('health') }, { k: 'Progress', l: 'Progress %', t: 'pct' }, { k: 'Owner', l: 'Project lead', t: 'staff' },
      { k: 'Start', l: 'Start date', t: 'date' }, { k: 'Due', l: 'Due date', t: 'date' }, { k: 'Value', l: 'Project value', t: 'money' }, { k: 'Color', l: 'Colour: its tasks, systems, quotes and invoices show the same colour', t: 'color', full: 1 }, { k: 'Summary', l: 'Summary and scope', t: 'textarea', full: 1 }]; },
    tasks: function () { return [
      { k: 'Title', l: 'Task', req: 1, full: 1 }, { k: 'ProjectID', l: 'Project', t: 'ref', ref: 'projects' }, { k: 'Owner', l: 'Assigned to', t: 'staff' },
      { k: 'Due', l: 'Due date', t: 'date' }, { k: 'Priority', l: 'Priority', t: 'select', o: L('priorities') }, { k: 'Status', l: 'Status', t: 'select', o: L('taskStatuses') },
      { k: 'Notes', l: 'Notes', t: 'textarea', full: 1 }]; },
    systemDocs: function () { return [
      { k: 'Title', l: 'Title', req: 1, full: 1 }, { k: 'SystemID', l: 'System', t: 'ref', ref: 'systems' }, { k: 'Industry', l: 'Industry' }, { k: 'Version', l: 'Version' }].concat(KB_SECTIONS.map(function (x) {
        return { k: x[0], l: x[1] + ' (use ## for a heading and - for a list)', t: 'textarea', full: 1 }; })); },
    systems: function () { return [
      { k: 'Name', l: 'System name', req: 1 }, { k: 'Type', l: 'Type', t: 'select', o: L('systemTypes') }, { k: 'ClientID', l: 'Client', t: 'ref', ref: 'clients' },
      { k: 'ProjectID', l: 'Project', t: 'ref', ref: 'projects' }, { k: 'Status', l: 'Status', t: 'select', o: L('systemStatuses') }, { k: 'Version', l: 'Version' },
      { k: 'LiveUrl', l: 'Live address', t: 'url' }, { k: 'AdminUrl', l: 'Admin / staff address', t: 'url' }, { k: 'RepoUrl', l: 'Code repository', t: 'url' },
      { k: 'Backend', l: 'Backend' }, { k: 'Hosting', l: 'Hosting' }, { k: 'Domain', l: 'Domain' }, { k: 'LastDeploy', l: 'Last deployed', t: 'date' },
      { k: 'Color', l: 'Colour: leave on “Same as project” to match its project or client', t: 'color', full: 1 },
      { k: 'Notes', l: 'Notes (no passwords here)', t: 'textarea', full: 1 }]; },
    requests: function () { return [
      { k: 'Name', l: 'Name', req: 1 }, { k: 'Company', l: 'Business name' }, { k: 'Email', l: 'Email', t: 'email' }, { k: 'Phone', l: 'Phone / WhatsApp', t: 'tel' },
      { k: 'Channel', l: 'Wants it by', t: 'select', o: L('reqChannels') }, { k: 'Status', l: 'Status', t: 'select', o: L('reqStatuses') }, { k: 'Owner', l: 'Handled by', t: 'staff' },
      { k: 'Industry', l: 'Industry' }, { k: 'Package', l: 'Package' }, { k: 'Option', l: 'Payment option', t: 'select', o: ['Once-off', 'Subscription'] },
      { k: 'OnceOff', l: 'Once-off price', t: 'money' }, { k: 'Monthly', l: 'Monthly fee', t: 'money' }, { k: 'Upfront', l: 'Once-off on the monthly option', t: 'money' },
      { k: 'NextAction', l: 'Next action' }, { k: 'NextDate', l: 'Next action date', t: 'date' }, { k: 'QuoteID', l: 'Current quotation', t: 'ref', ref: 'quotes' },
      { k: 'LeadID', l: 'Lead', t: 'ref', ref: 'leads' }, { k: 'ClientID', l: 'Client', t: 'ref', ref: 'clients' }, { k: 'Message', l: 'Client notes', t: 'textarea', full: 1 }]; },
    tickets: function () { return [
      { k: 'Subject', l: 'Subject', req: 1, full: 1 }, { k: 'ClientID', l: 'Client', t: 'ref', ref: 'clients' }, { k: 'SystemID', l: 'System', t: 'ref', ref: 'systems' },
      { k: 'Priority', l: 'Priority', t: 'select', o: L('priorities') }, { k: 'Status', l: 'Status', t: 'select', o: L('ticketStatuses') }, { k: 'Owner', l: 'Assigned to', t: 'staff' },
      { k: 'Minutes', l: 'Minutes spent', t: 'number' }, { k: 'Detail', l: 'Details', t: 'textarea', full: 1 }]; },
    quotes: function () { return [
      { k: 'Title', l: 'Quotation title', req: 1, full: 1 }, { k: 'ClientID', l: 'Client', t: 'ref', ref: 'clients', req: 1 }, { k: 'ProjectID', l: 'Project', t: 'ref', ref: 'projects' },
      { k: 'LeadID', l: 'Lead', t: 'ref', ref: 'leads' }, { k: 'ValidUntil', l: 'Valid until', t: 'date' }, { k: 'Lines', l: 'Lines', t: 'lines', full: 1 }, { k: 'Notes', l: 'Notes on the quotation', t: 'textarea', full: 1 }]; },
    invoices: function () { return [
      { k: 'ClientID', l: 'Client', t: 'ref', ref: 'clients', req: 1 }, { k: 'Kind', l: 'Invoice type', t: 'select', o: L('invoiceKinds') }, { k: 'ProjectID', l: 'Project', t: 'ref', ref: 'projects' },
      { k: 'SubscriptionID', l: 'Subscription', t: 'ref', ref: 'subscriptions' }, { k: 'Issued', l: 'Invoice date', t: 'date' }, { k: 'Due', l: 'Due date', t: 'date' },
      { k: 'Status', l: 'Document status', t: 'select', o: L('invoiceStatuses') }, { k: 'Period', l: 'Billing month (yyyy-mm)' }, { k: 'Lines', l: 'Lines', t: 'lines', full: 1 }, { k: 'Notes', l: 'Notes on the invoice', t: 'textarea', full: 1 }]; },
    payments: function () { return [
      { k: 'InvoiceID', l: 'Invoice', t: 'ref', ref: 'invoices', req: 1 }, { k: 'Amount', l: 'Amount', t: 'money', req: 1 }, { k: 'Date', l: 'Date received', t: 'date', req: 1 },
      { k: 'Method', l: 'Method', t: 'select', o: L('payMethods') }, { k: 'Reference', l: 'Bank reference' }, { k: 'Notes', l: 'Notes', t: 'textarea', full: 1 }]; },
    subscriptions: function () { return [
      { k: 'ClientID', l: 'Client', t: 'ref', ref: 'clients', req: 1 }, { k: 'Plan', l: 'Plan', t: 'select', o: Object.keys((S.lists && S.lists.subPlans) || {}) },
      { k: 'Kind', l: 'Type', t: 'select', o: L('subKinds') }, { k: 'Monthly', l: 'Monthly fee', t: 'money', req: 1 }, { k: 'Onboarding', l: 'Once-off onboarding fee', t: 'money' },
      { k: 'Start', l: 'Start date (first billing month)', t: 'date', req: 1 }, { k: 'TermMonths', l: 'Term in months (0 = month to month)', t: 'number' }, { k: 'BillingDay', l: 'Billing day (1–28)', t: 'number' },
      { k: 'Status', l: 'Status', t: 'select', o: L('subStatuses') }, { k: 'ProjectID', l: 'Project', t: 'ref', ref: 'projects' }, { k: 'SystemID', l: 'System', t: 'ref', ref: 'systems' },
      { k: 'Notes', l: 'Notes', t: 'textarea', full: 1 }]; },
  };
  var LABEL = { requests: 'website request', leads: 'lead', clients: 'client', projects: 'project', tasks: 'task', systems: 'system', systemDocs: 'system document', tickets: 'support ticket', quotes: 'quotation', invoices: 'invoice', payments: 'payment', subscriptions: 'subscription' };
  var TITLE = { requests: 'Website requests', leads: 'Leads', clients: 'Clients', projects: 'Projects', tasks: 'Tasks', systems: 'Systems', systemDocs: 'System docs', tickets: 'Support', quotes: 'Quotations', invoices: 'Invoices', payments: 'Payments', subscriptions: 'Subscriptions' };

  /* ---------------- reference pickers ---------------- */
  function refOptions(entity) {
    if (S.refCache[entity]) return Promise.resolve(S.refCache[entity]);
    return api('list', { entity: entity }).then(function (d) {
      S.refCache[entity] = d.rows.map(function (r) { return [r.id, entity === 'invoices' ? r.id + ' · ' + nm(r.ClientID) + ' · ' + money(r.Total) : entity === 'quotes' ? r.id + ' · ' + r.Title : (r.Name || r.Title || r.Plan || r.id) + (entity === 'subscriptions' ? ' · ' + nm(r.ClientID) : '')]; });
      mergeRefs(d);
      return S.refCache[entity];
    }).catch(function () { return []; });
  }
  function invalidate(entity) { delete S.refCache[entity]; }

  /* ---------------- modal form ---------------- */
  function modal(html, cls) {
    var wrap = document.createElement('div'); wrap.className = 'modal-wrap';
    wrap.innerHTML = '<div class="modal ' + (cls || '') + '" role="dialog" aria-modal="true">' + html + '</div>';
    document.body.appendChild(wrap); document.body.classList.add('modal-open');
    var close = function () { wrap.remove(); if (!$('.modal-wrap')) document.body.classList.remove('modal-open'); document.removeEventListener('keydown', onKey); };
    var onKey = function (e) { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', onKey);
    wrap.addEventListener('mousedown', function (e) { if (e.target === wrap) close(); });
    $$('[data-close]', wrap).forEach(function (b) { b.addEventListener('click', close); });
    setTimeout(function () { var f = $('input:not([type=hidden]),select,textarea', wrap); if (f) f.focus(); }, 30);
    return { el: wrap, close: close };
  }
  function confirmBox(msg, okText) {
    return new Promise(function (res) {
      var m = modal('<h2 class="modal-title">' + esc(msg) + '</h2><div class="modal-actions"><button class="btn btn--ghost" data-close>Cancel</button><button class="btn btn--primary" id="cf-ok">' + esc(okText || 'Yes') + '</button></div>', 'modal--sm');
      $('#cf-ok', m.el).addEventListener('click', function () { m.close(); res(true); });
      m.el.addEventListener('click', function (e) { if (e.target.hasAttribute('data-close')) res(false); });
    });
  }
  function inputFor(f, v) {
    var id = 'f-' + f.k, req = f.req ? ' required' : '', val = v == null ? '' : v;
    var t = f.t || 'text';
    if (t === 'textarea') return '<textarea id="' + id + '" name="' + f.k + '" class="form-control" rows="3"' + req + '>' + esc(val) + '</textarea>';
    if (t === 'select') return '<select id="' + id + '" name="' + f.k + '" class="form-control"' + req + '>' + (f.req ? '' : '<option value=""></option>') + (f.o || []).map(function (o) { return '<option' + (String(o) === String(val) ? ' selected' : '') + '>' + esc(o) + '</option>'; }).join('') + '</select>';
    if (t === 'staff') return '<select id="' + id + '" name="' + f.k + '" class="form-control"><option value="">Nobody yet</option>' + (S.me.staff || []).map(function (u) { return '<option value="' + esc(u.email) + '"' + (u.email === String(val).toLowerCase() ? ' selected' : '') + '>' + esc(u.name) + '</option>'; }).join('') + '</select>';
    if (t === 'ref') return '<select id="' + id + '" name="' + f.k + '" class="form-control" data-ref="' + f.ref + '" data-val="' + esc(val) + '"' + req + '><option value="">' + (val ? esc(nm(val)) : 'Loading…') + '</option></select>';
    if (t === 'lines') return linesEditor(val);
    if (t === 'color') {
      var cv = okColor(val), none = 'None';
      return '<div class="swatches" role="radiogroup" aria-label="' + esc(f.l) + '"><input type="hidden" name="' + f.k + '" value="' + esc(cv) + '" />' +
        '<button type="button" class="swatch swatch--none' + (cv ? '' : ' on') + '" data-sw="" role="radio" aria-checked="' + !cv + '" title="' + none + '">' + (f.k === 'Color' ? 'Same as ' + ({ clients: 'none', projects: 'client', systems: 'project' }[f.ent] || 'parent') : none) + '</button>' +
        SWATCHES.map(function (w) { return '<button type="button" class="swatch' + (w[0] === cv ? ' on' : '') + '" data-sw="' + w[0] + '" role="radio" aria-checked="' + (w[0] === cv) + '" title="' + w[1] + '" aria-label="' + w[1] + '"' + tagStyle(w[0]) + '></button>'; }).join('') +
        '<label class="swatch swatch--custom' + (cv && !SWATCHES.some(function (w) { return w[0] === cv; }) ? ' on' : '') + '" title="Pick any colour"' + tagStyle(cv || '#888888') + '><input type="color" data-sw-custom value="' + esc(cv || '#888888') + '" aria-label="Pick any colour" /></label></div>';
    }
    var type = { email: 'email', tel: 'tel', url: 'url', date: 'date', number: 'number', money: 'number', pct: 'number' }[t] || 'text';
    var extra = t === 'money' ? ' step="0.01" min="0" inputmode="decimal"' : t === 'pct' ? ' min="0" max="100"' : t === 'number' ? ' min="0"' : t === 'url' ? ' placeholder="https://"' : '';
    return '<input id="' + id + '" name="' + f.k + '" type="' + type + '" class="form-control" value="' + esc(val) + '"' + extra + req + ' />';
  }
  function linesEditor(lines) {
    lines = Array.isArray(lines) && lines.length ? lines : [{ d: '', q: 1, p: '' }];
    var vat = S.settings && String(S.settings.values.vat_registered) === 'yes' ? Number(S.settings.values.vat_rate) || 15 : 0;
    return '<div class="lines" data-vat="' + vat + '"><div class="lines-head"><span>Description</span><span>Qty</span><span>Unit price (R)</span><span>Amount</span><span></span></div><div class="lines-rows">' + lines.map(lineRow).join('') + '</div>' +
      '<div class="lines-foot"><button type="button" class="btn btn--ghost btn--sm" data-add-line>+ Add line</button><div class="lines-total"></div></div>' +
      '<div class="lines-picks">' + pricePicks() + '</div></div>';
  }
  function lineRow(l) { return '<div class="line"><input class="form-control" data-l="d" value="' + esc(l.d) + '" placeholder="What is being supplied" /><input class="form-control" data-l="q" type="number" min="0" step="1" value="' + esc(l.q) + '" /><input class="form-control" data-l="p" type="number" min="0" step="0.01" value="' + esc(l.p) + '" /><span class="line-amt"></span><button type="button" class="icon-btn" data-del-line aria-label="Remove line">' + ic('close') + '</button></div>'; }
  var PICKS = [['M-Tech Starter website', 6500], ['M-Tech Professional website', 11500], ['M-Tech Premium website', 18500], ['M-Tech Custom Solutions (from)', 25000],
    ['Additional website page', 600], ['Business email configuration', 750], ['Online booking integration', 4000], ['Payment gateway integration', 3500],
    ['Advanced quotation system', 6000], ['WhatsApp automation', 7000], ['Customer portal', 8500], ['AI chatbot integration', 8500], ['Advanced reporting dashboard', 10000]];
  function pricePicks() { return '<label class="picks-label">Add from price list <select class="form-control" data-pick><option value="">Choose…</option>' + PICKS.map(function (p, i) { return '<option value="' + i + '">' + esc(p[0]) + ' · ' + money(p[1]) + '</option>'; }).join('') + '</select></label>'; }
  function wireLines(root) {
    var box = $('.lines', root); if (!box) return;
    var calc = function () {
      var sub = 0;
      $$('.line', box).forEach(function (r) { var q = Number($('[data-l=q]', r).value) || 0, p = Number($('[data-l=p]', r).value) || 0; $('.line-amt', r).textContent = money(q * p); sub += q * p; });
      var vat = Number(box.getAttribute('data-vat')) || 0, v = Math.round(sub * vat) / 100;
      $('.lines-total', box).innerHTML = 'Subtotal <b>' + money(sub, 1) + '</b>' + (vat ? ' · VAT ' + vat + '% <b>' + money(v, 1) + '</b>' : ' · <span class="text-muted">no VAT</span>') + ' · Total <b>' + money(sub + v, 1) + '</b>';
    };
    box.addEventListener('input', calc);
    box.addEventListener('click', function (e) {
      if (e.target.closest('[data-add-line]')) { $('.lines-rows', box).insertAdjacentHTML('beforeend', lineRow({ d: '', q: 1, p: '' })); calc(); }
      var del = e.target.closest('[data-del-line]'); if (del) { if ($$('.line', box).length > 1) del.closest('.line').remove(); calc(); }
    });
    $('[data-pick]', box).addEventListener('change', function (e) {
      var p = PICKS[e.target.value]; if (!p) return;
      var empty = $$('.line', box).find(function (r) { return !$('[data-l=d]', r).value; });
      if (!empty) { $('.lines-rows', box).insertAdjacentHTML('beforeend', lineRow({ d: '', q: 1, p: '' })); empty = $$('.line', box).pop(); }
      $('[data-l=d]', empty).value = p[0].replace(' (from)', ''); $('[data-l=q]', empty).value = 1; $('[data-l=p]', empty).value = p[1]; e.target.value = ''; calc();
    });
    calc();
  }
  function readLines(root) { return $$('.line', root).map(function (r) { return { d: $('[data-l=d]', r).value.trim(), q: Number($('[data-l=q]', r).value) || 0, p: Number($('[data-l=p]', r).value) || 0 }; }).filter(function (l) { return l.d; }); }

  /** Opens the create/edit form for an entity. preset = values for a new record. Resolves with the saved record id. */
  function editForm(entity, record, preset) {
    var fields = F[entity]().map(function (f) { f.ent = entity; return f; }), data = Object.assign({}, preset || {}, record || {});
    var isNew = !record;
    if (entity === 'payments' && isNew && !data.Date) data.Date = today();
    var m = modal('<form class="ops-form" novalidate><div class="modal-head"><h2 class="modal-title">' + (isNew ? 'New ' : 'Edit ') + LABEL[entity] + (record ? ' <span class="ref">' + esc(record.id) + '</span>' : '') + '</h2><button type="button" class="icon-btn" data-close aria-label="Close">' + ic('close') + '</button></div>' +
      '<p class="form-error alert alert--error" hidden></p><div class="form-grid">' + fields.map(function (f) { return '<div class="form-group' + (f.full ? ' full' : '') + '"><label for="f-' + f.k + '">' + esc(f.l) + (f.req ? ' <i class="req">*</i>' : '') + '</label>' + inputFor(f, data[f.k]) + '</div>'; }).join('') +
      '</div><div class="modal-actions"><button type="button" class="btn btn--ghost" data-close>Cancel</button><button type="submit" class="btn btn--primary">' + (isNew ? 'Create ' + LABEL[entity] : 'Save changes') + '</button></div></form>', 'modal--lg');
    $$('select[data-ref]', m.el).forEach(function (sel) {
      refOptions(sel.getAttribute('data-ref')).then(function (opts) {
        var v = sel.getAttribute('data-val');
        sel.innerHTML = (sel.required ? '<option value="">Choose…</option>' : '<option value="">None</option>') + opts.map(function (o) { return '<option value="' + esc(o[0]) + '"' + (o[0] === v ? ' selected' : '') + '>' + esc(o[1]) + '</option>'; }).join('');
      });
    });
    wireLines(m.el);
    $$('.swatches', m.el).forEach(function (box) {
      var hid = $('input[type=hidden]', box), cust = $('[data-sw-custom]', box);
      var pick = function (c, btn) { hid.value = c; $$('.swatch', box).forEach(function (b) { var on = b === btn; b.classList.toggle('on', on); if (b.tagName === 'BUTTON') b.setAttribute('aria-checked', on); }); };
      box.addEventListener('click', function (e) { var b = e.target.closest('[data-sw]'); if (b) pick(b.getAttribute('data-sw'), b); });
      cust.addEventListener('input', function () { var lab = cust.parentNode; lab.style.setProperty('--tag', cust.value); pick(okColor(cust.value), lab); });
    });
    if (entity === 'subscriptions') {
      var plan = $('[name=Plan]', m.el);
      plan.addEventListener('change', function () {
        var p = S.lists.subPlans[plan.value]; if (!p) return;
        if (p[0]) $('[name=Monthly]', m.el).value = p[0];
        $('[name=Onboarding]', m.el).value = p[1] || '';
        var care = /Care|hosting/i.test(plan.value);
        $('[name=Kind]', m.el).value = /hosting/i.test(plan.value) ? 'Hosting' : care ? 'Care plan' : 'Lease-to-own (24 months)';
        $('[name=TermMonths]', m.el).value = care ? 0 : 24;
      });
      if (isNew && !data.Monthly) plan.dispatchEvent(new Event('change'));
    }
    return new Promise(function (res) {
      $('form', m.el).addEventListener('submit', function (e) {
        e.preventDefault();
        var out = record ? { id: record.id } : {};
        fields.forEach(function (f) { if (f.t === 'lines') out.Lines = readLines(m.el); else { var inp = $('[name="' + f.k + '"]', m.el); if (inp) out[f.k] = inp.value; } });
        Object.keys(preset || {}).forEach(function (k) { if (!(k in out)) out[k] = preset[k]; });
        var btn = $('button[type=submit]', m.el); btn.disabled = true;
        api('save', { entity: entity, data: out }).then(function (r) {
          invalidate(entity); S.names[r.id] = r.record.Name || r.record.Title || r.record.Plan || r.id;
          m.close(); toast((isNew ? 'Created ' : 'Saved ') + LABEL[entity] + ' ' + r.id); res(r.id);
        }).catch(function (x) { btn.disabled = false; var er = $('.form-error', m.el); er.textContent = x.message; er.hidden = false; er.scrollIntoView({ block: 'nearest' }); });
      });
    });
  }

  /* ---------------- generic list page ---------------- */
  var COLS = {
    requests: [['id', 'Ref', 'ref'], ['Name', 'From', function (r) { return '<b>' + esc(r.Name) + '</b><small>' + esc(r.Company || r.Email || r.Phone) + '</small>'; }], ['Package', 'Package', function (r) { return esc(r.Package) + '<small>' + esc(r.Option === 'Subscription' ? money(r.Monthly) + '/month' : money(r.OnceOff) + ' once-off') + '</small>'; }], ['Channel', 'Wants it by'], ['Status', 'Status', 'badge'], ['Owner', 'Handled by', 'staff'], ['Created', 'Received', function (r) { return date(r.Created) + '<small>' + ago(r.Created) + '</small>'; }]],
    leads: [['id', 'Ref', 'ref'], ['Name', 'Lead', function (r) { return '<b>' + esc(r.Name) + '</b>' + (r.Company ? '<small>' + esc(r.Company) + '</small>' : ''); }], ['Service', 'Service'], ['Source', 'Source'], ['Value', 'Value', 'money'], ['Stage', 'Stage', 'badge'], ['Owner', 'Owner', 'staff'], ['NextDate', 'Next action', function (r) { return r.NextDate ? '<span class="' + (r.NextDate < today() && ['Won', 'Lost'].indexOf(r.Stage) === -1 ? 'late' : '') + '">' + date(r.NextDate) + '</span><small>' + esc(r.NextAction) + '</small>' : ''; }]],
    clients: [['id', 'Ref', 'ref'], ['Name', 'Client', function (r) { return '<b>' + esc(r.Name) + '</b><small>' + esc(r.Industry) + '</small>'; }], ['ContactPerson', 'Contact', function (r) { return esc(r.ContactPerson) + '<small>' + esc(r.Email || r.Phone) + '</small>'; }], ['Status', 'Status', 'badge'], ['Owner', 'Owner', 'staff'], ['Created', 'Since', 'date']],
    projects: [['id', 'Ref', 'ref'], ['Name', 'Project', function (r) { return '<b>' + esc(r.Name) + '</b><small>' + esc(nm(r.ClientID)) + '</small>'; }], ['Stage', 'Stage', 'badge'], ['Health', 'Health', 'badge'], ['Progress', 'Progress', function (r) { return progress(r.Progress); }], ['Owner', 'Lead', 'staff'], ['Due', 'Due', 'date']],
    tasks: [['Title', 'Task', function (r) { return '<b>' + esc(r.Title) + '</b><small>' + esc(nm(r.ProjectID)) + '</small>'; }], ['Owner', 'Assigned to', 'staff'], ['Due', 'Due', function (r) { return r.Due ? '<span class="' + (r.Overdue ? 'late' : '') + '">' + date(r.Due) + '</span>' : ''; }], ['Priority', 'Priority', 'badge'], ['Status', 'Status', 'taskstatus']],
    systemDocs: [['Title', 'System', function (r) { return '<b>' + esc(r.Title) + '</b><small>' + esc(firstLine(r.Summary)) + '</small>'; }], ['Industry', 'Industry'], ['SystemID', 'Linked system', function (r) { return esc(nm(r.SystemID)); }], ['Version', 'Version'], ['Updated', 'Updated', 'date']],
    systems: [['Name', 'System', function (r) { return '<b>' + esc(r.Name) + '</b><small>' + esc(nm(r.ClientID)) + '</small>'; }], ['Type', 'Type'], ['Status', 'Status', 'badge'], ['Version', 'Version'], ['Health', 'Last check', function (r) { return health(r); }], ['LiveUrl', 'Link', function (r) { return ext(r.LiveUrl, 'Open'); }]],
    tickets: [['id', 'Ref', 'ref'], ['Subject', 'Subject', function (r) { return '<b>' + esc(r.Subject) + '</b><small>' + esc(nm(r.ClientID)) + (r.SystemID ? ' · ' + esc(nm(r.SystemID)) : '') + '</small>'; }], ['Priority', 'Priority', 'badge'], ['Status', 'Status', 'badge'], ['Owner', 'Assigned', 'staff'], ['Created', 'Logged', 'date']],
    quotes: [['id', 'Ref', 'ref'], ['Title', 'Quotation', function (r) { return '<b>' + esc(r.Title) + '</b><small>' + esc(nm(r.ClientID)) + '</small>'; }], ['Total', 'Total', 'money'], ['Status', 'Status', 'badge'], ['ValidUntil', 'Valid until', 'date'], ['Created', 'Created', 'date']],
    invoices: [['id', 'Ref', 'ref'], ['ClientID', 'Client', function (r) { return '<b>' + esc(nm(r.ClientID)) + '</b><small>' + esc(r.Kind) + (r.Period ? ' · ' + esc(r.Period) : '') + '</small>'; }], ['Total', 'Total', 'money'], ['Balance', 'Balance', 'money'], ['Shown', 'Status', 'badge'], ['Due', 'Due', 'date']],
    payments: [['id', 'Ref', 'ref'], ['InvoiceID', 'Invoice', function (r) { return link('invoices', r.InvoiceID, r.InvoiceID) + '<small>' + esc(nm(r.ClientID)) + '</small>'; }], ['Amount', 'Amount', 'money'], ['Date', 'Received', 'date'], ['Method', 'Method'], ['Reference', 'Reference'], ['Status', 'Status', 'badge']],
    subscriptions: [['id', 'Ref', 'ref'], ['Plan', 'Plan', function (r) { return '<b>' + esc(r.Plan) + '</b><small>' + esc(nm(r.ClientID)) + '</small>'; }], ['Monthly', 'Per month', 'money'], ['Kind', 'Type'], ['MonthsPaid', 'Paid', function (r) { return r.TermMonths ? esc(r.MonthsPaid) + ' of ' + esc(r.TermMonths) : esc(r.MonthsPaid) + ' months'; }], ['NextBilling', 'Next billing', 'date'], ['Status', 'Status', 'badge']],
  };
  var FILTERS = { requests: ['Status', 'Channel', 'Owner'], leads: ['Stage', 'Source', 'Owner'], clients: ['Status', 'Owner'], projects: ['Stage', 'Health', 'Owner'], tasks: ['Status', 'Priority', 'Owner'], systems: ['Status', 'Type'],
    tickets: ['Status', 'Priority', 'Owner'], quotes: ['Status'], invoices: ['Shown', 'Kind'], payments: ['Status', 'Method'], subscriptions: ['Status', 'Plan', 'Kind'] };
  /* Board view for every list: [field to group by, columns in order, can drag cards to change it] */
  var BOARD = {
    requests: ['Status', function () { return L('reqStatuses'); }, true],
    leads: ['Stage', function () { return L('leadStages'); }, true],
    clients: ['Status', function () { return L('clientStatuses'); }, true],
    projects: ['Stage', function () { return L('projectStages').filter(function (s) { return s !== 'Cancelled'; }); }, true],
    tasks: ['Status', function () { return L('taskStatuses'); }, true],
    systems: ['Status', function () { return L('systemStatuses'); }, true],
    tickets: ['Status', function () { return L('ticketStatuses'); }, true],
    quotes: ['Status', function () { return L('quoteStatuses'); }, false],
    invoices: ['Shown', function () { return ['Draft', 'Sent', 'Overdue', 'Part-paid', 'Paid', 'Cancelled']; }, false],
    payments: ['Status', function () { return ['Recorded', 'Verified', 'Rejected']; }, false],
    subscriptions: ['Status', function () { return L('subStatuses'); }, false],
  };
  var BOARD_DEFAULT = { requests: 1, leads: 0, projects: 1, tasks: 1, tickets: 1 };
  function boardPref(entity) { try { var v = localStorage.getItem('mtech-view-' + entity); if (v) return v === 'board'; } catch (e) { /* storage blocked */ } return !!BOARD_DEFAULT[entity]; }
  /* Calendar: which date each kind of record sits on ([start, end] spans several days). Timeline: projects only. */
  var CAL = { tasks: ['Due'], projects: ['Start', 'Due'], leads: ['NextDate'], requests: ['NextDate'], quotes: ['ValidUntil'], invoices: ['Due'], payments: ['Date'] };
  function viewPref(entity) {
    var v = ''; try { v = localStorage.getItem('mtech-view-' + entity) || ''; } catch (e) { /* storage blocked */ }
    if (v === 'cal' && CAL[entity]) return 'cal'; if (v === 'time' && entity === 'projects') return 'time';
    return BOARD[entity] && boardPref(entity) ? 'board' : 'table';
  }
  function fdate(d) { return d instanceof Date ? d.getDate() + ' ' + MON[d.getMonth()] + ' ' + d.getFullYear() : date(d); }
  function ymd(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function dayOf(v) { if (!v) return null; var d = new Date(v); if (isNaN(d)) return null; return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
  function calItems(entity, rows) {
    var keys = CAL[entity], out = [];
    rows.forEach(function (r) {
      var a = dayOf(r[keys[0]]), b = keys[1] ? dayOf(r[keys[1]]) : null;
      if (!a && b) a = b; if (!a) return; if (!b || b < a) b = a;
      var span = Math.round((b - a) / 864e5); if (span > 120) { b = a; span = 0; }
      out.push({ r: r, a: a, b: b, tag: tagOf(entity, r)[0], title: cardTitle(entity, r), done: /^(Done|Paid|Completed|Cancelled|Accepted|Declined|Won|Lost)$/.test(r.Status || r.Stage || r.Shown || '') });
    });
    return out;
  }
  function calendar(entity, rows, st) {
    var items = calItems(entity, rows), now = new Date(), today = ymd(now);
    var m = st.month || new Date(now.getFullYear(), now.getMonth(), 1), first = new Date(m.getFullYear(), m.getMonth(), 1);
    var start = new Date(first); start.setDate(1 - ((first.getDay() + 6) % 7));
    var undated = rows.length - items.length, cells = '';
    for (var i = 0; i < 42; i++) {
      var d = new Date(start); d.setDate(start.getDate() + i); var key = ymd(d);
      var here = items.filter(function (it) { return d >= it.a && d <= it.b; });
      var late = function (it) { return !it.done && it.b < dayOf(now) && entity !== 'payments'; };
      cells += '<div class="cal-day' + (d.getMonth() !== m.getMonth() ? ' cal-day--out' : '') + (key === today ? ' cal-day--today' : '') + ((d.getDay() + 6) % 7 > 4 ? ' cal-day--wkend' : '') + '"><span class="cal-num">' + d.getDate() + '</span>' +
        here.slice(0, st.openDay === key ? 99 : 4).map(function (it) { return '<a class="cal-item' + (it.tag ? ' tagged' : '') + (it.done ? ' cal-item--done' : '') + (late(it) ? ' cal-item--late' : '') + '"' + tagStyle(it.tag) + ' href="#/' + entity + '/' + encodeURIComponent(it.r.id) + '" title="' + esc(it.title + (it.a < it.b ? ' (' + fdate(it.a) + ' to ' + fdate(it.b) + ')' : '')) + '">' + esc(it.title) + '</a>'; }).join('') +
        (here.length > 4 && st.openDay !== key ? '<button type="button" class="cal-more" data-calday="' + key + '">+' + (here.length - 4) + ' more</button>' : '') + '</div>';
    }
    var title = m.toLocaleDateString('en-ZA', { month: 'long', year: 'numeric' });
    var inMonth = items.filter(function (it) { return it.b >= first && it.a < new Date(m.getFullYear(), m.getMonth() + 1, 1); }).length;
    return '<div class="cal"><div class="cal-head"><div class="cal-nav"><button type="button" class="btn btn--ghost btn--sm" data-calmove="-1" aria-label="Previous month">‹</button><h3>' + esc(title) + '</h3><button type="button" class="btn btn--ghost btn--sm" data-calmove="1" aria-label="Next month">›</button><button type="button" class="btn btn--ghost btn--sm" data-calmove="0">Today</button></div>' +
      '<span class="text-muted">' + inMonth + ' this month' + (undated ? ' · ' + undated + ' without a ' + CAL[entity].map(function (k) { return k === 'NextDate' ? 'next action date' : k === 'ValidUntil' ? 'valid-until date' : k.toLowerCase() + ' date'; }).join(' or ') : '') + '</span></div>' +
      '<div class="cal-grid" role="grid">' + ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(function (w) { return '<div class="cal-wd">' + w + '</div>'; }).join('') + cells + '</div></div>';
  }
  /* Timeline: one bar per project from start to due date, across the months */
  function timeline(rows, st) {
    var items = calItems('projects', rows).filter(function (it) { return it.r.Start || it.r.Due; });
    var undated = rows.length - items.length;
    if (!items.length) return '<div class="empty">No projects have a start or due date yet. Add them under Edit to see the timeline.</div>';
    var min = items.reduce(function (x, it) { return it.a < x ? it.a : x; }, items[0].a), max = items.reduce(function (x, it) { return it.b > x ? it.b : x; }, items[0].b);
    var now = dayOf(new Date());
    var from = new Date(Math.min(min, now)); from = new Date(from.getFullYear(), from.getMonth(), 1);
    var to = new Date(Math.max(max, now)); to = new Date(to.getFullYear(), to.getMonth() + 1, 1);
    var total = (to - from) / 864e5, pct = function (d) { return Math.max(0, Math.min(100, (d - from) / 864e5 / total * 100)); };
    var months = '', mm = new Date(from);
    while (mm < to) { var nx = new Date(mm.getFullYear(), mm.getMonth() + 1, 1); months += '<span style="left:' + pct(mm) + '%;width:' + (pct(nx) - pct(mm)) + '%">' + mm.toLocaleDateString('en-ZA', { month: 'short' }) + (mm.getMonth() === 0 || mm.getTime() === from.getTime() ? ' ' + mm.getFullYear() : '') + '</span>'; mm = nx; }
    items.sort(function (x, y) { return x.a - y.a; });
    return '<div class="tl"><div class="tl-scale"><div class="tl-label"></div><div class="tl-track tl-months">' + months + '</div></div>' +
      items.map(function (it) {
        var l = pct(it.a), w = Math.max(1.2, pct(new Date(it.b.getTime() + 864e5)) - l), prog = Math.max(0, Math.min(100, Number(it.r.Progress) || 0));
        var late = !it.done && it.r.Due && it.b < now && !/Completed|Support/.test(it.r.Stage || '');
        return '<div class="tl-row"><a class="tl-label" href="#/projects/' + encodeURIComponent(it.r.id) + '">' + tagDot(it.tag) + '<b>' + esc(it.title) + '</b><small>' + esc(it.r.Stage || '') + (it.r.ClientID ? ' · ' + esc(nm(it.r.ClientID)) : '') + '</small></a>' +
          '<div class="tl-track"><a class="tl-bar' + (it.tag ? ' tagged' : '') + (late ? ' tl-bar--late' : '') + '" style="left:' + l + '%;width:' + w + '%' + (it.tag ? ';--tag:' + it.tag : '') + '" href="#/projects/' + encodeURIComponent(it.r.id) + '" title="' + esc(it.title + ': ' + fdate(it.a) + ' to ' + fdate(it.b) + ', ' + prog + '% done') + '"><i style="width:' + prog + '%"></i><span>' + prog + '%</span></a></div></div>';
      }).join('') +
      '<div class="tl-now" style="left:calc(var(--tl-label) + (100% - var(--tl-label)) * ' + (pct(now) / 100) + ')"><span>Today</span></div></div>' +
      (undated ? '<p class="text-muted tl-note">' + undated + ' project' + (undated === 1 ? '' : 's') + ' without dates ' + (undated === 1 ? 'is' : 'are') + ' not shown.</p>' : '');
  }
  function progress(p) { p = Number(p) || 0; return '<span class="prog"><i style="width:' + Math.min(100, p) + '%"></i></span><small>' + p + '%</small>'; }
  function health(r) { if (!r.LastChecked) return '<span class="text-muted">Not checked</span>'; return '<span class="dot dot--' + (r.Health === 'Up' ? 'up' : 'down') + '"></span>' + esc(r.Health) + ' <small>' + ago(r.LastChecked) + '</small>'; }
  function cell(c, r) {
    var v = r[c[0]], t = c[2];
    if (typeof t === 'function') return t(r);
    if (t === 'ref') return '<span class="ref">' + esc(v) + '</span>';
    if (t === 'money') return money(v);
    if (t === 'badge') return badge(v);
    if (t === 'date') return date(v);
    if (t === 'staff') return v ? '<span class="cell-person"><span class="avatar">' + initials(nm(v)) + '</span>' + esc(nm(v).split(' ')[0]) + '</span>' : '<span class="text-muted">–</span>';
    if (t === 'taskstatus') return r._canEdit ? '<select class="form-control form-control--sm" data-task-status="' + esc(r.id) + '">' + L('taskStatuses').map(function (s) { return '<option' + (s === v ? ' selected' : '') + '>' + s + '</option>'; }).join('') + '</select>' : badge(v);
    return esc(v);
  }
  function table(entity, rows, opts) {
    opts = opts || {};
    var cols = opts.cols || COLS[entity];
    if (!rows.length) return '<div class="empty">' + ic('folder') + '<p>' + esc(opts.empty || 'Nothing here yet.') + '</p></div>';
    return '<div class="table-scroll"><table class="data-table"><thead><tr>' + cols.map(function (c) { return '<th' + (c[2] === 'money' ? ' class="num"' : '') + '>' + c[1] + '</th>'; }).join('') + '</tr></thead><tbody>' +
      rows.map(function (r) { var tg = tagOf(entity, r); return '<tr data-href="#/' + entity + '/' + encodeURIComponent(r.id) + '" tabindex="0"' + (tg[0] ? ' class="tagged"' + tagStyle(tg[0]) : '') + '>' + cols.map(function (c, i) { return '<td' + (c[2] === 'money' ? ' class="num"' : '') + '>' + (i === 0 ? tagDot(tg[0], tg[1]) : '') + cell(c, r) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
  }
  function listPage(entity, extra) {
    extra = extra || {};
    setTitle(TITLE[entity]);
    var st = (S.listState[entity] = S.listState[entity] || { q: '', f: {}, view: viewPref(entity) }); if (!st.view) st.view = viewPref(entity); st.board = st.view === 'board';
    return api('list', { entity: entity }).then(function (d) {
      mergeRefs(d);
      var rows = d.rows.map(function (r) { r._canEdit = d.canEdit; return r; });
      if (extra.prefilter) rows = rows.filter(extra.prefilter);
      var fl = FILTERS[entity] || [];
      var opts = {}; fl.forEach(function (k) { opts[k] = Array.from(new Set(rows.map(function (r) { return r[k]; }).filter(Boolean))).sort(); });
      var canNew = entity !== 'payments' && entity !== 'invoices' ? d.canEdit : can('invoices.edit');
      view.innerHTML = '<div class="page-intro"><div><h1>' + TITLE[entity] + '</h1><p>' + esc(extra.intro || '') + '</p></div><div class="toolbar-right">' + (extra.buttons || '') +
        (BOARD[entity] || CAL[entity] ? '<div class="seg view-seg">' + [['table', 'List', 1], ['board', 'Board', BOARD[entity]], ['cal', 'Calendar', CAL[entity]], ['time', 'Timeline', entity === 'projects']].filter(function (v) { return v[2]; }).map(function (v) { return '<button class="seg-btn' + (st.view === v[0] ? ' on' : '') + '" data-view="' + v[0] + '">' + v[1] + '</button>'; }).join('') + '</div>' : '') +
        '<button class="btn btn--ghost btn--sm" data-export>' + ic('file') + ' Export CSV</button>' + (canNew && entity !== 'payments' ? '<button class="btn btn--primary btn--sm" data-new>+ New ' + LABEL[entity] + '</button>' : '') + '</div></div>' +
        (extra.top || '') +
        (entity === 'projects' && d.canEdit && rows.some(function (r) { return !okColor(r.Color); }) ? '<div class="alert alert--info color-hint">' + ic('info') + '<span><b>' + rows.filter(function (r) { return !okColor(r.Color); }).length + ' project(s) have no colour yet.</b> Give each one its own colour so its tasks, systems, tickets and invoices are easy to spot. You can change any colour later under Edit.</span><button class="btn btn--primary btn--sm" data-autocolor>Give each project a colour</button></div>' : '') +
        '<section class="card"><div class="toolbar list-toolbar"><div class="toolbar-left"><input type="search" class="form-control" data-q placeholder="Filter ' + TITLE[entity].toLowerCase() + '" value="' + esc(st.q) + '" />' +
        fl.map(function (k) { return '<select class="form-control" data-f="' + k + '"><option value="">' + ({ Shown: 'Status', Owner: 'Owner' }[k] || k.replace(/([a-z])([A-Z])/g, '$1 $2')) + ': all</option>' + opts[k].map(function (o) { return '<option value="' + esc(o) + '"' + (st.f[k] === o ? ' selected' : '') + '>' + esc(k === 'Owner' ? nm(o) : o) + '</option>'; }).join('') + '</select>'; }).join('') +
        '</div><span class="text-muted" data-count-label></span></div><div class="tag-key" data-tagkey hidden></div><div data-list></div></section>';
      var draw = function () {
        var q = st.q.toLowerCase();
        var shown = rows.filter(function (r) {
          if (q && JSON.stringify(r).toLowerCase().indexOf(q) === -1 && nm(r.ClientID).toLowerCase().indexOf(q) === -1) return false;
          if (st.tag && tagOf(entity, r)[0] !== st.tag) return false;
          return Object.keys(st.f).every(function (k) { return !st.f[k] || String(r[k]) === st.f[k]; });
        });
        // colour key: one chip per colour in this list; click to show only that colour
        var keys = {}; rows.forEach(function (r) { var tg = tagOf(entity, r); if (tg[0]) { keys[tg[0]] = keys[tg[0]] || { n: 0, names: {} }; keys[tg[0]].n++; if (tg[1]) keys[tg[0]].names[tg[1]] = 1; } });
        var kl = Object.keys(keys), kb = $('[data-tagkey]');
        if (st.tag && !keys[st.tag]) st.tag = '';
        kb.hidden = !kl.length;
        kb.innerHTML = kl.length ? '<span class="tag-key-label">Colours</span>' + kl.map(function (c) { var names = Object.keys(keys[c].names); return '<button type="button" class="tag-chip' + (st.tag === c ? ' on' : '') + '" data-tag="' + c + '"' + tagStyle(c) + ' aria-pressed="' + (st.tag === c) + '">' + esc(names.slice(0, 2).join(', ') + (names.length > 2 ? ' +' + (names.length - 2) : '') || 'Tagged') + ' <small>' + keys[c].n + '</small></button>'; }).join('') + (st.tag ? '<button type="button" class="btn btn--ghost btn--sm" data-tag="">Show all</button>' : '') : '';
        $('[data-count-label]').textContent = shown.length + ' of ' + rows.length;
        $('[data-list]').innerHTML = st.view === 'board' && BOARD[entity] ? board(entity, shown) : st.view === 'cal' && CAL[entity] ? calendar(entity, shown, st) : st.view === 'time' && entity === 'projects' ? timeline(shown, st) : table(entity, shown, { empty: rows.length ? 'Nothing matches the filter.' : 'No ' + TITLE[entity].toLowerCase() + ' yet.' });
        S.lastRows = shown;
      };
      draw();
      // drag a card to another column to change its status (desktop)
      if (BOARD[entity] && BOARD[entity][2] && d.canEdit) {
        var dragId = null;
        view.addEventListener('dragstart', function (e) { var c = e.target.closest('.board-card'); if (!c) return; dragId = c.getAttribute('data-id'); c.classList.add('dragging'); e.dataTransfer.effectAllowed = 'move'; try { e.dataTransfer.setData('text/plain', dragId); } catch (x) { /* old browsers */ } });
        view.addEventListener('dragend', function (e) { var c = e.target.closest('.board-card'); if (c) c.classList.remove('dragging'); $$('.board-col.drop').forEach(function (x) { x.classList.remove('drop'); }); });
        view.addEventListener('dragover', function (e) { var col = e.target.closest('.board-col'); if (!col || !dragId) return; e.preventDefault(); $$('.board-col.drop').forEach(function (x) { if (x !== col) x.classList.remove('drop'); }); col.classList.add('drop'); });
        view.addEventListener('drop', function (e) {
          var col = e.target.closest('.board-col'); if (!col || !dragId) return; e.preventDefault();
          var to = col.getAttribute('data-group'), key = BOARD[entity][0], r = rows.find(function (x) { return x.id === dragId; }); dragId = null;
          col.classList.remove('drop');
          if (!r || r[key] === to) return;
          var from = r[key], data = { id: r.id }; data[key] = to; r[key] = to; draw();
          api('save', { entity: entity, data: data }).then(function () { invalidate(entity); toast(esc(r.Name || r.Title || r.Subject || r.id) + ' moved to ' + to); })
            .catch(function (err) { r[key] = from; draw(); fail(err); });
        });
      }
      view.addEventListener('input', function (e) { if (e.target.matches('[data-q]')) { st.q = e.target.value; draw(); } });
      view.addEventListener('change', function (e) {
        if (e.target.matches('[data-f]')) { st.f[e.target.getAttribute('data-f')] = e.target.value; draw(); }
        var ts = e.target.closest('[data-task-status]');
        if (ts) { api('save', { entity: 'tasks', data: { id: ts.getAttribute('data-task-status'), Status: ts.value } }).then(function () { toast('Task updated'); var r = rows.find(function (x) { return x.id === ts.getAttribute('data-task-status'); }); if (r) r.Status = ts.value; }).catch(fail); }
      });
      view.addEventListener('click', function (e) {
        if (e.target.closest('[data-new]')) editForm(entity, null, extra.preset).then(function (id) { go('#/' + entity + '/' + id); });
        var ac = e.target.closest('[data-autocolor]');
        if (ac) {
          ac.disabled = true; ac.textContent = 'Colouring…';
          var used = rows.map(function (r) { return okColor(r.Color); }).filter(Boolean), free = ['#2563eb', '#ea580c', '#16a34a', '#db2777', '#0d9488', '#d97706', '#7c3aed', '#dc2626', '#0891b2', '#65a30d', '#c026d3', '#4f46e5', '#475569', '#92400e'].filter(function (c) { return used.indexOf(c) === -1; });
          if (!free.length) free = SWATCHES.map(function (w) { return w[0]; }); // all used: reuse
          var todo = rows.filter(function (r) { return !okColor(r.Color); });
          todo.reduce(function (pr, r, i) { return pr.then(function () { return api('save', { entity: 'projects', data: { id: r.id, Color: free[i % free.length] } }); }); }, Promise.resolve())
            .then(function () { invalidate('projects'); toast(todo.length + ' project(s) coloured'); rerender(); })
            .catch(function (x) { ac.disabled = false; ac.textContent = 'Give each project a colour'; fail(x); });
          return;
        }
        var tb = e.target.closest('[data-tag]'); if (tb) { var tc = tb.getAttribute('data-tag'); st.tag = st.tag === tc ? '' : tc; draw(); return; }
        var cm = e.target.closest('[data-calmove]'); if (cm) { var dlt = +cm.getAttribute('data-calmove'), base = st.month || new Date(new Date().getFullYear(), new Date().getMonth(), 1); st.month = dlt ? new Date(base.getFullYear(), base.getMonth() + dlt, 1) : null; draw(); return; }
        var cd = e.target.closest('[data-calday]'); if (cd) { st.openDay = cd.getAttribute('data-calday'); draw(); return; }
        var vb = e.target.closest('[data-view]'); if (vb) { st.view = vb.getAttribute('data-view'); st.board = st.view === 'board'; try { localStorage.setItem('mtech-view-' + entity, st.view === 'table' ? 'list' : st.view); } catch (x) { /* storage blocked */ } $$('[data-view]').forEach(function (b) { b.classList.toggle('on', b === vb); }); draw(); }
        if (e.target.closest('[data-export]')) {
          var cols = Object.keys(rows[0] || {}).filter(function (k) { return k[0] !== '_' && k !== 'Lines' && k !== 'id'; });
          download(entity + '-' + today() + '.csv', csv([cols].concat(S.lastRows.map(function (r) { return cols.map(function (k) { return r[k]; }); }))));
        }
      });
      if (extra.after) extra.after(rows, d);
    });
  }
  function cardTitle(entity, r) { return r.Name || r.Title || r.Subject || r.Plan || (entity === 'payments' ? money(r.Amount) + ' payment' : '') || r.id; }
  function cardSub(entity, r) {
    if (entity === 'leads') return r.Company || r.Service;
    if (entity === 'requests') return (r.Company || r.Email || r.Phone || '') + (r.Package ? ' · ' + r.Package : '');
    if (entity === 'clients') return r.Industry || r.ContactPerson;
    if (entity === 'tasks') return r.ProjectID ? nm(r.ProjectID) : '';
    if (entity === 'systems') return r.Type || nm(r.ClientID);
    if (entity === 'payments') return r.InvoiceID + (r.Method ? ' · ' + r.Method : '');
    return nm(r.ClientID);
  }
  function cardMeta(entity, r) {
    var out = [];
    var amt = entity === 'requests' ? (r.Option === 'Subscription' ? r.Monthly : r.OnceOff) : (r.Value || r.Total || r.Amount || r.Monthly);
    if (amt) out.push('<b>' + money(amt) + (entity === 'subscriptions' || (entity === 'requests' && r.Option === 'Subscription') ? '/mo' : '') + '</b>');
    if (r.Priority && r.Priority !== 'Normal') out.push(badge(r.Priority));
    if (entity === 'systems' && r.Health) out.push(badge(r.Health));
    var due = r.Due || r.NextDate || r.ValidUntil || r.Date;
    if (due) out.push('<span>' + ic('calendar', 'ic-xs') + date(due) + '</span>');
    if (r.Owner) out.push('<span class="avatar avatar--xs" title="' + esc(nm(r.Owner)) + '">' + esc(initials(nm(r.Owner))) + '</span>');
    return '<span class="board-meta">' + out.join('') + '</span>';
  }
  function board(entity, rows) {
    var cfg = BOARD[entity], key = cfg[0], groups = cfg[1]().slice(), drag = cfg[2] && rows.length && rows[0]._canEdit;
    rows.forEach(function (r) { if (r[key] && groups.indexOf(r[key]) === -1) groups.push(r[key]); });
    return '<div class="board' + (drag ? ' board--drag' : '') + '">' + groups.map(function (g) {
      var items = rows.filter(function (r) { return r[key] === g; });
      var sum = items.reduce(function (s, r) { return s + (Number(r.Value || r.Total || r.Amount || 0) || 0); }, 0);
      return '<div class="board-col" data-group="' + esc(g) + '"><div class="board-head"><b>' + esc(g) + '</b><span>' + items.length + (sum ? ' · ' + moneyShort(sum) : '') + '</span></div>' +
        items.map(function (r) {
          var tg = tagOf(entity, r);
          return '<a class="board-card' + (tg[0] ? ' tagged' : '') + '"' + tagStyle(tg[0]) + ' data-id="' + esc(r.id) + '"' + (drag ? ' draggable="true"' : '') + ' href="#/' + entity + '/' + encodeURIComponent(r.id) + '"><span class="board-top"><span class="board-id">' + esc(r.id) + '</span>' + (tg[0] && tg[1] && tg[1] !== cardTitle(entity, r) ? '<span class="board-tag">' + esc(tg[1]) + '</span>' : '') + '</span><b>' + esc(cardTitle(entity, r)) + '</b><small>' + esc(cardSub(entity, r) || '') + '</small>' +
            (entity === 'projects' ? progress(r.Progress) + '<span class="board-meta">' + badge(r.Health) + (r.Due ? '<span>' + ic('calendar', 'ic-xs') + date(r.Due) + '</span>' : '') + '</span>' : cardMeta(entity, r)) + '</a>';
        }).join('') + (items.length ? '' : '<p class="board-empty">' + (drag ? 'Drop here' : 'None') + '</p>') + '</div>';
    }).join('') + '</div>';
  }

  /* ---------------- generic detail page ---------------- */
  function fieldValue(f, r) {
    var v = r[f.k];
    if (v === '' || v == null || (Array.isArray(v) && !v.length)) return '<span class="text-muted">–</span>';
    switch (f.t) {
      case 'money': return money(v);
      case 'date': return date(v);
      case 'staff': return esc(nm(v));
      case 'ref': return link(f.ref, v);
      case 'url': return ext(v);
      case 'email': return '<a href="mailto:' + esc(v) + '">' + esc(v) + '</a>';
      case 'tel': return '<a href="tel:' + esc(String(v).replace(/\s/g, '')) + '">' + esc(v) + '</a>';
      case 'select': return badge(v);
      case 'pct': return progress(v);
      case 'color': return okColor(v) ? '<span class="tag-chip"' + tagStyle(okColor(v)) + '>' + esc((SWATCHES.find(function (w) { return w[0] === okColor(v); }) || [0, okColor(v)])[1]) + '</span>' : '<span class="text-muted">–</span>';
      case 'textarea': return '<span class="pre">' + esc(v) + '</span>';
    }
    return esc(v);
  }
  var RELATED_LABEL = { requests: 'Website requests', leads: 'Leads', projects: 'Projects', systems: 'Systems', tickets: 'Support tickets', quotes: 'Quotations', invoices: 'Invoices', subscriptions: 'Subscriptions', payments: 'Payments', tasks: 'Tasks' };
  function detailPage(entity, id) {
    return api('get', { entity: entity, id: id }).then(function (d) {
      mergeRefs(d);
      var r = d.record;
      var title = r.Name || r.Title || r.Subject || (entity === 'invoices' ? 'Invoice ' + r.id : entity === 'payments' ? 'Payment ' + r.id : r.Plan) || r.id;
      setTitle(title);
      var fields = F[entity]().filter(function (f) { return f.t !== 'lines' && ['Name', 'Title', 'Subject'].indexOf(f.k) === -1; });
      var hook = DETAIL[entity] ? DETAIL[entity](r, d) : {};
      var status = r.Shown || r.Stage || r.Status;
      view.innerHTML = '<a class="back" href="#/' + entity + '">' + ic('arrow', 'flip') + ' ' + TITLE[entity] + '</a>' +
        '<div class="detail-header"><div><span class="ref">' + esc(r.id) + '</span><h1 class="detail-title">' + (function () { var tg = tagOf(entity, r); return tg[0] ? '<span class="tag-chip tag-chip--head"' + tagStyle(tg[0]) + ' title="Colour">' + esc(tg[1] || '') + '</span>' : ''; })() + esc(title) + '</h1><div class="detail-badges">' + badge(status) + (r.Health && entity === 'projects' ? badge(r.Health) : '') + (r.Priority ? badge(r.Priority) : '') + (r.Demo === 'yes' ? '<span class="badge badge--violet">Demo record</span>' : '') + '</div></div>' +
        '<div class="detail-actions">' + (hook.actions || '') + (d.canEdit && !hook.noEdit ? '<button class="btn btn--primary btn--sm" data-edit>' + 'Edit' + '</button>' : '') + (can('data.erase') ? '<button class="btn btn--ghost btn--sm danger" data-delete>Delete</button>' : '') + '</div></div>' +
        (hook.top || '') +
        '<div class="detail-grid"><div class="detail-main">' + (hook.main || '') +
        '<section class="card"><div class="card-header"><h2 class="card-title">Details</h2></div><div class="detail-fields">' + fields.map(function (f) { return '<div class="' + (f.full ? 'full' : '') + '"><div class="detail-field-label">' + esc(f.l) + '</div><div class="detail-field-value">' + fieldValue(f, r) + '</div></div>'; }).join('') + '</div></section>' +
        Object.keys(d.related || {}).filter(function (k) { return !(hook.skipRelated || []).includes(k) && !(PROFILE && PROFILE.hide.indexOf(k) !== -1); }).map(function (k) {
          var rows = d.related[k];
          var add = hook.add && hook.add[k] ? '<button class="btn btn--ghost btn--sm" data-add="' + k + '">+ Add</button>' : '';
          if (!rows.length) return '<section class="card card--empty"><div class="card-header"><h2 class="card-title">' + RELATED_LABEL[k] + ' <span class="count-pill">0</span></h2><span class="text-muted">None yet</span>' + add + '</div></section>';
          return '<section class="card"><div class="card-header"><h2 class="card-title">' + RELATED_LABEL[k] + ' <span class="count-pill">' + rows.length + '</span></h2>' + add + '</div>' + table(k, rows.map(function (x) { x._canEdit = false; return x; }), { empty: 'None yet.' }) + '</section>';
        }).join('') +
        '</div><div class="detail-sidebar">' + (hook.side || '') +
        '<section class="card"><div class="card-header"><h2 class="card-title">History</h2></div><ul class="timeline-list">' +
        (d.activity.length ? d.activity.map(function (a) { return '<li><b>' + esc(prettyAction(a.action)) + '</b><small>' + esc(a.actor) + ' · ' + ago(a.time) + '</small>' + (a.details ? '<span>' + esc(a.details) + '</span>' : '') + '</li>'; }).join('') : '<li class="text-muted">No changes recorded yet.</li>') +
        '</ul><p class="card-sub">Created ' + date(r.Created) + (r.Updated ? ' · updated ' + ago(r.Updated) : '') + '</p></section></div></div>';
      view.addEventListener('click', function (e) {
        if (e.target.closest('[data-edit]')) editForm(entity, r).then(rerender);
        if (e.target.closest('[data-delete]')) confirmBox('Delete ' + LABEL[entity] + ' ' + r.id + '? This cannot be undone.', 'Delete').then(function (yes) { if (yes) api('remove', { entity: entity, id: r.id }).then(function () { invalidate(entity); toast('Deleted ' + r.id); go('#/' + entity); }).catch(fail); });
        var add = e.target.closest('[data-add]'); if (add && hook.add) { var k = add.getAttribute('data-add'); editForm(k, null, hook.add[k]).then(rerender); }
        if (hook.click) hook.click(e, r, d);
      });
      if (hook.after) hook.after();
    });
  }
  var SING = { requests: 'request', leads: 'lead', clients: 'client', projects: 'project', tasks: 'task', systems: 'system', systemdocs: 'system document', tickets: 'ticket', quotes: 'quotation', invoices: 'invoice', payments: 'payment', subscriptions: 'subscription' };
  function prettyAction(a) { var m = /^([a-z]+)_(created|updated|deleted)$/.exec(a); if (m && SING[m[1]]) return m[2][0].toUpperCase() + m[2].slice(1) + ' ' + SING[m[1]]; return String(a).replace(/_/g, ' ').replace(/^(\w)/, function (c) { return c.toUpperCase(); }); }

  /* Project files: Google Drive folder per project (Images, Documents) */
  var UPLOAD_OK = /\.(png|jpe?g|gif|webp|svg|heic|bmp|tiff?|ico|pdf|docx?|xlsx?|pptx?|csv|txt|rtf|odt|ods|odp|md|zip|ai|psd|eps|indd|mp4|mov|mp3|wav)$/i, UPLOAD_MAX = 10 * 1024 * 1024;
  function fsize(n) { n = Number(n) || 0; return n >= 1048576 ? (n / 1048576).toFixed(1) + ' MB' : n >= 1024 ? Math.round(n / 1024) + ' KB' : n + ' B'; }
  function extOf(n) { var m = /\.([a-z0-9]+)$/i.exec(n || ''); return m ? m[1].toUpperCase() : 'FILE'; }
  /* a sensible first guess for what a file is, from its name and type; the person can change it */
  function guessCategory(f) {
    var n = (f.name || '').toLowerCase(), img = /^image\//.test(f.type || '') || /\.(png|jpe?g|gif|webp|svg|heic|bmp|tiff?|ico)$/.test(n);
    var rules = [[/logo/, 'Logo'], [/brand.?guide|style.?guide|\bcig\b/, 'Brand guide'], [/colou?rs?|fonts?|palette/, 'Brand colours and fonts'], [/mock.?up/, 'Mock-up'], [/design|blueprint|layout|wireframe/, 'Website design'],
      [/screen.?shot|screen ?cap/, 'Screenshot'], [/team|staff/, 'Team photo'], [/product/, 'Product'], [/profile/, 'Company profile'], [/portfolio/, 'Portfolio'],
      [/certificate|cipc|registration|bbbee|b-bbee|tax.?clearance|vat/, 'Registration and certificates'], [/price.?list|pricing|menu/, 'Price list'], [/content|copy|wording|text/, 'Website content'],
      [/brief|requirement|spec/, 'Brief and requirements'], [/agreement|contract|\bsla\b|signed/, 'Agreement'], [/quot/, 'Quotation'], [/invoice|\binv\b/, 'Invoice'], [/proof|\bpop\b|payment/, 'Proof of payment'],
      [/privacy|popia/, 'Privacy policy'], [/terms|t&c|t ?and ?c/, 'Terms and conditions'], [/polic/, 'Policy']];
    for (var k = 0; k < rules.length; k++) if (rules[k][0].test(n)) return rules[k][1];
    return img ? 'Photo' : 'Other';
  }
  function categorySelect(cats, val, attrs) {
    var groups = []; cats.forEach(function (c) { var g = groups.filter(function (x) { return x.g === c.g; })[0]; if (!g) groups.push(g = { g: c.g, list: [] }); g.list.push(c.k); });
    return '<select class="form-control" ' + attrs + '>' + groups.map(function (g) { return '<optgroup label="' + esc(g.g) + '">' + g.list.map(function (k) { return '<option' + (k === val ? ' selected' : '') + '>' + esc(k) + '</option>'; }).join('') + '</optgroup>'; }).join('') + '</select>';
  }
  /* the name Drive will give it, shown before uploading (the backend makes the final call) */
  function previewName(cat, note, original, taken) {
    var ext = (/\.[a-z0-9]+$/i.exec(original) || [''])[0].toLowerCase(), own = original.replace(/\.[a-z0-9]+$/i, '');
    note = String(note || '').replace(/[\\/:*?"<>|]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 80);
    var base = cat === 'Other' ? (note || own) : cat + (note ? ' - ' + note : ''), name = base + ext, n = 2;
    while (taken[name.toLowerCase()]) name = base + ' ' + (n++) + ext;
    return name;
  }
  /* Client portal link: copy, WhatsApp, email, renew, switch off. ask = list of files still needed (optional). */
  function portalShare(clientId, opt) {
    opt = opt || {};
    Promise.all([api('portalLink', { clientId: clientId, projectId: opt.projectId || '' }), api('get', { entity: 'clients', id: clientId }).catch(function () { return null; })]).then(function (res) {
      var x = res[0], c = (res[1] && res[1].record) || {}, first = String(c.ContactPerson || '').split(' ')[0] || 'there', company = (S.settings && S.settings.company_name) || 'M-Tech Business Solutions';
      var msg = opt.ask && opt.ask.length
        ? 'Hi ' + first + ', to keep ' + (opt.projectName || 'your project') + ' moving we still need: ' + opt.ask.join(', ') + '. You can send them here (no password needed): ' + x.url + '\nThank you! ' + company
        : 'Hi ' + first + ', here is your private client portal with ' + company + '. You can see your project progress, send us files, view quotations and invoices, and ask for support: ' + x.url;
      var phone = String(c.Phone || '').replace(/\D/g, '').replace(/^0/, '27');
      var m = modal('<h2 class="modal-title">' + (opt.ask ? 'Ask ' + esc(c.Name || 'the client') + ' for files' : 'Client portal for ' + esc(c.Name || clientId)) + '</h2>' +
        '<p class="text-muted modal-sub">Private link, no password. Works until <b>' + date(x.until) + '</b>. The client only sees their own projects, files, quotations, invoices and support requests.</p>' +
        '<label class="form-label" for="pl-msg">Message</label><textarea class="form-control" id="pl-msg" rows="5">' + esc(msg) + '</textarea>' +
        '<div class="share-row"><input class="form-control" id="pl-link" readonly value="' + esc(x.url) + '" aria-label="Portal link" /><button class="btn btn--ghost" id="pl-copy">Copy link</button></div>' +
        '<div class="modal-actions modal-actions--split"><span><button class="btn btn--ghost btn--sm" id="pl-renew" title="Makes a new link; the old one stops working">New link</button> <button class="btn btn--ghost btn--sm btn--danger-text" id="pl-off">Switch off</button></span>' +
        '<span><a class="btn btn--ghost" id="pl-mail" href="#">Email</a> <a class="btn btn--primary" id="pl-wa" href="#" target="_blank" rel="noopener">' + ic('whatsapp') + ' Send on WhatsApp</a></span></div>', 'modal--wide');
      var link = function () { return $('#pl-link', m.el).value; }, text = function () { return $('#pl-msg', m.el).value; };
      var refresh = function () {
        $('#pl-wa', m.el).href = 'https://wa.me/' + (phone.length >= 10 ? phone : '') + '?text=' + encodeURIComponent(text());
        $('#pl-mail', m.el).href = 'mailto:' + encodeURIComponent(c.Email || '') + '?subject=' + encodeURIComponent(opt.ask ? 'Files we need for ' + (opt.projectName || 'your project') : 'Your client portal with ' + company) + '&body=' + encodeURIComponent(text());
      };
      refresh(); $('#pl-msg', m.el).addEventListener('input', refresh);
      $('#pl-copy', m.el).addEventListener('click', function () { (navigator.clipboard ? navigator.clipboard.writeText(link()) : Promise.reject()).then(function () { toast('Link copied'); }, function () { $('#pl-link', m.el).select(); document.execCommand('copy'); toast('Link copied'); }); });
      $('#pl-renew', m.el).addEventListener('click', function () {
        confirmBox('Make a new portal link? The old link stops working straight away.', 'New link').then(function (yes) { if (!yes) return;
          api('portalLink', { clientId: clientId, projectId: opt.projectId || '', renew: true }).then(function (y) { $('#pl-msg', m.el).value = text().split(link()).join(y.url); $('#pl-link', m.el).value = y.url; refresh(); toast('New link made'); }, fail); });
      });
      $('#pl-off', m.el).addEventListener('click', function () {
        confirmBox('Switch off this client’s portal? Their link stops working until you make a new one.', 'Switch off').then(function (yes) { if (!yes) return;
          api('portalRevoke', { clientId: clientId }).then(function () { m.close(); toast('Portal switched off'); if (opt.after) opt.after(); }, fail); });
      });
      if (opt.after) opt.after();
    }, fail);
  }

  /* a small JPEG preview (max 480px) made in the browser from a File or a data URL; resolves '' if it can't */
  function makePreview(src) {
    return new Promise(function (res) {
      var url = typeof src === 'string' ? src : URL.createObjectURL(src), img = new Image();
      var done = function (v) { if (typeof src !== 'string') URL.revokeObjectURL(url); res(v || ''); };
      img.onload = function () {
        try {
          var k = Math.min(1, 480 / Math.max(img.naturalWidth, img.naturalHeight)), c = document.createElement('canvas');
          c.width = Math.max(1, Math.round(img.naturalWidth * k)); c.height = Math.max(1, Math.round(img.naturalHeight * k));
          var g = c.getContext('2d'); g.fillStyle = '#ffffff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height);
          var out = c.toDataURL('image/jpeg', 0.78); done(out.length * 0.75 < 150 * 1024 ? out.replace(/^data:image\/jpeg;base64,/, '') : c.toDataURL('image/jpeg', 0.55).replace(/^data:image\/jpeg;base64,/, ''));
        } catch (e) { done(''); }
      };
      img.onerror = function () { done(''); };
      img.src = url;
    });
  }
  function projectFiles(r) {
    var box = $('[data-files]'); if (!box) return;
    var body = $('[data-files-body]', box), acts = $('[data-files-actions]', box), count = $('[data-files-count]', box);
    var st = { files: [], tab: 'all', cat: '', canEdit: false, folder: '', cats: [{ k: 'Other', g: 'Other' }], required: [], preset: '', thumbs: {} };
    function draw() {
      var shown = st.files.filter(function (f) { return !st.cat || (f.category || 'Other') === st.cat; });
      var imgs = shown.filter(function (f) { return f.kind === 'Images'; }), docs = shown.filter(function (f) { return f.kind !== 'Images'; });
      count.textContent = st.files.length;
      acts.innerHTML = (st.folder ? '<a class="btn btn--ghost btn--sm" href="' + esc(st.folder) + '" target="_blank" rel="noopener">' + ic('external') + ' Open in Drive</a>' : '') +
        (st.canEdit && r.ClientID ? '<button type="button" class="btn btn--ghost btn--sm" data-fask>' + ic('whatsapp') + ' Ask client for files</button>' : '') +
        (st.canEdit ? '<label class="btn btn--primary btn--sm files-pick">' + ic('upload') + ' Upload files<input type="file" multiple data-files-input hidden /></label>' : '');
      var req = st.required.length ? '<div class="file-req"><span class="file-req-label">Every project needs</span>' + st.required.map(function (q) {
        return q.n ? '<button type="button" class="req-chip req-chip--ok" data-fcat="' + esc(q.k) + '" title="Show ' + esc(q.k) + ' files">' + ic('check') + esc(q.k) + (q.n > 1 ? ' <small>' + q.n + '</small>' : '') + '</button>'
          : (st.canEdit ? '<button type="button" class="req-chip" data-fneed="' + esc(q.k) + '" title="Upload the ' + esc(q.k.toLowerCase()) + '">+ ' + esc(q.k) + '</button>' : '<span class="req-chip">' + esc(q.k) + '</span>');
      }).join('') + '<span class="file-req-sum">' + st.required.filter(function (q) { return q.n; }).length + ' of ' + st.required.length + '</span></div>' : '';
      var used = {}; st.files.forEach(function (f) { used[f.category || 'Other'] = 1; });
      var tabs = st.files.length ? '<div class="files-bar"><div class="seg files-tabs" role="tablist">' + [['all', 'All', shown.length], ['img', 'Images', imgs.length], ['doc', 'Documents', docs.length]].map(function (t) { return '<button type="button" role="tab" aria-selected="' + (st.tab === t[0]) + '" class="seg-btn' + (st.tab === t[0] ? ' on' : '') + '" data-ftab="' + t[0] + '">' + t[1] + ' <small>' + t[2] + '</small></button>'; }).join('') + '</div>' +
        '<select class="form-control form-control--sm" data-fcatsel aria-label="Show one kind of file"><option value="">All kinds</option>' + Object.keys(used).sort().map(function (k) { return '<option' + (k === st.cat ? ' selected' : '') + '>' + esc(k) + '</option>'; }).join('') + '</select></div>' : '';
      var tools = function (f) { return st.canEdit ? '<span class="file-tools"><button type="button" class="file-btn" data-fedit="' + esc(f.id) + '" aria-label="Change what ' + esc(f.name) + ' is" title="Change type or note">' + ic('settings') + '</button><button type="button" class="file-btn file-btn--del" data-fdel="' + esc(f.id) + '" data-fname="' + esc(f.name) + '" aria-label="Remove ' + esc(f.name) + '" title="Remove">' + ic('trash') + '</button></span>' : ''; };
      var badge = function (f) { return '<span class="file-cat">' + esc(f.category || 'Uncategorised') + '</span>'; };
      var grid = (st.tab !== 'doc' && imgs.length ? '<div class="file-grid">' + imgs.map(function (f) { return '<div class="file-tile"><a href="' + esc(f.url) + '" target="_blank" rel="noopener" title="' + esc(f.name) + '"><span class="file-thumb' + (st.thumbs[f.id] || st.thumbsDone ? '' : ' file-thumb--wait') + '"><img src="' + esc(st.thumbs[f.id] || f.thumb) + '" alt="" loading="lazy" referrerpolicy="no-referrer" /><span class="file-thumb-fallback">' + ic('image') + '<b>' + esc(extOf(f.name)) + '</b></span></span>' + badge(f) + '<span class="file-name">' + esc(f.name) + '</span>' + (f.note ? '<span class="file-note">' + esc(f.note) + '</span>' : '') + '<small>' + fsize(f.size) + ' · ' + ago(f.updated) + '</small></a>' + tools(f) + '</div>'; }).join('') + '</div>' : '');
      var list = (st.tab !== 'img' && docs.length ? '<ul class="file-list">' + docs.map(function (f) { return '<li><span class="file-ext">' + esc(extOf(f.name)) + '</span><a href="' + esc(f.url) + '" target="_blank" rel="noopener"><span class="file-row-top">' + badge(f) + '<b>' + esc(f.name) + '</b></span><small>' + (f.note ? esc(f.note) + ' · ' : '') + fsize(f.size) + ' · ' + ago(f.updated) + (f.by ? ' · ' + esc(f.by) : '') + '</small></a>' + tools(f) + '</li>'; }).join('') + '</ul>' : '');
      var empty = !shown.length || (st.tab === 'img' && !imgs.length) || (st.tab === 'doc' && !docs.length);
      body.innerHTML = req + tabs + grid + list +
        (empty ? '<div class="file-drop' + (st.canEdit ? '' : ' file-drop--ro') + '">' + ic('folder') + '<b>' + (st.canEdit ? 'Drop logos, designs, photos and documents here' : 'No files yet') + '</b><span>' + (st.canEdit ? 'or use Upload files. You choose what each file is (logo, website design, agreement…) and it is saved in this project’s Google Drive folder under that name. Up to 10 MB each.' : 'Files added to this project appear here.') + '</span></div>' : (st.canEdit ? '<p class="files-hint">Drag more files onto this card to add them. Up to 10 MB each.</p>' : '')) +
        '<div class="files-progress" data-fprog hidden></div>';
    }
    function load() {
      return api('projectFiles', { id: r.id }).then(function (d) { st.files = d.files || []; st.canEdit = !!d.canEdit; st.folder = d.folderUrl || ''; if (d.categories) st.cats = d.categories; st.required = d.required || []; draw();
          if (st.files.some(function (f) { return f.kind === 'Images'; })) api('projectThumbs', { id: r.id }).then(function (t) { st.thumbs = t.thumbs || {}; st.thumbsDone = true; draw(); healPreviews(t.missing || []); }, function () { st.thumbsDone = true; draw(); }); })
        .catch(function (e) { count.textContent = '!'; body.innerHTML = '<p class="text-muted">' + esc((e && e.message) || 'Could not open the Drive folder.') + (/auth|permission|Drive/i.test((e && e.message) || '') && can('settings.edit') ? ' If you just updated the backend, open Apps Script and run <b>setupProjectFolders</b> once to give it access to Google Drive.' : '') + '</p>'; });
    }
    /* older images without a preview: fetch once, shrink here, save the preview so it shows next time too */
    function healPreviews(ids) {
      if (!st.canEdit) return;
      ids.slice(0, 12).reduce(function (pr, id) {
        return pr.then(function () {
          return api('projectFileData', { id: r.id, fileId: id })
            .then(function (d) { return makePreview('data:' + d.mime + ';base64,' + d.data); })
            .then(function (pv) { if (!pv) return; st.thumbs[id] = 'data:image/jpeg;base64,' + pv; draw(); return api('projectSetPreview', { id: r.id, fileId: id, preview: pv }); })
            .catch(function () { /* stays as an icon */ });
        });
      }, Promise.resolve());
    }
    function takenNames() { var t = {}; st.files.forEach(function (f) { t[f.name.toLowerCase()] = 1; }); return t; }
    /* step 1: say what each file is (type and an optional note), see the name it will get */
    function chooseTypes(list) {
      list = Array.prototype.slice.call(list || []); if (!list.length) return;
      var bad = list.filter(function (f) { return !UPLOAD_OK.test(f.name) || f.size > UPLOAD_MAX; });
      if (bad.length) toast(bad.map(function (f) { return f.name; }).join(', ') + (bad.length === 1 ? ' was' : ' were') + ' skipped: allowed are images, PDF, Office, text, zip and media files up to 10 MB.', 'bad');
      list = list.filter(function (f) { return bad.indexOf(f) === -1; }); if (!list.length) return;
      var preset = st.preset; st.preset = '';
      var urls = [];
      var rows = list.map(function (f, i) {
        var isImg = /^image\/(png|jpe?g|gif|webp|bmp)$/.test(f.type || ''), u = isImg ? URL.createObjectURL(f) : ''; if (u) urls.push(u);
        return '<div class="up-row" data-i="' + i + '"><span class="up-prev">' + (u ? '<img src="' + u + '" alt="" />' : '<span class="file-ext">' + esc(extOf(f.name)) + '</span>') + '</span>' +
          '<div class="up-fields"><div class="up-orig" title="' + esc(f.name) + '">' + esc(f.name) + ' <small>' + fsize(f.size) + '</small></div>' +
          '<div class="up-grid"><label><span>What is it?</span>' + categorySelect(st.cats, preset || guessCategory(f), 'data-ucat') + '</label>' +
          '<label><span>Note <small>(optional, e.g. which product or page)</small></span><input class="form-control" data-unote maxlength="80" placeholder="e.g. Homepage, dark version" /></label></div>' +
          '<div class="up-save">Saved as <b data-uname></b></div></div></div>';
      }).join('');
      var m = modal('<h2 class="modal-title">Add ' + list.length + ' file' + (list.length === 1 ? '' : 's') + ' to this project</h2><p class="text-muted modal-sub">Choose what each file is. Its name in Google Drive comes from your choice and note, so files are easy to find later.</p>' +
        (list.length > 1 ? '<div class="up-all"><label><span>Set all to</span>' + categorySelect(st.cats, '', 'data-uall') + '</label></div>' : '') +
        '<div class="up-rows">' + rows + '</div><div class="modal-actions"><button class="btn btn--ghost" data-close>Cancel</button><button class="btn btn--primary" data-ugo>' + ic('upload') + ' Upload ' + list.length + ' file' + (list.length === 1 ? '' : 's') + '</button></div>', 'modal--wide');
      var all = $('[data-uall]', m.el); if (all) { all.insertAdjacentHTML('afterbegin', '<option value="" selected>Choose…</option>'); all.value = ''; }
      function names() {
        var t = takenNames();
        $$('.up-row', m.el).forEach(function (row) { var f = list[+row.getAttribute('data-i')], nm = previewName($('[data-ucat]', row).value, $('[data-unote]', row).value, f.name, t); t[nm.toLowerCase()] = 1; $('[data-uname]', row).textContent = nm; });
      }
      names();
      m.el.addEventListener('input', names); m.el.addEventListener('change', function (e) { if (e.target.matches('[data-uall]') && e.target.value) $$('[data-ucat]', m.el).forEach(function (s2) { s2.value = e.target.value; }); names(); });
      var cleanup = function () { urls.forEach(function (u) { URL.revokeObjectURL(u); }); };
      $$('[data-close]', m.el).forEach(function (b) { b.addEventListener('click', cleanup); });
      $('[data-ugo]', m.el).addEventListener('click', function () {
        var jobs = $$('.up-row', m.el).map(function (row) { return { f: list[+row.getAttribute('data-i')], category: $('[data-ucat]', row).value, note: $('[data-unote]', row).value.trim() }; });
        cleanup(); m.close(); upload(jobs);
      });
    }
    /* step 2: send them one by one */
    function upload(jobs) {
      var prog = $('[data-fprog]', box), done = 0;
      prog.hidden = false;
      jobs.reduce(function (pr, j, i) {
        return pr.then(function () {
          prog.innerHTML = '<span class="spinner"></span> Uploading ' + (i + 1) + ' of ' + jobs.length + ': <b>' + esc(j.f.name) + '</b>';
          return new Promise(function (res, rej) { var fr = new FileReader(); fr.onload = function () { res(String(fr.result).replace(/^data:[^,]*,/, '')); }; fr.onerror = function () { rej(new Error('Could not read ' + j.f.name)); }; fr.readAsDataURL(j.f); })
            .then(function (b64) { return (/^image\//.test(j.f.type || '') ? makePreview(j.f) : Promise.resolve('')).then(function (pv) { return api('projectUpload', { id: r.id, name: j.f.name, mime: j.f.type || '', data: b64, category: j.category, note: j.note, preview: pv }); }); })
            .then(function () { done++; }, function (e) { toast(j.f.name + ': ' + ((e && e.message) || 'upload failed'), 'bad'); });
        });
      }, Promise.resolve()).then(function () { if (done) toast(done + ' file' + (done === 1 ? '' : 's') + ' saved to Google Drive'); return load(); });
    }
    function editFile(f) {
      var m = modal('<h2 class="modal-title">Change what this file is</h2><p class="text-muted modal-sub">' + esc(f.name) + '</p><div class="up-grid up-grid--edit"><label><span>What is it?</span>' + categorySelect(st.cats, f.category || 'Other', 'data-ucat') + '</label>' +
        '<label><span>Note <small>(optional)</small></span><input class="form-control" data-unote maxlength="80" value="' + esc(f.note || '') + '" /></label></div><div class="up-save">New name <b data-uname></b></div>' +
        '<div class="modal-actions"><button class="btn btn--ghost" data-close>Cancel</button><button class="btn btn--primary" data-usave>Save and rename</button></div>');
      var t = takenNames(); delete t[f.name.toLowerCase()];
      var base = f.name.replace(/ \d+(\.[a-z0-9]+)$/i, '$1');
      var nm = function () { $('[data-uname]', m.el).textContent = previewName($('[data-ucat]', m.el).value, $('[data-unote]', m.el).value, base, t); };
      nm(); m.el.addEventListener('input', nm); m.el.addEventListener('change', nm);
      $('[data-usave]', m.el).addEventListener('click', function (e) {
        e.target.disabled = true;
        api('projectFileUpdate', { id: r.id, fileId: f.id, category: $('[data-ucat]', m.el).value, note: $('[data-unote]', m.el).value.trim() })
          .then(function (d) { m.close(); toast('Renamed to ' + d.file.name); load(); }, function (x) { e.target.disabled = false; fail(x); });
      });
    }
    var picker = function (preset) { st.preset = preset || ''; var inp = $('[data-files-input]', box); if (inp) inp.click(); };
    box.addEventListener('click', function (e) {
      var t = e.target.closest('[data-ftab]'); if (t) { st.tab = t.getAttribute('data-ftab'); draw(); return; }
      var c = e.target.closest('[data-fcat]'); if (c) { st.cat = st.cat === c.getAttribute('data-fcat') ? '' : c.getAttribute('data-fcat'); draw(); return; }
      var n = e.target.closest('[data-fneed]'); if (n) { picker(n.getAttribute('data-fneed')); return; }
      if (e.target.closest('[data-fask]')) { portalShare(r.ClientID, { projectId: r.id, projectName: r.Name, ask: st.required.filter(function (q) { return !q.n; }).map(function (q) { return q.k.toLowerCase(); }) }); return; }
      var ed = e.target.closest('[data-fedit]'); if (ed) { e.preventDefault(); var f = st.files.filter(function (x) { return x.id === ed.getAttribute('data-fedit'); })[0]; if (f) editFile(f); return; }
      var d = e.target.closest('[data-fdel]');
      if (d) { e.preventDefault(); confirmBox('Remove ' + d.getAttribute('data-fname') + ' from this project? It moves to the Google Drive trash, where you can restore it for 30 days.', 'Remove').then(function (yes) { if (yes) api('projectFileDelete', { id: r.id, fileId: d.getAttribute('data-fdel') }).then(function () { toast('File moved to Drive trash'); load(); }, fail); }); }
    });
    box.addEventListener('change', function (e) {
      if (e.target.matches('[data-files-input]')) { chooseTypes(e.target.files); e.target.value = ''; }
      if (e.target.matches('[data-fcatsel]')) { st.cat = e.target.value; draw(); }
    });
    box.addEventListener('dragover', function (e) { if (st.canEdit && e.dataTransfer && Array.prototype.indexOf.call(e.dataTransfer.types || [], 'Files') !== -1) { e.preventDefault(); box.classList.add('files-over'); } });
    box.addEventListener('dragleave', function (e) { if (!box.contains(e.relatedTarget)) box.classList.remove('files-over'); });
    box.addEventListener('drop', function (e) { if (!st.canEdit || !e.dataTransfer || !e.dataTransfer.files.length) return; e.preventDefault(); box.classList.remove('files-over'); chooseTypes(e.dataTransfer.files); });
    box.addEventListener('error', function (e) { if (e.target.tagName === 'IMG') e.target.closest('.file-thumb').classList.add('file-thumb--none'); }, true);
    load();
  }

  /* per-entity detail extras */
  var DETAIL = {
    requests: function (r) {
      var acts = '', spec = r.SpecObj || {}, O = window.SPEC_OPTIONS || {}, lab = function (list, v) { return window.labelOf_ && list ? window.labelOf_(list, v) : v; };
      var open = ['Accepted', 'Declined'].indexOf(r.Status) === -1;
      var phone = String(r.Phone || '').replace(/\D/g, '').replace(/^0/, '27');
      if (phone) acts += '<a class="btn btn--sm q-wa-btn" href="https://wa.me/' + phone + '?text=' + encodeURIComponent('Hi ' + String(r.Name).split(' ')[0] + ', this is M-Tech about your quotation request ' + r.id + '.') + '" target="_blank" rel="noopener">' + ic('whatsapp') + ' WhatsApp client</a>';
      if (r.Email) acts += '<a class="btn btn--ghost btn--sm" href="mailto:' + esc(r.Email) + '?subject=' + encodeURIComponent('Your M-Tech quotation ' + (r.QuoteID || r.id)) + '">' + ic('mail') + ' Email</a>';
      if (can('leads.edit') && open) {
        if (r.Status !== 'Confirmed') acts += '<button class="btn btn--cyan btn--sm" data-confirm>' + ic('check') + ' Confirm</button>';
        if (can('quotes.edit')) acts += '<a class="btn btn--ghost btn--sm" href="#/quote-builder/' + encodeURIComponent(r.id) + '">' + ic('bulb') + ' Revise quotation</a>';
        acts += '<button class="btn btn--ghost btn--sm" data-close-req="accepted">Accepted</button><button class="btn btn--ghost btn--sm danger" data-close-req="declined">Declined</button>';
      }
      var specRows = [['What they need', lab(O.need, spec.need)], ['Industry', spec.industry || r.Industry], ['Pages', spec.pages], ['Design', lab(O.design, spec.design)],
        ['Features', (spec.features || []).map(function (f) { return lab(O.features, f); }).join(', ') || 'None extra'], ['Timeline', lab(O.timeline, spec.timeline)]];
      var top = '<section class="card req-summary"><div class="req-prices">' +
        '<div class="' + (r.Option === 'Once-off' ? 'chosen' : '') + '"><span>Once-off</span><b>' + money(r.OnceOff) + '</b></div>' +
        '<div class="' + (r.Option === 'Subscription' ? 'chosen' : '') + '"><span>Monthly</span><b>' + money(r.Monthly) + '<small>/month</small></b>' + (r.Upfront !== '' && r.Upfront != null ? '<em>+ ' + money(r.Upfront) + ' once-off</em>' : '') + '</div>' +
        '<div><span>Chose</span><b>' + esc(r.Option || '-') + '</b><em>by ' + esc(r.Channel) + '</em></div></div>' +
        '<div class="detail-fields">' + specRows.map(function (x) { return '<div><div class="detail-field-label">' + esc(x[0]) + '</div><div class="detail-field-value">' + esc(x[1] == null ? '' : x[1]) + '</div></div>'; }).join('') + '</div>' +
        (r.Message ? '<div class="detail-field-label">Client notes</div><p class="pre">' + esc(r.Message) + '</p>' : '') + '</section>';
      var side = can('leads.edit') ? '<section class="card"><div class="card-header"><h2 class="card-title">Add an update</h2></div><form data-note class="req-note">' +
        '<textarea class="form-control" name="note" rows="3" maxlength="2000" placeholder="e.g. Spoke to the client on WhatsApp, they want a gallery added" required></textarea>' +
        '<label class="form-label">Status</label><select class="form-control" name="status">' + L('reqStatuses').map(function (x) { return '<option' + (x === r.Status ? ' selected' : '') + '>' + esc(x) + '</option>'; }).join('') + '</select>' +
        '<button class="btn btn--primary btn--sm" type="submit">Save update</button></form></section>' : '';
      return { actions: acts, top: top, side: side, click: function (e) {
        if (e.target.closest('[data-confirm]')) {
          var m = modal('<h2 class="modal-title">Confirm request ' + esc(r.id) + '</h2><p class="text-muted">You have checked the request and the quotation is right. It is assigned to you if nobody has it yet.</p>' +
            (can('quotes.approve') && r.QuoteID ? '<label class="check"><input type="checkbox" id="cf-mail"' + (r.Email ? ' checked' : ' disabled') + '> Email quotation ' + esc(r.QuoteID) + ' to the client' + (r.Email ? ' (' + esc(r.Email) + ')' : ' (add their email first)') + '</label>' : '') +
            '<div class="modal-actions"><button class="btn btn--ghost" data-close>Cancel</button><button class="btn btn--primary" id="cf-go">Confirm</button></div>', 'modal--sm');
          $('#cf-go', m.el).addEventListener('click', function () { var mail = $('#cf-mail', m.el) && $('#cf-mail', m.el).checked; m.close(); api('requestConfirm', { id: r.id, email: mail }).then(function (x) { invalidate('requests'); toast('Confirmed' + (x.emailed ? ', quotation emailed to ' + x.emailed : '')); rerender(); }).catch(fail); });
        }
        var c = e.target.closest('[data-close-req]');
        if (c) { var won = c.getAttribute('data-close-req') === 'accepted'; confirmBox(won ? 'Mark ' + r.id + ' accepted? The quotation is accepted and the lead marked won.' : 'Mark ' + r.id + ' declined? The lead is marked lost.', won ? 'Accepted' : 'Declined').then(function (y) { if (y) api('requestClose', { id: r.id, outcome: won ? 'accepted' : 'declined' }).then(function () { invalidate('requests'); toast('Request ' + (won ? 'accepted' : 'declined')); rerender(); }).catch(fail); }); }
      }, after: function () {
        var f = $('[data-note]'); if (!f) return;
        f.addEventListener('submit', function (e) { e.preventDefault(); var b = $('button', f); b.disabled = true; api('requestNote', { id: r.id, note: f.note.value, status: f.status.value }).then(function () { invalidate('requests'); toast('Update saved'); rerender(); }).catch(function (x) { b.disabled = false; fail(x); }); });
      } };
    },
    leads: function (r) {
      var acts = '';
      if (can('leads.edit') && can('projects.edit') && !r.ProjectID && r.Stage !== 'Lost') acts += '<button class="btn btn--cyan btn--sm" data-convert>' + ic('rocket') + ' Won: create client and project</button>';
      if (can('quotes.edit')) acts += '<a class="btn btn--cyan btn--sm" href="#/quote-builder/' + encodeURIComponent(r.id) + '">' + ic('bulb') + ' Quote from specification</a><button class="btn btn--ghost btn--sm" data-quote>' + ic('file') + ' New quotation</button>';
      return { actions: acts, add: can('quotes.edit') ? { quotes: { LeadID: r.id, ClientID: r.ClientID } } : null,
        top: r.Message ? '<section class="card note-card"><div class="detail-field-label">Their message</div><p class="pre">' + esc(r.Message) + '</p></section>' : '',
        click: function (e) {
          if (e.target.closest('[data-convert]')) confirmBox('Mark this lead won and create the client and project?', 'Create').then(function (y) { if (y) api('convertLead', { id: r.id }).then(function (x) { invalidate('clients'); invalidate('projects'); toast('Client ' + x.clientId + ' and project ' + x.projectId + ' created'); go('#/projects/' + x.projectId); }).catch(fail); });
          if (e.target.closest('[data-quote]')) editForm('quotes', null, { LeadID: r.id, ClientID: r.ClientID, Title: r.Service + (r.Company ? ' for ' + r.Company : '') }).then(function (id) { go('#/quotes/' + id); });
        } };
    },
    clients: function (r, d) {
      var inv = (d.related.invoices || []), bal = inv.reduce(function (s, i) { return s + (Number(i.Balance) || 0); }, 0);
      var subs = (d.related.subscriptions || []).filter(function (s) { return s.Status === 'Active'; });
      var add = {};
      if (can('projects.edit')) add.projects = { ClientID: r.id };
      if (can('systems.edit')) add.systems = { ClientID: r.id };
      if (can('support.edit')) add.tickets = { ClientID: r.id };
      if (can('quotes.edit')) add.quotes = { ClientID: r.id };
      if (can('invoices.edit')) add.invoices = { ClientID: r.id };
      if (can('subs.edit')) add.subscriptions = { ClientID: r.id };
      var portalOn = !!r.PortalOn;
      var portal = d.canEdit ? '<section class="card portal-card"><div><h2 class="card-title">' + ic('globe') + ' Client portal <span class="badge ' + (portalOn ? 'badge--ok' : '') + '">' + (portalOn ? 'On until ' + date(r.PortalUntil) : 'Off') + '</span></h2>' +
        '<p class="text-muted">A private link where ' + esc(r.ContactPerson || r.Name) + ' sees project progress, sends files, reads quotations and invoices, and asks for support. No password needed.</p></div>' +
        '<button class="btn btn--primary btn--sm" data-portal="' + esc(r.id) + '">' + (portalOn ? 'Share portal link' : 'Create portal link') + '</button></section>' : '';
      return { add: add, top: portal, after: function () { var b = $('[data-portal]'); if (b) b.addEventListener('click', function () { portalShare(r.id, { after: function () { invalidate('clients'); } }); }); },
        side: '<section class="card stat-card"><div class="stat"><small>Projects</small><b>' + (d.related.projects || []).length + '</b></div><div class="stat"><small>Systems</small><b>' + (d.related.systems || []).length + '</b></div>' +
        (can('invoices.view') ? '<div class="stat"><small>Owes us</small><b class="' + (bal ? 'late' : '') + '">' + money(bal) + '</b></div>' : '') + (can('subs.view') ? '<div class="stat"><small>Monthly plans</small><b>' + money(subs.reduce(function (s, x) { return s + Number(x.Monthly || 0); }, 0)) + '</b></div>' : '') + '</section>' };
    },
    projects: function (r, d) {
      var tasks = d.related.tasks || [], done = tasks.filter(function (t) { return t.Status === 'Done'; }).length;
      var add = {}; if (can('projects.edit') || can('tasks.edit.own')) add.tasks = { ProjectID: r.id }; if (can('systems.edit')) add.systems = { ProjectID: r.id, ClientID: r.ClientID };
      if (can('quotes.edit')) add.quotes = { ProjectID: r.id, ClientID: r.ClientID }; if (can('invoices.edit')) add.invoices = { ProjectID: r.id, ClientID: r.ClientID };
      return { add: add, top: '<section class="card stage-card">' + stageTrack(r.Stage) + '</section>',
        main: '<section class="card files-card" data-files><div class="card-header"><h2 class="card-title">' + ic('folder') + ' Files <span class="count-pill" data-files-count>…</span></h2><div class="files-actions" data-files-actions></div></div><div class="files-body" data-files-body><p class="text-muted">Loading files from Google Drive…</p></div></section>',
        after: function () { projectFiles(r); },
        side: '<section class="card stat-card"><div class="stat"><small>Progress</small><b>' + (Number(r.Progress) || 0) + '%</b></div><div class="stat"><small>Tasks done</small><b>' + done + ' / ' + tasks.length + '</b></div><div class="stat"><small>Client</small><b class="stat-sm">' + link('clients', r.ClientID) + '</b></div></section>' };
    },
    systemDocs: function (r) {
      return { main: kbBody(r), actions: '<button class="btn btn--ghost btn--sm" data-kb-md>' + ic('file') + ' Download (Markdown)</button><button class="btn btn--ghost btn--sm" data-kb-print>' + ic('file') + ' Print / PDF</button>',
        click: function (e) {
          if (e.target.closest('[data-kb-md]')) { var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([kbMarkdown(r)], { type: 'text/markdown' })); a.download = (r.Title || r.id).replace(/[^\w]+/g, '-') + '.md'; document.body.appendChild(a); a.click(); a.remove(); }
          if (e.target.closest('[data-kb-print]')) window.print();
          var j = e.target.closest('[data-kb-jump]'); if (j) { e.preventDefault(); var t = document.getElementById('kb-' + j.getAttribute('data-kb-jump')); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
        } };
    },
    systems: function (r, d) {
      var acts = (r.LiveUrl ? '<a class="btn btn--cyan btn--sm" href="' + esc(r.LiveUrl) + '" target="_blank" rel="noopener">' + ic('globe') + ' Open live</a>' : '') + (r.AdminUrl ? '<a class="btn btn--ghost btn--sm" href="' + esc(r.AdminUrl) + '" target="_blank" rel="noopener">' + ic('lock') + ' Admin</a>' : '') +
        (r.RepoUrl ? '<a class="btn btn--ghost btn--sm" href="' + esc(r.RepoUrl) + '" target="_blank" rel="noopener">' + ic('code') + ' Code</a>' : '') + (r.LiveUrl ? '<button class="btn btn--ghost btn--sm" data-check>' + ic('shield') + ' Check now</button>' : '');
      if (can('systems.edit')) acts += '<button class="btn btn--ghost btn--sm" data-deploy>' + ic('rocket') + ' Record deployment</button>';
      var kb = (d.related && d.related.systemDocs || [])[0];
      return { actions: acts, add: Object.assign(can('support.edit') ? { tickets: { SystemID: r.id, ClientID: r.ClientID } } : {}, can('systems.edit') && !kb ? { systemDocs: { SystemID: r.id, Title: r.Name } } : {}),
        after: function () { if (kb) { var c = document.createElement('section'); c.className = 'card kb-teaser'; c.innerHTML = '<div class="card-header"><h2 class="card-title">' + ic('file') + ' Documentation</h2><a class="btn btn--ghost btn--sm" href="#/systemDocs/' + esc(kb.id) + '">Open the full documentation</a></div>' + kbText(kb.Summary); var top = $('.sys-hero'); if (top) top.insertAdjacentElement('afterend', c); } },
        top: '<section class="card sys-hero"><div class="sys-health">' + health(r) + (r.HealthCode ? ' <span class="text-muted">(' + esc(r.HealthCode) + ')</span>' : '') + '</div><div class="sys-meta"><span>' + ic('layers') + esc(r.Backend || 'Backend not recorded') + '</span><span>' + ic('globe') + esc(r.Hosting || 'Hosting not recorded') + '</span><span>' + ic('rocket') + (r.LastDeploy ? 'Deployed ' + date(r.LastDeploy) : 'No deployment recorded') + '</span></div></section>',
        click: function (e) {
          if (e.target.closest('[data-check]')) api('checkSystems', { id: r.id }).then(function (x) { var c = x.checked[0]; toast(c ? c.name + ': ' + (c.up ? 'up' : 'not responding') + ' (' + c.code + ')' : 'Checked', c && !c.up ? 'bad' : 'ok'); rerender(); }).catch(fail);
          if (e.target.closest('[data-deploy]')) {
            var m = modal('<form><div class="modal-head"><h2 class="modal-title">Record a deployment</h2><button type="button" class="icon-btn" data-close>' + ic('close') + '</button></div><div class="form-grid"><div class="form-group"><label>Date</label><input class="form-control" type="date" name="d" value="' + today() + '"></div><div class="form-group"><label>Version</label><input class="form-control" name="v" value="' + esc(r.Version) + '"></div></div><div class="modal-actions"><button type="button" class="btn btn--ghost" data-close>Cancel</button><button class="btn btn--primary">Save</button></div></form>', 'modal--sm');
            $('form', m.el).addEventListener('submit', function (ev) { ev.preventDefault(); api('save', { entity: 'systems', data: { id: r.id, LastDeploy: $('[name=d]', m.el).value, Version: $('[name=v]', m.el).value } }).then(function () { m.close(); toast('Deployment recorded'); rerender(); }).catch(fail); });
          }
        } };
    },
    quotes: function (r, d) {
      var acts = '';
      if (can('quotes.approve')) {
        if (r.Status === 'Draft') acts += '<button class="btn btn--cyan btn--sm" data-qs="Sent">' + ic('mail') + ' Mark as sent</button>';
        if (r.Status === 'Sent') acts += '<button class="btn btn--cyan btn--sm" data-qs="Accepted">' + ic('check') + ' Accepted</button><button class="btn btn--ghost btn--sm" data-qs="Declined">Declined</button>';
      }
      if (r.Status === 'Accepted' && can('invoices.edit')) acts += '<button class="btn btn--primary btn--sm" data-toinv>' + ic('receipt') + ' Create invoice</button>';
      if (can('quotes.approve') && r.Status !== 'Declined') acts += '<button class="btn btn--ghost btn--sm" data-email>' + ic('mail') + ' Email to client</button>';
      if (['Draft', 'Sent'].indexOf(r.Status) !== -1) acts += '<button class="btn btn--ghost btn--sm" data-acclink>' + ic('external') + ' Acceptance link</button>';
      acts += '<button class="btn btn--ghost btn--sm" data-print>' + ic('file') + ' Print / PDF</button>';
      var optTop = r.Option ? '<section class="card note-card"><div class="detail-field-label">Payment option</div><p><b>' + esc(r.Option) + '</b>' + (r.Option === 'Subscription' && r.Monthly ? ': ' + money(r.Monthly) + ' per month for 24 months, plus the once-off amount below.' : ': paid 50% / 30% / 20%.') + (r.CreatedBy === 'M-Tech Assist' ? ' Built by the client with M-Tech Assist on the website.' : '') + '</p></section>' : '';
      if (r.AcceptedBy) optTop = '<section class="card note-card accepted-note"><div class="detail-field-label">Accepted online</div><p>' + ic('check') + ' Signed by <b>' + esc(r.AcceptedBy) + '</b>' + (r.AcceptedAt ? ' on ' + date(r.AcceptedAt) + ' (' + ago(r.AcceptedAt) + ')' : '') + '. Project, invoice' + (r.Option === 'Subscription' ? ' and subscription' : '') + ' were set up automatically.</p></section>' + optTop;
      return { actions: acts, noEdit: !d.canEdit, top: optTop, main: docLines(r), click: function (e) {
        if (e.target.closest('[data-acclink]')) api('acceptLink', { id: r.id }).then(function (x) {
          var m = modal('<h2 class="modal-title">Acceptance link for ' + esc(r.id) + '</h2><p class="text-muted">Send this private link to the client (for example on WhatsApp). They can read the quotation and accept it online.' + (r.Status === 'Draft' ? ' <b>Mark the quotation as sent first</b>, otherwise it cannot be accepted yet.' : '') + '</p>' +
            '<input class="form-control" readonly value="' + esc(x.link) + '" id="acc-link"><div class="modal-actions"><a class="btn btn--ghost q-wa-btn" target="_blank" rel="noopener" href="https://wa.me/?text=' + encodeURIComponent('Hi, here is your M-Tech quotation ' + r.id + '. You can view and accept it here: ' + x.link) + '">' + ic('whatsapp') + ' Share on WhatsApp</a><button class="btn btn--primary" id="acc-copy">Copy link</button></div>', 'modal--sm');
          $('#acc-copy', m.el).addEventListener('click', function () { var i = $('#acc-link', m.el); i.select(); (navigator.clipboard ? navigator.clipboard.writeText(x.link) : Promise.reject()).then(function () { toast('Link copied'); }, function () { document.execCommand('copy'); toast('Link copied'); }); });
        }).catch(fail);
        if (e.target.closest('[data-email]')) confirmBox('Email quotation ' + r.id + ' to the client' + (r.Status === 'Draft' ? ' and mark it sent' : '') + '?', 'Send email').then(function (y) { if (y) api('sendQuote', { id: r.id }).then(function (x) { toast('Emailed to ' + x.to); rerender(); }).catch(fail); });
        var qs = e.target.closest('[data-qs]'); if (qs) api('quoteStatus', { id: r.id, status: qs.getAttribute('data-qs') }).then(function () { toast('Quotation ' + qs.getAttribute('data-qs').toLowerCase()); rerender(); }).catch(fail);
        if (e.target.closest('[data-print]')) printDoc('quote', r, d);
        if (e.target.closest('[data-toinv]')) {
          var m = modal('<form><div class="modal-head"><h2 class="modal-title">Invoice from ' + esc(r.id) + '</h2><button type="button" class="icon-btn" data-close>' + ic('close') + '</button></div><p class="text-muted">Quotation total ' + money(r.Total, 1) + '. Once-off projects are paid 50% / 30% / 20%.</p>' +
            '<div class="choice-list">' + [['Deposit', 50, 'Deposit 50%'], ['Milestone', 30, 'Development milestone 30%'], ['Final', 20, 'Final payment 20%'], ['Once-off', 100, 'Full amount']].map(function (c, i) { return '<label class="choice"><input type="radio" name="k" value="' + c[0] + '" data-p="' + c[1] + '"' + (i ? '' : ' checked') + '><span><b>' + c[2] + '</b><small>' + money(r.Subtotal * c[1] / 100) + ' before VAT</small></span></label>'; }).join('') +
            '</div><div class="modal-actions"><button type="button" class="btn btn--ghost" data-close>Cancel</button><button class="btn btn--primary">Create draft invoice</button></div></form>', 'modal--sm');
          $('form', m.el).addEventListener('submit', function (ev) { ev.preventDefault(); var k = $('[name=k]:checked', m.el); api('quoteToInvoice', { id: r.id, kind: k.value, percent: k.getAttribute('data-p') }).then(function (x) { m.close(); invalidate('invoices'); toast('Draft invoice ' + x.id + ' created'); go('#/invoices/' + x.id); }).catch(fail); });
        }
      } };
    },
    invoices: function (r, d) {
      var acts = '';
      if (can('invoices.edit') && r.Status === 'Draft') acts += '<button class="btn btn--cyan btn--sm" data-is="Sent">' + ic('mail') + ' Mark as sent</button>';
      if (can('pay.record') && r.Balance > 0) acts += '<button class="btn btn--primary btn--sm" data-pay>' + ic('money') + ' Record payment</button>';
      acts += '<button class="btn btn--ghost btn--sm" data-print>' + ic('file') + ' Print / PDF</button>';
      if (can('invoices.edit') && r.Status !== 'Cancelled' && !r.Paid) acts += '<button class="btn btn--ghost btn--sm" data-is="Cancelled">Cancel invoice</button>';
      return { actions: acts, main: docLines(r) + (d.related.payments ? '' : ''), skipRelated: ['payments'],
        side: '<section class="card stat-card"><div class="stat"><small>Total</small><b>' + money(r.Total, 1) + '</b></div><div class="stat"><small>Paid</small><b>' + money(r.Paid, 1) + '</b></div><div class="stat"><small>Balance</small><b class="' + (r.Shown === 'Overdue' ? 'late' : '') + '">' + money(r.Balance, 1) + '</b></div>' + (r.Unverified ? '<p class="card-sub">' + money(r.Unverified) + ' still to be verified by finance.</p>' : '') + '</section>' +
          '<section class="card"><div class="card-header"><h2 class="card-title">Payments</h2></div>' + payList(d.related.payments || []) + '</section>',
        click: function (e) {
          var is = e.target.closest('[data-is]'); if (is) { var s = is.getAttribute('data-is'); (s === 'Cancelled' ? confirmBox('Cancel invoice ' + r.id + '?', 'Cancel invoice') : Promise.resolve(true)).then(function (y) { if (y) api('save', { entity: 'invoices', data: { id: r.id, Status: s } }).then(function () { toast('Invoice ' + s.toLowerCase()); rerender(); }).catch(fail); }); }
          if (e.target.closest('[data-pay]')) editForm('payments', null, { InvoiceID: r.id, Amount: r.Balance }).then(rerender);
          if (e.target.closest('[data-print]')) printDoc('invoice', r, d);
          var v = e.target.closest('[data-verify]'); if (v) api('verifyPayment', { id: v.getAttribute('data-verify') }).then(function () { toast('Payment verified'); rerender(); }).catch(fail);
        } };
    },
    payments: function (r) {
      return { noEdit: r.Status === 'Verified', actions: r.Status !== 'Verified' && can('pay.verify') ? '<button class="btn btn--cyan btn--sm" data-verify="' + esc(r.id) + '">' + ic('check') + ' Verify against bank</button>' : '',
        click: function (e) { var v = e.target.closest('[data-verify]'); if (v) api('verifyPayment', { id: r.id }).then(function () { toast('Payment verified'); rerender(); }).catch(fail); } };
    },
    subscriptions: function (r) {
      var acts = '';
      if (can('invoices.edit') && Number(r.Onboarding) > 0) acts += '<button class="btn btn--ghost btn--sm" data-onb>' + ic('receipt') + ' Onboarding invoice</button>';
      var pct = r.TermMonths ? Math.round(r.MonthsPaid / r.TermMonths * 100) : 0;
      return { actions: acts, top: '<section class="card sub-hero"><div class="stat"><small>Per month</small><b>' + money(r.Monthly) + '</b></div><div class="stat"><small>Months billed</small><b>' + r.MonthsBilled + '</b></div><div class="stat"><small>Months paid</small><b>' + r.MonthsPaid + (r.TermMonths ? ' / ' + r.TermMonths : '') + '</b></div><div class="stat"><small>Next billing</small><b class="stat-sm">' + (date(r.NextBilling) || '–') + '</b></div>' +
        (r.TermMonths ? '<div class="sub-term"><div class="prog prog--lg"><i style="width:' + pct + '%"></i></div><small>' + (r.OwnershipDue ? '<b>All payments made: ownership handover is due.</b>' : r.MonthsLeft + ' monthly payments left · term ends ' + date(r.TermEnds)) + '</small></div>' : '') + '</section>',
        click: function (e) { if (e.target.closest('[data-onb]')) api('onboardingInvoice', { id: r.id }).then(function (x) { toast('Draft invoice ' + x.id + ' created'); go('#/invoices/' + x.id); }).catch(fail); } };
    },
  };
  function payList(pays) {
    if (!pays.length) return '<p class="text-muted">No payments yet.</p>';
    return '<ul class="pay-list">' + pays.map(function (p) { return '<li><div><b>' + money(p.Amount, 1) + '</b><small>' + date(p.Date) + ' · ' + esc(p.Method) + (p.Reference ? ' · ' + esc(p.Reference) : '') + '</small></div>' + (p.Status === 'Verified' ? badge('Verified') : can('pay.verify') ? '<button class="btn btn--ghost btn--sm" data-verify="' + esc(p.id) + '">Verify</button>' : badge('Recorded')) + '</li>'; }).join('') + '</ul>';
  }
  function stageTrack(stage) {
    var st = ['Discovery', 'Design', 'Build', 'Testing', 'Launch', 'Support', 'Completed'], i = st.indexOf(stage);
    return '<ol class="stage-track">' + st.map(function (s, k) { return '<li class="' + (k < i ? 'done' : k === i ? 'now' : '') + '"><span>' + (k < i ? ic('check') : k + 1) + '</span>' + s + '</li>'; }).join('') + '</ol>' + (i === -1 ? '<p class="text-muted">Stage: ' + esc(stage) + '</p>' : '');
  }
  function docLines(r) {
    var lines = r.Lines || [];
    return '<section class="card"><div class="card-header"><h2 class="card-title">Lines</h2></div><div class="table-scroll"><table class="data-table doc-table"><thead><tr><th>Description</th><th class="num">Qty</th><th class="num">Unit price</th><th class="num">Amount</th></tr></thead><tbody>' +
      (lines.length ? lines.map(function (l) { return '<tr><td>' + esc(l.d) + '</td><td class="num">' + esc(l.q) + '</td><td class="num">' + money(l.p, 1) + '</td><td class="num">' + money(l.q * l.p, 1) + '</td></tr>'; }).join('') : '<tr><td colspan="4" class="table-empty">No lines yet. Use Edit to add them.</td></tr>') +
      '</tbody><tfoot><tr><td colspan="3" class="num">Subtotal</td><td class="num">' + money(r.Subtotal, 1) + '</td></tr>' + (Number(r.VatRate) ? '<tr><td colspan="3" class="num">VAT ' + r.VatRate + '%</td><td class="num">' + money(r.Vat, 1) + '</td></tr>' : '') +
      '<tr class="grand"><td colspan="3" class="num">Total</td><td class="num">' + money(r.Total, 1) + '</td></tr></tfoot></table></div>' + (r.Notes ? '<p class="pre doc-notes">' + esc(r.Notes) + '</p>' : '') + '</section>';
  }

  /* ---------------- printable quotation / invoice ---------------- */
  function printDoc(kind, r, d) {
    var v = (S.settings && S.settings.values) || {};
    var client = (S.refCache.clientsFull || {})[r.ClientID];
    api('get', { entity: 'clients', id: r.ClientID }).catch(function () { return null; }).then(function (cd) {
      var c = cd ? cd.record : { Name: nm(r.ClientID) };
      var isInv = kind === 'invoice';
      var bank = isInv && v.bank_account_no ? '<div class="box"><h3>Banking details</h3><p>' + esc(v.bank_name) + '<br>Account name: ' + esc(v.bank_account_name) + '<br>Account number: ' + esc(v.bank_account_no) + (v.bank_branch ? '<br>Branch code: ' + esc(v.bank_branch) : '') + '<br>Reference: <b>' + esc(r.id) + '</b></p></div>' : '';
      var lines = (r.Lines || []).map(function (l) { return '<tr><td>' + esc(l.d) + '</td><td class="n">' + esc(l.q) + '</td><td class="n">' + money(l.p, 1) + '</td><td class="n">' + money(l.q * l.p, 1) + '</td></tr>'; }).join('');
      var html = '<!DOCTYPE html><html><head><meta charset="utf-8"><title>' + (isInv ? 'Invoice ' : 'Quotation ') + esc(r.id) + '</title><style>' +
        '@page{size:A4;margin:16mm}body{font-family:Inter,Arial,sans-serif;color:#0f172a;font-size:10.5pt;margin:0}h1{font-size:24pt;margin:0;color:#1d4ed8}.top{display:flex;justify-content:space-between;align-items:flex-start;border-bottom:3px solid #1d4ed8;padding-bottom:14px;margin-bottom:18px}' +
        '.top img{height:52px}.meta{text-align:right;font-size:9.5pt;color:#334155}.cols{display:flex;gap:20px;margin-bottom:18px}.box{flex:1;background:#f1f5fb;border-radius:8px;padding:12px 14px}.box h3{margin:0 0 6px;font-size:8.5pt;letter-spacing:.1em;text-transform:uppercase;color:#64748b}.box p{margin:0;line-height:1.5}' +
        'table{width:100%;border-collapse:collapse;margin-top:6px}th{background:#0f172a;color:#fff;text-align:left;padding:8px 10px;font-size:9pt}td{padding:8px 10px;border-bottom:1px solid #e2e8f0}.n{text-align:right}tfoot td{border:0}.grand td{font-weight:700;font-size:12pt;border-top:2px solid #0f172a}' +
        '.notes{margin-top:16px;white-space:pre-wrap;color:#334155}.foot{margin-top:28px;padding-top:10px;border-top:1px solid #e2e8f0;font-size:8.5pt;color:#64748b}</style></head><body>' +
        '<div class="top"><div><img src="' + location.origin + BASE + '/images/brand/mtech-logo-full.png" alt=""><p style="margin:8px 0 0;font-size:9pt;color:#334155">' + esc(v.company_name || 'M-Tech Business Solutions') + (v.company_reg ? ' · Reg ' + esc(v.company_reg) : '') + (v.company_vat_no ? ' · VAT ' + esc(v.company_vat_no) : '') + '<br>' + esc([v.company_address, v.company_email, v.company_phone].filter(Boolean).join(' · ')) + '</p></div>' +
        '<div class="meta"><h1>' + (isInv ? (Number(r.VatRate) ? 'Tax invoice' : 'Invoice') : 'Quotation') + '</h1><p>No. <b>' + esc(r.id) + '</b><br>Date: ' + date(isInv ? r.Issued : r.Created) + '<br>' + (isInv ? 'Due: <b>' + date(r.Due) + '</b>' : 'Valid until: ' + date(r.ValidUntil)) + '</p></div></div>' +
        '<div class="cols"><div class="box"><h3>' + (isInv ? 'Bill to' : 'Prepared for') + '</h3><p><b>' + esc(c.Name) + '</b>' + (c.ContactPerson ? '<br>' + esc(c.ContactPerson) : '') + (c.Address ? '<br>' + esc(c.Address) : '') + (c.Email ? '<br>' + esc(c.Email) : '') + (c.VatNumber ? '<br>VAT ' + esc(c.VatNumber) : '') + '</p></div>' +
        '<div class="box"><h3>' + (isInv ? 'For' : 'Project') + '</h3><p>' + esc(isInv ? (r.Kind + (r.Period ? ' · ' + r.Period : '') + (r.QuoteID ? ' · quotation ' + r.QuoteID : '')) : r.Title) + (r.ProjectID ? '<br>' + esc(nm(r.ProjectID)) : '') + '</p></div>' + bank + '</div>' +
        '<table><thead><tr><th>Description</th><th class="n">Qty</th><th class="n">Unit price</th><th class="n">Amount</th></tr></thead><tbody>' + lines + '</tbody><tfoot><tr><td colspan="3" class="n">Subtotal</td><td class="n">' + money(r.Subtotal, 1) + '</td></tr>' +
        (Number(r.VatRate) ? '<tr><td colspan="3" class="n">VAT ' + r.VatRate + '%</td><td class="n">' + money(r.Vat, 1) + '</td></tr>' : '') + '<tr class="grand"><td colspan="3" class="n">' + (!isInv && r.Option === 'Subscription' ? 'Once-off amount' : 'Total') + (Number(r.VatRate) ? '' : ' (no VAT charged)') + '</td><td class="n">' + money(r.Total, 1) + '</td></tr>' +
        (isInv && Number(r.Paid) ? '<tr><td colspan="3" class="n">Paid</td><td class="n">' + money(r.Paid, 1) + '</td></tr><tr class="grand"><td colspan="3" class="n">Balance due</td><td class="n">' + money(r.Balance, 1) + '</td></tr>' : '') + '</tfoot></table>' +
        (!isInv && r.Option === 'Subscription' && r.Monthly ? '<p class="notes"><b>Monthly subscription:</b> ' + money(r.Monthly) + ' per month for 24 months after go-live, billed monthly in advance. The total above is payable once-off before work starts.</p>' : !isInv && r.Option === 'Once-off' ? '<p class="notes"><b>Payment schedule:</b> 50% deposit ' + money(r.Total * .5) + ', 30% ' + money(r.Total * .3) + ' at the agreed milestone, 20% ' + money(r.Total * .2) + ' before handover.</p>' : '') +
        (r.Notes ? '<p class="notes">' + esc(r.Notes) + '</p>' : '') +
        '<p class="foot">' + esc(v.document_footer || '') + ' Terms and conditions: ' + esc(v.terms_url || document.body.getAttribute('data-terms') || '') + '</p></body></html>';
      var w = window.open('', '_blank');
      if (!w) { toast('Allow pop-ups to print the document.', 'bad'); return; }
      w.document.open(); w.document.write(html); w.document.close();
      setTimeout(function () { try { w.focus(); w.print(); } catch (e) { } }, 600);
    });
  }

  /* ---------------- system documentation (knowledge base) ---------------- */
  var KB_SECTIONS = [['Summary', 'Summary and links'], ['Modules', 'What it does (modules)'], ['Roles', 'Roles and access'], ['Workflows', 'Main workflows'], ['DataModel', 'Data model'], ['TechStack', 'Technology'],
    ['Security', 'Security and privacy'], ['Deployment', 'Deployment'], ['Testing', 'Testing'], ['Handover', 'Handover and open items'], ['Reuse', 'Reuse for new clients'], ['Effort', 'Effort and value'], ['Lessons', 'Lessons learned']];
  function firstLine(t) { t = String(t || '').split('\n')[0]; return t.length > 140 ? t.slice(0, 137) + '…' : t; }
  function kbInline(t) { return esc(t).replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1" target="_blank" rel="noopener">$1</a>').replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>'); }
  function kbText(t) {
    var out = '', list = null, ol = false;
    var close = function () { if (list) { out += '<' + (ol ? 'ol' : 'ul') + '>' + list.join('') + '</' + (ol ? 'ol' : 'ul') + '>'; list = null; } };
    String(t || '').split('\n').forEach(function (line) {
      var l = line.trim();
      if (!l) { close(); return; }
      var h = /^##\s+(.*)/.exec(l), b = /^[-•]\s+(.*)/.exec(l), n = /^\d+[.)]\s+(.*)/.exec(l);
      if (h) { close(); out += '<h4>' + kbInline(h[1]) + '</h4>'; }
      else if (b || n) { if (list && ol !== !!n) close(); if (!list) { list = []; ol = !!n; } list.push('<li>' + kbInline((b || n)[1]) + '</li>'); }
      else { close(); out += '<p>' + kbInline(l) + '</p>'; }
    });
    close(); return '<div class="kb-text">' + (out || '<p class="text-muted">Not written yet.</p>') + '</div>';
  }
  function kbBody(r) {
    return '<div class="kb-meta">' + [r.Industry, r.Version ? 'Version ' + r.Version : '', r.SystemID ? nm(r.SystemID) : '', r.Updated ? 'Updated ' + date(r.Updated) : ''].filter(Boolean).map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '</div>' +
      '<nav class="kb-toc">' + KB_SECTIONS.filter(function (x) { return r[x[0]]; }).map(function (x) { return '<a href="#kb-' + x[0] + '" data-kb-jump="' + x[0] + '">' + esc(x[1]) + '</a>'; }).join('') + '</nav>' +
      KB_SECTIONS.filter(function (x) { return r[x[0]]; }).map(function (x) { return '<section class="card kb-sec" id="kb-' + x[0] + '"><h3 class="card-title">' + esc(x[1]) + '</h3>' + kbText(r[x[0]]) + '</section>'; }).join('');
  }
  function kbMarkdown(r) {
    return '# ' + r.Title + '\n\n' + [r.Industry, r.Version ? 'Version ' + r.Version : ''].filter(Boolean).join(' · ') + '\n\n' + KB_SECTIONS.filter(function (x) { return r[x[0]]; }).map(function (x) { return '## ' + x[1] + '\n\n' + String(r[x[0]]).replace(/^## /gm, '### '); }).join('\n\n') + '\n';
  }
  function docsPage() {
    return listPage('systemDocs', { intro: 'Everything we have built, documented: what each system does, roles, workflows, technology, deployment, testing, open items and how to reuse it. Start here when quoting or building for a new client.', newLabel: 'Document a system' });
  }

  /* ---------------- dashboard ---------------- */
  function dashboard() {
    setTitle('Dashboard');
    var pre = S.bootDash; S.bootDash = null;
    return (pre ? Promise.resolve(pre) : api('dashboard')).then(function (d) {
      mergeRefs(d);
      var k = d.kpis, h = new Date().getHours();
      var cards = [];
      if (k.newRequests !== undefined) cards.push(['mail', k.newRequests, 'New website requests', k.openRequests + ' open in total', '#/requests']);
      if (k.openLeads !== undefined) cards.push(['users', k.openLeads, 'Open leads', moneyShort(k.pipelineValue) + ' in the pipeline', '#/leads']);
      if (k.activeProjects !== undefined) cards.push(['layers', k.activeProjects, 'Active projects', (k.atRisk ? k.atRisk + ' at risk or blocked' : 'all on track'), '#/projects']);
      if (k.mrr !== undefined) cards.push(['calendar', moneyShort(k.mrr), 'Monthly recurring', k.activeSubs + ' active plan' + (k.activeSubs === 1 ? '' : 's'), '#/subscriptions']);
      if (k.outstanding !== undefined) cards.push(['money', moneyShort(k.outstanding), 'Owed to us', k.overdueAmount ? moneyShort(k.overdueAmount) + ' overdue' : 'nothing overdue', '#/invoices']);
      if (k.systemsLive !== undefined) cards.push(['monitor', k.systemsLive + (k.systemsBuilding ? ' + ' + k.systemsBuilding : ''), 'Systems live + building', k.systemsDown ? k.systemsDown + ' not responding' : 'all responding at last check', '#/systems']);
      if (k.overdueTasks !== undefined) cards.push(['checksquare', k.myOpenTasks, 'My open tasks', k.overdueTasks + ' overdue across the team', '#/tasks']);
      if (k.openTickets !== undefined) cards.push(['handshake', k.openTickets, 'Open support tickets', 'client requests', '#/tickets']);
      if (k.collectedThisMonth !== undefined) cards.push(['receipt', moneyShort(k.collectedThisMonth), 'Collected this month', moneyShort(k.invoicedThisMonth) + ' invoiced', '#/payments']);
      var c = d.charts;
      var html = '<div class="page-intro"><div><h1>' + (h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening') + ', ' + esc((S.me.name || 'there').split(' ')[0]) + '</h1><p>' + esc(PROFILE ? PROFILE.intro : 'Everything across leads, projects, systems and money.') + '</p></div><div class="toolbar-right">' +
        (can('leads.edit') ? '<button class="btn btn--ghost btn--sm" data-q-new="leads">+ Lead</button>' : '') + (can('projects.edit') || can('tasks.edit.own') ? '<button class="btn btn--ghost btn--sm" data-q-new="tasks">+ Task</button>' : '') + (can('quotes.edit') ? '<button class="btn btn--primary btn--sm" data-q-new="quotes">+ Quotation</button>' : '') + '</div></div>' +
        '<div class="kpi-grid">' + cards.map(function (x, i) { return '<a class="kpi kpi--' + (i % 8) + '" href="' + x[4] + '"><div class="kpi-icon">' + ic(x[0]) + '</div><div class="kpi-value">' + esc(x[1]) + '</div><div class="kpi-label">' + esc(x[2]) + '</div><div class="kpi-sub">' + esc(x[3]) + '</div></a>'; }).join('') + '</div>';
      html += '<div class="dash-grid">';
      if (c.invoiced) html += '<section class="card span-2"><div class="card-header"><div><h2 class="card-title">Money in</h2><span class="card-sub">Invoiced and collected, last 6 months</span></div><div class="chart-legend"><span><i style="background:#2563eb"></i>Invoiced</span><span><i style="background:#06b6d4"></i>Collected</span></div></div><div class="chart-box" id="ch-money"></div></section>';
      else if (c.leads) html += '<section class="card span-2"><div class="card-header"><div><h2 class="card-title">Leads per month</h2></div></div><div class="chart-box" id="ch-leads"></div></section>';
      if (k.target !== undefined && k.collectedThisMonth !== undefined) {
        var tg = k.target, pctT = tg ? Math.min(100, Math.round(k.collectedThisMonth / tg * 100)) : 0, R0 = 2 * Math.PI * 52;
        html += '<section class="card target-card"><div class="card-header"><div><h2 class="card-title">This month</h2><span class="card-sub">' + new Date().toLocaleDateString('en-ZA', { month: 'long', year: 'numeric' }) + '</span></div>' + (can('settings.manage') ? '<a class="card-sub" href="#/settings">' + (tg ? 'Change target' : 'Set a target') + '</a>' : '') + '</div>' +
          (tg ? '<div class="ring-wrap"><svg viewBox="0 0 120 120" class="ring" role="img" aria-label="' + pctT + '% of target collected"><circle cx="60" cy="60" r="52" class="ring-bg"/><circle cx="60" cy="60" r="52" class="ring-fg" stroke-dasharray="' + (R0 * pctT / 100) + ' ' + R0 + '"/></svg><div class="ring-label"><b>' + pctT + '%</b><small>of target</small></div></div>' +
            '<div class="target-rows"><div><span>Collected</span><b>' + money(k.collectedThisMonth) + '</b></div><div><span>Target</span><b>' + money(tg) + '</b></div><div><span>Still to go</span><b>' + money(Math.max(0, tg - k.collectedThisMonth)) + '</b></div><div><span>Invoiced</span><b>' + money(k.invoicedThisMonth) + '</b></div></div>'
          : '<div class="target-rows"><div><span>Collected</span><b>' + money(k.collectedThisMonth) + '</b></div><div><span>Invoiced</span><b>' + money(k.invoicedThisMonth) + '</b></div></div><p class="text-muted small-note">Set a monthly target in Settings to track progress here.</p>') + '</section>';
      }
      if (d.funnel) {
        var fs = d.funnel.steps, fmax = Math.max.apply(null, fs.map(function (x) { return x[1]; }).concat([1]));
        html += '<section class="card span-2"><div class="card-header"><div><h2 class="card-title">Sales funnel</h2><span class="card-sub">Last ' + d.funnel.days + ' days</span></div><a class="card-sub" href="#/requests">Website requests</a></div>' +
          '<ol class="funnel">' + fs.map(function (x, i) { var conv = i >= 2 && fs[i - 1][1] ? Math.round(x[1] / fs[i - 1][1] * 100) : null; return '<li><span class="funnel-label">' + esc(x[0]) + '</span><span class="funnel-bar"><i style="width:' + Math.max(4, Math.round(x[1] / fmax * 100)) + '%"></i></span><b>' + x[1] + '</b>' + (conv !== null ? '<small title="of the step above">' + conv + '%</small>' : '<small></small>') + '</li>'; }).join('') + '</ol>' +
          '<div class="funnel-stats"><div><span>Win rate</span><b>' + d.funnel.winRate + '%</b></div><div><span>Average deal</span><b>' + money(d.funnel.avgDeal) + '</b></div><div><span>Won value</span><b>' + money(d.funnel.acceptedValue) + '</b></div><div><span>New monthly income</span><b>' + money(d.funnel.monthlyWon) + '</b></div><div><span>Accepted online</span><b>' + d.funnel.acceptedOnline + '</b></div></div></section>';
      }
      if (c.requests) html += '<section class="card"><div class="card-header"><div><h2 class="card-title">Requests and wins</h2><span class="card-sub">Last 6 months</span></div><div class="chart-legend"><span><i style="background:#2563eb"></i>Requests</span><span><i style="background:#12b76a"></i>Accepted</span></div></div><div class="chart-box chart-box--sm" id="ch-req"></div></section>';
      if (d.progress && d.progress.length) html += '<section class="card span-2"><div class="card-header"><div><h2 class="card-title">Project progress</h2><span class="card-sub">Active projects, from completed tasks</span></div><a class="card-sub" href="#/projects">All projects</a></div><ul class="proglist">' +
        d.progress.map(function (p) { return '<li><a href="#/projects/' + encodeURIComponent(p.id) + '"' + tagStyle(okColor((d.colors || S.colors)[p.id])) + (okColor((d.colors || S.colors)[p.id]) ? ' class="tagged"' : '') + '><div class="proglist-top"><b>' + tagDot(okColor((d.colors || S.colors)[p.id])) + esc(p.name) + '</b><span>' + badge(p.stage) + (p.health && p.health !== 'On track' ? badge(p.health) : '') + '</span></div><div class="proglist-bar"><i class="' + (p.late ? 'late' : '') + '" style="width:' + p.pct + '%"></i></div><small>' + esc(p.client) + (p.pkg ? ' · ' + esc(p.pkg) : '') + ' · ' + p.done + ' of ' + p.tasks + ' tasks · ' + p.pct + '%' + (p.due ? ' · due ' + date(p.due) + (p.late ? ' (late)' : '') : '') + '</small></a></li>'; }).join('') + '</ul></section>';
      if (c.packages && c.packages.length) html += '<section class="card"><div class="card-header"><div><h2 class="card-title">Packages asked for</h2><span class="card-sub">Website requests, last 90 days</span></div></div><div class="chart-box chart-box--sm" id="ch-pkg"></div></section>';
      html += '<section class="card"><div class="card-header"><h2 class="card-title">Needs attention</h2><span class="count-pill">' + d.attention.length + '</span></div>' + (d.attention.length ? '<ul class="attn">' + d.attention.map(function (a) { var href = { request: 'requests', lead: 'leads', project: 'projects', task: 'tasks', invoice: 'invoices', system: 'systems', ticket: 'tickets', payments: 'payments', billing: 'subscriptions' }[a.kind]; return '<li><a href="#/' + href + (a.id ? '/' + a.id : '') + '"><span class="attn-ic attn-' + a.kind + '">' + ic({ request: 'mail', lead: 'users', project: 'layers', task: 'checksquare', invoice: 'receipt', system: 'monitor', ticket: 'handshake', payments: 'money', billing: 'calendar' }[a.kind]) + '</span><span>' + esc(a.text) + (a.when ? '<small>' + date(a.when) + '</small>' : '') + '</span></a></li>'; }).join('') + '</ul>' : '<div class="empty small">' + ic('check') + '<p>Nothing urgent. Nice.</p></div>') + '</section>';
      if (d.systems && d.systems.length) html += '<section class="card span-3"><div class="card-header"><div><h2 class="card-title">Our systems</h2><span class="card-sub">Everything we run and build, with live links</span></div><div class="toolbar-right"><button class="btn btn--ghost btn--sm" data-check-all>' + ic('shield') + ' Check all now</button><a class="btn btn--ghost btn--sm" href="#/systems">All systems</a></div></div><div class="sys-grid">' + d.systems.map(sysCard).join('') + '</div></section>';
      if (c.pipeline) html += '<section class="card"><div class="card-header"><h2 class="card-title">Sales pipeline</h2><a class="card-sub" href="#/leads">Leads</a></div><ul class="pipe">' + c.pipeline.map(function (p) { var max = Math.max.apply(null, c.pipeline.map(function (x) { return x[1]; }).concat(1)); return '<li><div class="pipe-row"><span>' + esc(p[0]) + '</span><b>' + p[1] + (p[2] ? ' · ' + moneyShort(p[2]) : '') + '</b></div><div class="bar"><i style="width:' + (p[1] / max * 100) + '%"></i></div></li>'; }).join('') + '</ul></section>';
      if (c.projects) html += '<section class="card"><div class="card-header"><h2 class="card-title">Projects by stage</h2><a class="card-sub" href="#/projects">Board</a></div><div class="chart-box chart-box--sm" id="ch-proj"></div></section>';
      if (d.deadlines) html += '<section class="card"><div class="card-header"><h2 class="card-title">Next 14 days</h2></div>' + (d.deadlines.length ? '<ul class="milestones">' + d.deadlines.map(function (m) { var t = new Date(m.when + 'T00:00:00'); return '<li><a href="#/' + (m.kind === 'project' ? 'projects/' : 'tasks/') + m.id + '"><span class="ms-date"><b>' + t.getDate() + '</b><small>' + MON[t.getMonth()] + '</small></span><div><b>' + esc(m.text) + '</b><small>' + esc(m.sub) + '</small></div></a></li>'; }).join('') + '</ul>' : '<p class="text-muted">No deadlines in the next two weeks.</p>') + '</section>';
      if (d.myTasks) html += '<section class="card"><div class="card-header"><h2 class="card-title">My tasks</h2><a class="card-sub" href="#/tasks">All tasks</a></div>' + (d.myTasks.length ? '<ul class="mytasks">' + d.myTasks.map(function (t) { return '<li><a href="#/tasks/' + t.id + '"><b>' + esc(t.Title) + '</b><small>' + esc(nm(t.ProjectID)) + (t.Due ? ' · <span class="' + (t.Overdue ? 'late' : '') + '">' + date(t.Due) + '</span>' : '') + '</small></a>' + badge(t.Priority) + '</li>'; }).join('') + '</ul>' : '<p class="text-muted">No open tasks assigned to you.</p>') + '</section>';
      html += '<section class="card"><div class="card-header"><h2 class="card-title">Recent activity</h2>' + (can('audit.view') ? '<a class="card-sub" href="#/activity">Full log</a>' : '') + '</div><ul class="activity">' + d.activity.map(function (a) { return '<li><span class="act-ic">' + ic('clock') + '</span><span><b>' + esc(prettyAction(a.action)) + ' ' + esc(a.target) + '</b><small>' + esc(a.actor) + ' · ' + ago(a.time) + '</small></span></li>'; }).join('') + '</ul></section>';
      html += '</div>';
      view.innerHTML = html;
      if (c.invoiced) lineChart($('#ch-money'), c.months, [{ name: 'Invoiced', data: c.invoiced, color: '#2563eb' }, { name: 'Collected', data: c.collected, color: '#06b6d4' }], true);
      else if (c.leads) lineChart($('#ch-leads'), c.months, [{ name: 'Leads', data: c.leads, color: '#2563eb' }]);
      if (c.projects) barChart($('#ch-proj'), c.projects);
      if (c.requests) lineChart($('#ch-req'), c.months, [{ name: 'Requests', data: c.requests, color: '#2563eb' }, { name: 'Accepted', data: c.accepted, color: '#12b76a' }]);
      if (c.packages && c.packages.length) barChart($('#ch-pkg'), c.packages);
      view.addEventListener('click', function (e) {
        var qn = e.target.closest('[data-q-new]'); if (qn) { var en = qn.getAttribute('data-q-new'); editForm(en).then(function (id) { go('#/' + en + '/' + id); }); }
        if (e.target.closest('[data-check-all]')) { e.target.closest('[data-check-all]').disabled = true; api('checkSystems', {}).then(function (x) { var dn = x.checked.filter(function (c) { return !c.up; }); toast(x.checked.length + ' checked' + (dn.length ? ', ' + dn.length + ' not responding' : ', all responding'), dn.length ? 'bad' : 'ok'); rerender(); }).catch(fail); }
      });
    });
  }
  function sysCard(s) {
    return '<a class="sys-card" href="#/systems/' + s.id + '"><div class="sys-card-top"><span class="dot dot--' + (!s.LastChecked ? 'unknown' : s.Health === 'Up' ? 'up' : 'down') + '"></span><b>' + esc(s.Name) + '</b>' + badge(s.Status) + '</div><small>' + esc(nm(s.ClientID)) + ' · ' + esc(s.Type) + (s.Version ? ' · v' + esc(s.Version) : '') + '</small><span class="sys-url">' + esc((s.LiveUrl || '').replace(/^https?:\/\//, '').replace(/\/$/, '')) + '</span></a>';
  }
  function lineChart(box, labels, series, isMoney) {
    if (!box) return;
    var W = box.clientWidth || 600, H = box.clientHeight || 240, pad = { l: isMoney ? 56 : 30, r: 12, t: 12, b: 26 };
    var all = []; series.forEach(function (s) { all = all.concat(s.data); });
    var raw = Math.max.apply(null, all.concat([isMoney ? 1000 : 4])) / 3, mag = Math.pow(10, Math.floor(Math.log10(raw))), stepv = [1, 2, 2.5, 5, 10].map(function (m) { return m * mag; }).find(function (x) { return x >= raw; }), max = stepv * 3;
    var x = function (i) { return pad.l + i * ((W - pad.l - pad.r) / Math.max(1, labels.length - 1)); };
    var y = function (v) { return pad.t + (1 - v / max) * (H - pad.t - pad.b); };
    var out = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Chart">';
    for (var g = 0; g <= 3; g++) { var v = max / 3 * g, yy = y(v); out += '<line x1="' + pad.l + '" x2="' + (W - pad.r) + '" y1="' + yy + '" y2="' + yy + '" stroke="currentColor" stroke-opacity=".08"/><text x="' + (pad.l - 6) + '" y="' + (yy + 4) + '" text-anchor="end" font-size="10.5" fill="currentColor" fill-opacity=".5">' + (isMoney ? moneyShort(v).replace('R ', 'R') : Math.round(v)) + '</text>'; }
    labels.forEach(function (l, i) { out += '<text x="' + x(i) + '" y="' + (H - 8) + '" text-anchor="middle" font-size="11" fill="currentColor" fill-opacity=".55">' + esc(l) + '</text>'; });
    series.forEach(function (s, k) {
      var d = s.data.map(function (v, i) { return (i ? 'L' : 'M') + x(i) + ' ' + y(v); }).join(' ');
      out += '<defs><linearGradient id="g' + k + box.id + '" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="' + s.color + '" stop-opacity=".25"/><stop offset="1" stop-color="' + s.color + '" stop-opacity="0"/></linearGradient></defs>';
      out += '<path d="' + d + ' L' + x(s.data.length - 1) + ' ' + y(0) + ' L' + x(0) + ' ' + y(0) + 'Z" fill="url(#g' + k + box.id + ')"/><path d="' + d + '" fill="none" stroke="' + s.color + '" stroke-width="2.5" stroke-linejoin="round"/>';
      s.data.forEach(function (v, i) { out += '<circle cx="' + x(i) + '" cy="' + y(v) + '" r="3.5" fill="#fff" stroke="' + s.color + '" stroke-width="2"><title>' + esc(labels[i] + ' · ' + s.name + ': ' + (isMoney ? money(v) : v)) + '</title></circle>'; });
    });
    box.innerHTML = out + '</svg>';
  }
  function barChart(box, parts) {
    if (!box) return;
    var max = Math.max.apply(null, parts.map(function (p) { return p[1]; }).concat([1]));
    box.innerHTML = '<div class="hbars">' + parts.map(function (p) { return '<div class="hbar"><span>' + esc(p[0]) + '</span><div><i style="width:' + (p[1] / max * 100) + '%"></i></div><b>' + p[1] + '</b></div>'; }).join('') + '</div>';
  }

  /* ---------------- tasks (with "mine" filter) ---------------- */
  function tasksPage() {
    var mine = S.listState.tasksMine !== false;
    return listPage('tasks', { intro: 'Everything that needs doing, across all projects.', prefilter: mine ? function (r) { return String(r.Owner).toLowerCase() === S.me.email; } : null,
      buttons: '<div class="seg"><button class="seg-btn' + (mine ? ' on' : '') + '" data-mine="1">Mine</button><button class="seg-btn' + (mine ? '' : ' on') + '" data-mine="0">Everyone</button></div>',
      after: function () { view.addEventListener('click', function (e) { var m = e.target.closest('[data-mine]'); if (m) { S.listState.tasksMine = m.getAttribute('data-mine') === '1'; rerender(); } }); } });
  }
  function systemsPage() {
    return listPage('systems', { intro: 'Every website and business system we run or are building, with live links and status checks.',
      buttons: '<button class="btn btn--ghost btn--sm" data-check-all>' + ic('shield') + ' Check all now</button>',
      top: '<div class="sys-grid sys-grid--page" id="sys-cards"></div>',
      after: function (rows) {
        $('#sys-cards').innerHTML = rows.filter(function (s) { return s.Status !== 'Retired'; }).map(sysCard).join('');
        view.addEventListener('click', function (e) { if (e.target.closest('[data-check-all]')) api('checkSystems', {}).then(function (x) { var dn = x.checked.filter(function (c) { return !c.up; }); toast(x.checked.length + ' checked' + (dn.length ? ', ' + dn.length + ' not responding' : ', all responding'), dn.length ? 'bad' : 'ok'); rerender(); }).catch(fail); });
      } });
  }
  function subsPage() {
    var period = new Date().toISOString().slice(0, 7);
    return listPage('subscriptions', { intro: '24-month lease-to-own plans, care plans and hosting. Bill each month in one click.',
      buttons: can('subs.edit') && can('invoices.edit') ? '<button class="btn btn--cyan btn--sm" data-bill>' + ic('receipt') + ' Bill a month</button>' : '',
      after: function (rows) {
        var act = rows.filter(function (r) { return r.Status === 'Active'; });
        $('.page-intro p').insertAdjacentHTML('afterend', '<p class="mrr">Monthly recurring revenue: <b>' + money(act.reduce(function (s, r) { return s + Number(r.Monthly || 0); }, 0)) + '</b> from ' + act.length + ' active plan' + (act.length === 1 ? '' : 's') + '</p>');
        view.addEventListener('click', function (e) {
          if (!e.target.closest('[data-bill]')) return;
          var m = modal('<form><div class="modal-head"><h2 class="modal-title">Bill subscriptions</h2><button type="button" class="icon-btn" data-close>' + ic('close') + '</button></div><p class="text-muted">Creates one invoice per active subscription for the month (skips any already billed, not started yet, or with all months billed).</p><div class="form-group"><label>Month</label><input class="form-control" type="month" name="p" value="' + period + '"></div><div class="modal-actions"><button type="button" class="btn btn--ghost" data-close>Cancel</button><button class="btn btn--primary">Create invoices</button></div></form>', 'modal--sm');
          $('form', m.el).addEventListener('submit', function (ev) { ev.preventDefault(); api('billSubscriptions', { period: $('[name=p]', m.el).value }).then(function (x) { m.close(); invalidate('invoices'); toast(x.created.length + ' invoice(s) created for ' + x.period + (x.skipped.length ? ', ' + x.skipped.length + ' skipped' : '')); if (x.created.length) go('#/invoices'); }).catch(fail); });
        });
      } });
  }
  function paymentsPage() {
    return listPage('payments', { intro: 'Money received. Finance verifies each payment against the bank statement.',
      after: function () { if (!can('pay.verify')) return; $$('tr[data-href]').forEach(function (tr) { var r = S.lastRows.find(function (x) { return '#/payments/' + x.id === tr.getAttribute('data-href'); }); if (r && r.Status !== 'Verified') tr.lastChild.insertAdjacentHTML('beforeend', ' <button class="btn btn--ghost btn--sm" data-verify-row="' + esc(r.id) + '">Verify</button>'); });
        view.addEventListener('click', function (e) { var v = e.target.closest('[data-verify-row]'); if (v) { e.stopPropagation(); api('verifyPayment', { id: v.getAttribute('data-verify-row') }).then(function () { toast('Payment verified'); rerender(); }).catch(fail); } }, true); } });
  }

  /* ---------------- reports ---------------- */
  function reportsPage() {
    setTitle('Reports');
    var st = S.listState.report = S.listState.report || {};
    return api('report', { from: st.from, to: st.to }).then(function (d) {
      st.from = d.from; st.to = d.to;
      view.innerHTML = '<div class="page-intro"><div><h1>Reports</h1><p>Revenue, recurring income, money owed, pipeline, delivery and support.</p></div><div class="toolbar-right"><button class="btn btn--ghost btn--sm" data-print-rep>' + ic('file') + ' Print</button></div></div>' +
        '<section class="card report-range"><form class="toolbar" data-range><div class="toolbar-left"><label>From <input class="form-control" type="date" name="from" value="' + d.from + '"></label><label>To <input class="form-control" type="date" name="to" value="' + d.to + '"></label><button class="btn btn--primary btn--sm">Update</button></div>' +
        '<div class="toolbar-right">' + [['This month', 0], ['Last 3 months', 2], ['Last 6 months', 5], ['This year', 'y']].map(function (p) { return '<button type="button" class="btn btn--ghost btn--sm" data-preset="' + p[1] + '">' + p[0] + '</button>'; }).join('') + '</div></form>' +
        (d.winRate != null ? '<p class="mrr">Win rate in this period: <b>' + d.winRate + '%</b> of decided leads</p>' : '') + '</section>' +
        '<div class="report-grid">' + d.sections.map(function (s, i) {
          var maxCol = s.money && s.money.length ? s.money[0] : 1, mx = Math.max.apply(null, s.rows.map(function (r) { return Number(r[maxCol]) || 0; }).concat([1]));
          return '<section class="card"><div class="card-header"><h2 class="card-title">' + esc(s.title) + '</h2><button class="btn btn--ghost btn--sm" data-csv="' + i + '">CSV</button></div><div class="table-scroll"><table class="data-table"><thead><tr>' + s.columns.map(function (c, j) { return '<th' + (j ? ' class="num"' : '') + '>' + esc(c) + '</th>'; }).join('') + '</tr></thead><tbody>' +
            (s.rows.length ? s.rows.map(function (r) { return '<tr>' + r.map(function (v, j) { return '<td' + (j ? ' class="num"' : '') + '>' + (j === 0 ? esc(v) + (s.money && mx ? '<span class="rbar"><i style="width:' + ((Number(r[maxCol]) || 0) / mx * 100) + '%"></i></span>' : '') : s.money && s.money.indexOf(j) !== -1 ? money(v) : esc(v)) + '</td>'; }).join('') + '</tr>'; }).join('') : '<tr><td colspan="' + s.columns.length + '" class="table-empty">No data in this period.</td></tr>') +
            '</tbody>' + (s.totals ? '<tfoot><tr class="grand">' + s.totals.map(function (v, j) { return '<td' + (j ? ' class="num"' : '') + '>' + (s.money && s.money.indexOf(j) !== -1 ? money(v) : esc(v)) + '</td>'; }).join('') + '</tr></tfoot>' : '') + '</table></div></section>';
        }).join('') + '</div>';
      $('[data-range]').addEventListener('submit', function (e) { e.preventDefault(); st.from = e.target.from.value; st.to = e.target.to.value; rerender(); });
      view.addEventListener('click', function (e) {
        var p = e.target.closest('[data-preset]'); if (p) { var v = p.getAttribute('data-preset'), n = new Date(); var f = v === 'y' ? new Date(n.getFullYear(), 0, 1) : new Date(n.getFullYear(), n.getMonth() - Number(v), 1); st.from = f.getFullYear() + '-' + ('0' + (f.getMonth() + 1)).slice(-2) + '-01'; st.to = today(); rerender(); }
        var c = e.target.closest('[data-csv]'); if (c) { var s = d.sections[c.getAttribute('data-csv')]; download('report-' + s.id + '-' + d.from + '-to-' + d.to + '.csv', csv([s.columns].concat(s.rows).concat(s.totals ? [s.totals] : []))); }
        if (e.target.closest('[data-print-rep]')) window.print();
      });
    });
  }


  /* ---------------- quote builder: specification → automatic once-off and monthly quotations ---------------- */
  function quoteBuilderPage(presetLead) {
    setTitle('Quote builder');
    var E = window.estimateQuote_, O = window.SPEC_OPTIONS;
    if (typeof E !== 'function') { view.innerHTML = '<div class="empty"><p>The pricing engine did not load. Refresh the page.</p></div>'; return; }
    var isReq = /^REQ-/.test(presetLead || '');
    return Promise.all([refOptions('clients'), presetLead ? api('get', { entity: isReq ? 'requests' : 'leads', id: presetLead }).catch(function () { return null; }) : null]).then(function (res) {
      var clients = res[0], lead = !isReq && res[1] && res[1].record, req = isReq && res[1] && res[1].record;
      if (req) lead = { id: req.LeadID, ClientID: req.ClientID, Message: req.Message || '' };
      var spec = { need: 'new', industry: '', pages: 5, design: 'custom', features: [], timeline: 'flexible', notes: '' };
      if (req && req.SpecObj) Object.keys(req.SpecObj).forEach(function (k) { spec[k] = req.SpecObj[k]; });
      else if (lead) { var pre = window.parseSpecText_(lead.Message || ''); Object.keys(pre).forEach(function (k) { spec[k] = pre[k]; }); }
      var sel = function (name, list, v) { return '<select class="form-control" name="' + name + '">' + list.map(function (o) { return '<option value="' + esc(o[0]) + '"' + (String(o[0]) === String(v) ? ' selected' : '') + '>' + esc(o[1]) + '</option>'; }).join('') + '</select>'; };
      view.innerHTML = (req ? '<a class="back" href="#/requests/' + encodeURIComponent(req.id) + '">' + ic('arrow', 'flip') + ' Request ' + esc(req.id) + '</a>' : '') + '<div class="page-intro"><div><h1>' + (req ? 'Revise quotation for ' + esc(req.Name) : 'Quote builder') + '</h1><p>Enter what the client needs. The system picks the package and prices both options from the M-Tech price list: once-off and monthly subscription.</p></div></div>' +
        '<div class="qb-grid"><form class="card qb-form" data-qb>' +
        '<div class="form-grid">' +
        '<label class="form-group full"><span class="form-label">Client</span><select class="form-control" name="client" required><option value="">Choose a client…</option>' + clients.map(function (c) { return '<option value="' + esc(c[0]) + '"' + (lead && lead.ClientID === c[0] ? ' selected' : '') + '>' + esc(c[1]) + '</option>'; }).join('') + '</select>' +
        '<small class="form-hint">Not listed? Add the client first' + (lead ? '' : ', or start from a lead') + '.</small></label>' +
        '<label class="form-group full"><span class="form-label">Paste or type what they asked for (optional)</span><textarea class="form-control" name="desc" rows="3" placeholder="e.g. 8 page website for a guest house with online bookings and a gallery">' + esc(lead ? lead.Message : '') + '</textarea>' +
        '<button type="button" class="btn btn--ghost btn--sm qb-read" data-read>' + ic('bulb') + ' Fill in from this text</button></label>' +
        '<label class="form-group"><span class="form-label">What they need</span>' + sel('need', O.need, spec.need) + '</label>' +
        '<label class="form-group"><span class="form-label">Industry</span><input class="form-control" name="industry" maxlength="60" value="' + esc(spec.industry) + '"></label>' +
        '<label class="form-group"><span class="form-label">Number of pages</span><input class="form-control" type="number" min="1" max="200" name="pages" value="' + esc(spec.pages) + '"></label>' +
        '<label class="form-group"><span class="form-label">Design</span>' + sel('design', O.design, spec.design) + '</label>' +
        '<label class="form-group"><span class="form-label">Timeline</span>' + sel('timeline', O.timeline, spec.timeline) + '</label>' +
        '<div class="form-group full"><span class="form-label">Features</span><div class="qb-feats">' + O.features.map(function (f) { return '<label class="check"><input type="checkbox" name="f" value="' + f[0] + '"' + (spec.features.indexOf(f[0]) !== -1 ? ' checked' : '') + '> ' + esc(f[1]) + '</label>'; }).join('') + '</div></div>' +
        '<label class="form-group full"><span class="form-label">Other notes (saved with the specification)</span><textarea class="form-control" name="notes" rows="2">' + esc(spec.notes || '') + '</textarea></label>' +
        '</div></form><div class="qb-result" data-result></div></div>';
      var f = $('[data-qb]'), out = $('[data-result]');
      function read() {
        spec = { need: f.need.value, industry: f.industry.value, pages: Number(f.pages.value) || 5, design: f.design.value, timeline: f.timeline.value, notes: f.notes.value,
          features: $$('[name=f]:checked', f).map(function (x) { return x.value; }) };
        return spec;
      }
      function lineTable(lines, total, label) {
        return '<table class="data-table doc-table"><tbody>' + lines.map(function (l) { return '<tr><td>' + esc(l.d) + '</td><td class="num">' + money(l.p) + '</td></tr>'; }).join('') +
          '</tbody><tfoot><tr class="grand"><td>' + label + '</td><td class="num">' + money(total) + '</td></tr></tfoot></table>';
      }
      function draw() {
        var q = E(read()), o = q.onceOff, sb = q.subscription;
        out.innerHTML = '<section class="card qb-pack"><span class="card-sub">Recommended package</span><h2 class="card-title">' + esc(q.packageName) + '</h2><p class="text-muted">Because of ' + esc(q.reasons.join(', ')) + '.</p>' +
          (q.needsDiscovery ? '<p class="qb-warn">' + ic('info', 'ic-xs') + ' Starting estimate: confirm the full scope on a discovery call.</p>' : '') + '</section>' +
          '<section class="card"><div class="card-header"><h2 class="card-title">Option 1: Once-off</h2><b class="qb-big">' + (o.from ? 'from ' : '') + money(o.total) + '</b></div>' + lineTable(o.lines.map(function (l) { return { d: l.d.split(':')[0], p: l.p }; }), o.total, 'Total excl. VAT') +
          '<p class="text-muted qb-small">' + o.schedule.map(function (x) { return esc(x.label) + ' ' + money(x.amount); }).join(' · ') + '<br>Optional ' + esc(o.care.name) + ' ' + (o.care.from ? 'from ' : '') + money(o.care.monthly) + '/month.</p></section>' +
          '<section class="card"><div class="card-header"><h2 class="card-title">Option 2: Monthly subscription</h2><b class="qb-big">' + (sb.monthlyFrom ? 'from ' : '') + money(sb.monthly) + '<small>/month</small></b></div>' +
          '<p class="text-muted qb-small">' + esc(sb.plan) + ', ' + sb.termMonths + ' months' + (sb.includes.length ? '. Includes ' + esc(sb.includes.join(', ').toLowerCase()) : '') + '.</p>' +
          (sb.lines.length ? lineTable(sb.lines, sb.upfront || 0, 'Once-off before work starts') : '<p class="text-muted">Onboarding fee confirmed after the discovery call.</p>') + '</section>' +
          (can('quotes.edit') ? '<section class="card qb-actions"><label class="check"><input type="checkbox" name="mail"' + (can('quotes.approve') ? '' : ' disabled') + '> Email to the client straight away' + (can('quotes.approve') ? '' : ' (needs approval rights)') + '</label>' +
          '<div class="qb-btns"><button class="btn btn--primary btn--sm" data-make="both">Create both quotations</button><button class="btn btn--ghost btn--sm" data-make="onceoff">Once-off only</button><button class="btn btn--ghost btn--sm" data-make="subscription">Monthly only</button></div></section>' : '');
      }
      f.addEventListener('input', function (e) { if (e.target.name !== 'desc' && e.target.name !== 'client') draw(); });
      f.addEventListener('change', function (e) { if (e.target.name !== 'desc' && e.target.name !== 'client') draw(); });
      f.addEventListener('submit', function (e) { e.preventDefault(); });
      $('[data-read]').addEventListener('click', function () {
        var t = f.desc.value.trim(); if (!t) { toast('Type or paste their request first.', 'bad'); return; }
        var p = window.parseSpecText_(t);
        if (p.need) f.need.value = p.need; if (p.industry) f.industry.value = p.industry; if (p.pages) f.pages.value = p.pages; if (p.design) f.design.value = p.design; if (p.timeline) f.timeline.value = p.timeline;
        (p.features || []).forEach(function (x) { var c = $('[name=f][value="' + x + '"]', f); if (c) c.checked = true; });
        draw(); toast('Filled in from the text. Check the answers.');
      });
      out.addEventListener('click', function (e) {
        var b = e.target.closest('[data-make]'); if (!b) return;
        if (!f.client.value) { toast('Choose the client first.', 'bad'); f.client.focus(); return; }
        b.disabled = true;
        var mail = $('[name=mail]', out) && $('[name=mail]', out).checked;
        api('quoteFromSpec', { clientId: f.client.value, leadId: lead ? lead.id : '', requestId: req ? req.id : '', option: b.getAttribute('data-make'), spec: read() }).then(function (x) {
          invalidate('quotes');
          if (!mail) return x;
          return x.ids.reduce(function (pr, id) { return pr.then(function () { return api('sendQuote', { id: id }); }); }, Promise.resolve())
            .then(function () { return x; }, function (err) { x.mailError = err; return x; });
        }).then(function (x) {
          var what = x.ids.length > 1 ? 'Quotations ' + x.ids.join(' and ') : 'Quotation ' + x.ids[0];
          if (x.mailError) toast(what + ' created, but not emailed: ' + (x.mailError.message || 'email failed'), 'bad');
          else toast(what + (mail ? ' emailed' : ' created'));
          invalidate('requests'); go(req ? '#/requests/' + req.id : '#/quotes/' + x.ids[0]);
        })
          .catch(function (err) { b.disabled = false; fail(err); });
      });
      draw();
    });
  }

  /* ---------------- team and access ---------------- */
  function teamPage() {
    setTitle('Team and access');
    return Promise.all([api('listUsers'), api('listProfiles')]).then(function (res) {
      var users = res[0], P = res[1];
      var pname = {}; P.profiles.forEach(function (p) { pname[p.id] = p.name; });
      var staff = users.filter(function (u) { return u.role !== 'CLIENT'; });
      view.innerHTML = '<div class="page-intro"><div><h1>Team and access</h1><p>Staff accounts and what each access profile can see and do. Accounts that manage people, verify payments, change settings or delete records must use an authenticator app.</p></div><div class="toolbar-right">' + (can('users.manage') ? '<button class="btn btn--primary btn--sm" data-new-user>+ New staff account</button>' : '') + '</div></div>' +
        '<section class="card"><div class="table-scroll"><table class="data-table"><thead><tr><th>Name</th><th>Username</th><th>Access</th><th>Status</th><th>Authenticator</th><th>Last sign-in</th><th></th></tr></thead><tbody>' +
        staff.map(function (u) { return '<tr><td><span class="cell-person"><span class="avatar">' + initials(u.name || u.email) + '</span><span><b>' + esc(u.name || u.email) + '</b><small>' + esc(u.email) + (u.jobTitle ? ' · ' + esc(u.jobTitle) : '') + '</small></span></span></td><td>' + esc(u.username) + '</td><td>' + (u.role === 'SUPER_ADMIN' ? badge('Super admin') : u.profiles.map(function (p) { return '<span class="tag">' + esc(pname[p] || p) + '</span>'; }).join(' ')) + '</td><td>' + badge(u.status === 'active' ? (u.mustChangePassword ? 'Pending' : 'Active') : 'Suspended') + '</td><td>' + (u.mfa ? badge('On') : u.mfaRequired ? badge('Required') : '<span class="text-muted">Not needed</span>') + '</td><td>' + (u.lastLogin ? ago(u.lastLogin) : '<span class="text-muted">Never</span>') + '</td><td>' + (can('users.manage') && u.role !== 'SUPER_ADMIN' && u.email !== S.me.email ? '<button class="btn btn--ghost btn--sm" data-edit-user="' + esc(u.email) + '">Edit</button>' : '') + '</td></tr>'; }).join('') +
        '</tbody></table></div></section>' +
        '<div class="page-intro" style="margin-top:28px"><div><h2>Access profiles</h2><p>Built-in profiles can be edited (except Administrator). A person can hold more than one.</p></div><div class="toolbar-right">' + (can('profiles.manage') ? '<button class="btn btn--ghost btn--sm" data-new-profile>+ New profile</button>' : '') + '</div></div>' +
        '<div class="profile-grid">' + P.profiles.map(function (p) { return '<section class="card profile-card"><div class="card-header"><div><h3 class="card-title">' + esc(p.name) + '</h3><span class="card-sub">' + p.users + ' person' + (p.users === 1 ? '' : 's') + (p.locked ? ' · fixed' : p.builtIn ? ' · built-in' : '') + '</span></div>' + (can('profiles.manage') && !p.locked ? '<button class="btn btn--ghost btn--sm" data-edit-profile="' + esc(p.id) + '">Edit</button>' : '') + '</div><p class="text-muted">' + esc(p.description) + '</p><div class="perm-tags">' + p.perms.map(function (x) { var c = P.catalog.find(function (k) { return k.id === x; }); return '<span class="tag' + (c && c.kind === 'action' ? ' tag--act' : '') + '">' + esc(c ? c.label : x) + '</span>'; }).join('') + '</div></section>'; }).join('') + '</div>';
      view.addEventListener('click', function (e) {
        if (e.target.closest('[data-new-user]')) userForm(null, P);
        var eu = e.target.closest('[data-edit-user]'); if (eu) userForm(users.find(function (u) { return u.email === eu.getAttribute('data-edit-user'); }), P);
        if (e.target.closest('[data-new-profile]')) profileForm(null, P);
        var ep = e.target.closest('[data-edit-profile]'); if (ep) profileForm(P.profiles.find(function (p) { return p.id === ep.getAttribute('data-edit-profile'); }), P);
      });
    });
  }
  function tempPassword() { var c = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789', s = ''; var a = new Uint32Array(12); crypto.getRandomValues(a); for (var i = 0; i < 12; i++) s += c[a[i] % c.length]; return s.slice(0, 4) + '-' + s.slice(4, 8) + '-' + s.slice(8) + '7'; }
  function userForm(u, P) {
    var m = modal('<form novalidate><div class="modal-head"><h2 class="modal-title">' + (u ? 'Edit ' + esc(u.name || u.email) : 'New staff account') + '</h2><button type="button" class="icon-btn" data-close>' + ic('close') + '</button></div><p class="form-error alert alert--error" hidden></p><div class="form-grid">' +
      '<div class="form-group"><label>Name and surname *</label><input class="form-control" name="name" value="' + esc(u ? u.name : '') + '" required></div><div class="form-group"><label>Email *</label><input class="form-control" type="email" name="email" value="' + esc(u ? u.email : '') + '"' + (u ? ' readonly' : '') + ' required></div>' +
      '<div class="form-group"><label>Username (optional)</label><input class="form-control" name="username" value="' + esc(u ? u.username : '') + '"></div><div class="form-group"><label>Job title</label><input class="form-control" name="jobTitle" value="' + esc(u ? u.jobTitle : '') + '"></div>' +
      '<div class="form-group full"><label>Access profiles *</label><div class="check-grid">' + P.profiles.map(function (p) { return '<label class="choice"><input type="checkbox" name="profiles" value="' + esc(p.id) + '"' + (u && u.profiles.indexOf(p.id) !== -1 ? ' checked' : '') + '><span><b>' + esc(p.name) + '</b><small>' + esc(p.description) + '</small></span></label>'; }).join('') + '</div></div>' +
      '<div class="form-group"><label>' + (u ? 'New temporary password (optional)' : 'Temporary password *') + '</label><div class="pw-wrap"><input class="form-control" name="tempPassword" value="' + (u ? '' : tempPassword()) + '"><button type="button" data-gen>New</button></div><small class="text-muted">Give it to them privately. They must change it at first sign-in; it expires after 7 days.</small></div>' +
      (u ? '<div class="form-group"><label>Status</label><select class="form-control" name="status"><option value="active"' + (u.status === 'active' ? ' selected' : '') + '>Active</option><option value="disabled"' + (u.status === 'disabled' ? ' selected' : '') + '>Disabled (cannot sign in)</option></select></div>' : '') +
      '</div><div class="modal-actions">' + (u && u.mfa ? '<button type="button" class="btn btn--ghost danger" data-reset-mfa>Reset authenticator</button>' : '') + '<button type="button" class="btn btn--ghost" data-close>Cancel</button><button class="btn btn--primary">' + (u ? 'Save' : 'Create account') + '</button></div></form>', 'modal--lg');
    var f = $('form', m.el);
    f.addEventListener('click', function (e) {
      if (e.target.closest('[data-gen]')) f.tempPassword.value = tempPassword();
      if (e.target.closest('[data-reset-mfa]')) confirmBox('Reset the authenticator for ' + u.email + '? They will set it up again at next sign-in.', 'Reset').then(function (y) { if (y) api('resetUserMfa', { email: u.email }).then(function () { toast('Authenticator reset'); m.close(); rerender(); }).catch(fail); });
    });
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var body = { email: f.email.value.trim(), name: f.name.value.trim(), username: f.username.value.trim(), jobTitle: f.jobTitle.value.trim(), profiles: $$('[name=profiles]:checked', f).map(function (x) { return x.value; }), status: f.status ? f.status.value : 'active' };
      if (f.tempPassword.value) body.tempPassword = f.tempPassword.value;
      api('saveUser', body).then(function () { m.close(); toast(u ? 'Account saved' : 'Account created. Give them the temporary password: ' + (body.tempPassword || '')); rerender(); })
        .catch(function (x) { var er = $('.form-error', m.el); er.textContent = x.message; er.hidden = false; });
    });
  }
  function profileForm(p, P) {
    var groups = {}; P.catalog.forEach(function (c) { (groups[c.group] = groups[c.group] || []).push(c); });
    var m = modal('<form novalidate><div class="modal-head"><h2 class="modal-title">' + (p ? 'Edit profile' : 'New access profile') + '</h2><button type="button" class="icon-btn" data-close>' + ic('close') + '</button></div><p class="form-error alert alert--error" hidden></p><div class="form-grid">' +
      '<div class="form-group"><label>Name *</label><input class="form-control" name="name" value="' + esc(p ? p.name : '') + '"></div><div class="form-group"><label>Description</label><input class="form-control" name="description" value="' + esc(p ? p.description : '') + '"></div></div>' +
      Object.keys(groups).map(function (g) { return '<fieldset class="perm-group"><legend>' + esc(g) + '</legend>' + groups[g].map(function (c) { return '<label class="choice"><input type="checkbox" name="perm" value="' + c.id + '"' + (p && p.perms.indexOf(c.id) !== -1 ? ' checked' : '') + '><span><b>' + esc(c.label) + (c.kind === 'tab' ? ' <em>see</em>' : ' <em class="act">do</em>') + '</b><small>' + esc(c.help) + '</small></span></label>'; }).join('') + '</fieldset>'; }).join('') +
      '<div class="modal-actions">' + (p && !p.builtIn ? '<button type="button" class="btn btn--ghost danger" data-del-profile>Delete</button>' : '') + '<button type="button" class="btn btn--ghost" data-close>Cancel</button><button class="btn btn--primary">Save profile</button></div></form>', 'modal--lg');
    var f = $('form', m.el);
    f.addEventListener('click', function (e) { if (e.target.closest('[data-del-profile]')) api('deleteProfile', { id: p.id }).then(function () { m.close(); toast('Profile deleted'); rerender(); }).catch(fail); });
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      api('saveProfile', { profile: { id: p ? p.id : '', name: f.name.value, description: f.description.value, permissions: $$('[name=perm]:checked', f).map(function (x) { return x.value; }) } })
        .then(function () { m.close(); toast('Profile saved'); rerender(); }).catch(function (x) { var er = $('.form-error', m.el); er.textContent = x.message; er.hidden = false; });
    });
  }

  /* ---------------- activity, settings, account ---------------- */
  function activityPage() {
    setTitle('Activity log');
    return api('activity').then(function (rows) {
      view.innerHTML = '<div class="page-intro"><div><h1>Activity log</h1><p>Every change, sign-in and payment verification. The log cannot be edited.</p></div></div><section class="card"><div class="toolbar list-toolbar"><input type="search" class="form-control" data-q placeholder="Filter by person, action or record"></div><div data-list></div></section>';
      var draw = function (q) {
        var r = rows.filter(function (a) { return !q || JSON.stringify(a).toLowerCase().indexOf(q) !== -1; });
        $('[data-list]').innerHTML = '<div class="table-scroll"><table class="data-table"><thead><tr><th>When</th><th>Who</th><th>What</th><th>Record</th><th>Details</th></tr></thead><tbody>' + r.map(function (a) { return '<tr><td>' + date(a.time) + '<small>' + new Date(a.time).toTimeString().slice(0, 5) + '</small></td><td>' + esc(nm(a.actor) || a.actor) + '</td><td>' + esc(prettyAction(a.action)) + '</td><td><span class="ref">' + esc(a.target) + '</span></td><td class="wrap">' + esc(a.details) + '</td></tr>'; }).join('') + '</tbody></table></div>';
      };
      draw('');
      $('[data-q]').addEventListener('input', function (e) { draw(e.target.value.toLowerCase()); });
    });
  }
  function settingsPage() {
    setTitle('Settings');
    return api('settings').then(function (s) {
      S.settings = s;
      var groups = [['Company on documents', ['company_name', 'company_reg', 'company_vat_no', 'company_email', 'company_phone', 'company_address']], ['VAT and terms', ['vat_registered', 'vat_rate', 'invoice_terms_days', 'quote_valid_days', 'terms_url', 'document_footer']], ['Website assistant and dashboard', ['whatsapp_number', 'notify_email', 'monthly_target']], ['Bank details on invoices', ['bank_name', 'bank_account_name', 'bank_account_no', 'bank_branch']]];
      view.innerHTML = '<div class="page-intro"><div><h1>Settings</h1><p>Details printed on quotations and invoices. Bank details are stored in the private Google Sheet, never in the website code.</p></div></div>' +
        '<form class="settings-form" novalidate><div class="settings-grid">' + groups.map(function (g) { return '<section class="card"><div class="card-header"><h2 class="card-title">' + g[0] + '</h2></div>' + g[1].filter(function (k) { return k in s.values; }).map(function (k) {
          var v = s.values[k];
          var input = k === 'vat_registered' ? '<select class="form-control" name="' + k + '"><option value="no"' + (v !== 'yes' ? ' selected' : '') + '>No (no VAT on documents)</option><option value="yes"' + (v === 'yes' ? ' selected' : '') + '>Yes</option></select>' : k === 'document_footer' || k === 'company_address' ? '<textarea class="form-control" name="' + k + '" rows="2">' + esc(v) + '</textarea>' : '<input class="form-control" name="' + k + '" value="' + esc(v) + '">';
          return '<div class="form-group"><label>' + esc(s.labels[k]) + '</label>' + input + '</div>'; }).join('') + '</section>'; }).join('') +
        '<section class="card"><div class="card-header"><h2 class="card-title">Connection</h2></div><p>' + (A.demo ? badge('Demo') + ' Running in this browser with demo data. Connect the Google backend to go live (backend/SETUP.md).' : badge('Live') + ' Connected to the Google Apps Script backend.') + '</p><p class="text-muted">Backend version ' + esc(s.version) + '</p>' + (A.demo ? '<button type="button" class="btn btn--ghost btn--sm" data-reset-demo>Reset demo data</button>' : '') + '</section></div>' +
        (s.canEdit ? '<div class="sticky-save"><button class="btn btn--primary">Save settings</button></div>' : '') + '</form>';
      if (!s.canEdit) $$('.settings-form input, .settings-form select, .settings-form textarea').forEach(function (i) { i.disabled = true; });
      $('.settings-form').addEventListener('submit', function (e) { e.preventDefault(); var vals = {}; $$('[name]', e.target).forEach(function (i) { vals[i.name] = i.value; }); api('saveSettings', { values: vals }).then(function () { toast('Settings saved'); return api('settings'); }).then(function (x) { S.settings = x; }).catch(fail); });
      view.addEventListener('click', function (e) { if (e.target.closest('[data-reset-demo]')) confirmBox('Reset the demo to its starting data?', 'Reset').then(function (y) { if (y) A.resetDemo().then(function () { location.href = BASE + '/portal/login/'; }); }); });
    });
  }
  function accountPage() {
    setTitle('My account');
    var me = S.me;
    view.innerHTML = '<div class="page-intro"><div><h1>My account</h1><p>Your details, password and Face ID sign-in.</p></div></div><div class="settings-grid"><section class="card"><div class="card-header"><h2 class="card-title">' + esc(me.name || me.email) + '</h2></div><div class="detail-fields"><div><div class="detail-field-label">Email</div><div class="detail-field-value">' + esc(me.email) + '</div></div><div><div class="detail-field-label">Username</div><div class="detail-field-value">' + esc(me.username || '–') + '</div></div><div><div class="detail-field-label">Role</div><div class="detail-field-value">' + esc(roleLabel(me)) + '</div></div><div><div class="detail-field-label">Authenticator</div><div class="detail-field-value">' + (me.mfaEnabled ? 'On' : me.mfaRequired ? 'Required' : 'Not needed for your access') + '</div></div></div></section>' +
      '<section class="card"><div class="card-header"><h2 class="card-title">Change password</h2></div><form id="pw-form" novalidate><p class="form-error alert alert--error" hidden></p><div class="form-group"><label>Current password</label><input class="form-control" type="password" name="current" autocomplete="current-password"></div><div class="form-group"><label>New password</label><input class="form-control" type="password" name="password" autocomplete="new-password" minlength="10"></div><div class="form-group"><label>Type it again</label><input class="form-control" type="password" name="password2" autocomplete="new-password"></div><button class="btn btn--primary">Change password</button><p class="card-sub">Other devices are signed out when you change it.</p></form></section></div>';
    $('#pw-form').addEventListener('submit', function (e) {
      e.preventDefault(); var f = e.target, er = $('.form-error', f); er.hidden = true;
      if (f.password.value !== f.password2.value) { er.textContent = 'The two new passwords are not the same.'; er.hidden = false; return; }
      api('changeMyPassword', { current: f.current.value, password: f.password.value }).then(function () { f.reset(); toast('Password changed'); }).catch(function (x) { er.textContent = x.message; er.hidden = false; });
    });
    if (!A.demo) passkeyCard();
    return Promise.resolve();
  }
  /* Face ID / Touch ID: passkeys on my devices */
  function passkeyCard() {
    var grid = $('.settings-grid', view); if (!grid) return;
    var P = A.passkey || { supported: false, label: 'passkey' };
    var card = document.createElement('section'); card.className = 'card pk-card';
    grid.appendChild(card);
    var draw = function () {
      api('myPasskeys').then(function (d) {
        card.innerHTML = '<div class="card-header"><h2 class="card-title">' + esc(P.label === 'passkey' ? 'Passkeys' : P.label + ' and passkeys') + '</h2></div>' +
          '<p class="text-muted">Sign in with one look or touch instead of your password and authenticator code. Your face or fingerprint stays on your device; we keep only a public key.</p>' +
          (d.passkeys.length ? '<ul class="pk-list">' + d.passkeys.map(function (p) { return '<li><span><b>' + esc(p.name) + '</b><small>Added ' + esc(p.created) + (p.lastUsed ? ' · last used ' + esc(p.lastUsed) : ' · not used yet') + '</small></span><button type="button" class="btn btn--ghost btn--sm" data-pk-remove="' + esc(p.id) + '">Remove</button></li>'; }).join('') + '</ul>' : '<p><b>No passkeys yet.</b></p>') +
          (P.supported ? '<button type="button" class="btn btn--primary btn--sm" data-pk-add>Add ' + esc(P.label) + ' on this device</button><p class="form-error alert alert--error" hidden></p>' : '<p class="text-muted">This browser cannot make passkeys. Open the Operations Centre in Safari, Chrome or Edge on your phone or computer.</p>');
      }).catch(function (x) { card.innerHTML = '<p class="text-muted">' + esc(x.message) + '</p>'; });
    };
    card.addEventListener('click', function (e) {
      var add = e.target.closest('[data-pk-add]'), rm = e.target.closest('[data-pk-remove]'), er = $('.form-error', card);
      if (add) { add.disabled = true; if (er) er.hidden = true;
        P.register(A.token()).then(function (r) { try { localStorage.setItem('mtech-pk-offer', 'yes'); } catch (x) { } toast(P.label + ' added for ' + r.name); draw(); })
          .catch(function (x) { add.disabled = false; if (er) { er.textContent = x.message; er.hidden = false; } }); }
      if (rm) confirmBox('Remove this passkey? That device will need your password and authenticator code next time.', 'Remove').then(function (y) { if (y) api('removePasskey', { id: rm.getAttribute('data-pk-remove') }).then(function () { toast('Passkey removed'); draw(); }).catch(fail); });
    });
    draw();
  }
  function roleLabel(me) { if (me.role === 'SUPER_ADMIN') return 'Super admin (owner)'; return (me.jobTitle ? me.jobTitle + ' · ' : '') + (me.profiles || []).join(', '); }

  /* ---------------- search ---------------- */
  var ROUTE_OF = { tickets: 'tickets' };
  function wireSearch() {
    var inp = $('#ops-search'), box = $('#search-results'), timer;
    inp.addEventListener('input', function () {
      clearTimeout(timer); var q = inp.value.trim();
      if (q.length < 2) { box.hidden = true; return; }
      timer = setTimeout(function () {
        api('search', { q: q }).then(function (d) {
          box.innerHTML = d.results.length ? d.results.map(function (r) { return '<a href="#/' + (ROUTE_OF[r.entity] || r.entity) + '/' + encodeURIComponent(r.id) + '"><span class="tag">' + esc(LABEL[r.entity]) + '</span><b>' + esc(r.title) + '</b><small>' + esc(r.id) + (r.sub ? ' · ' + esc(r.sub) : '') + '</small></a>'; }).join('') : '<p class="text-muted">No matches.</p>';
          box.hidden = false;
        }).catch(function () { });
      }, 250);
    });
    box.addEventListener('click', function () { box.hidden = true; inp.value = ''; });
    document.addEventListener('click', function (e) { if (!e.target.closest('.top-search')) box.hidden = true; });
    inp.addEventListener('keydown', function (e) { if (e.key === 'Escape') { box.hidden = true; inp.blur(); } if (e.key === 'Enter') { var a = $('a', box); if (a) { a.click(); location.hash = a.getAttribute('href'); } } });
  }

  /* ---------------- router ---------------- */
  var ROUTES = {
    dashboard: [dashboard, 'dashboard.view'], leads: ['leads', 'leads.view'], clients: ['clients', 'clients.view'], projects: ['projects', 'projects.view'], tasks: [tasksPage, 'projects.view'],
    requests: ['requests', 'leads.view'], systems: [systemsPage, 'systems.view'], systemDocs: [docsPage, 'systems.view'], tickets: ['tickets', 'support.view'], quotes: ['quotes', 'quotes.view'], 'quote-builder': [quoteBuilderPage, 'quotes.edit'], invoices: ['invoices', 'invoices.view'], payments: [paymentsPage, 'invoices.view'],
    subscriptions: [subsPage, 'subs.view'], reports: [reportsPage, 'reports.view'], team: [teamPage, 'users.view'], activity: [activityPage, 'audit.view'], settings: [settingsPage, 'settings.view'], account: [accountPage, null],
  };
  var INTRO = { leads: 'Enquiries and opportunities, from first contact to won or lost. Website enquiries arrive here automatically.', clients: 'Everyone we work for, with their projects, systems, money and plans.',
    projects: 'All work in progress and done. Switch to the board to see every project by stage.', tickets: 'Client support requests and the time spent on them.', requests: 'Everything clients send through M-Tech Assist on the website, whether they asked for it by email or WhatsApp. Check it, talk to the client, revise and confirm.',
    quotes: 'Prepare, send and close quotations. Accepted quotations become invoices.', invoices: 'Deposits, milestones, final invoices and monthly billing, with what is still owed.' };
  function go(h) { if (location.hash === h) rerender(); else location.hash = h; }
  function rerender() { route(); }
  function route() {
    var parts = (location.hash || '#/dashboard').replace(/^#\/?/, '').split('/').map(decodeURIComponent);
    var name = parts[0] || 'dashboard', id = parts[1];
    var r = ROUTES[name];
    if (PROFILE && PROFILE.hide.indexOf(name) !== -1) { location.hash = '#/dashboard'; return; }
    if (!r || (r[1] && !can(r[1]))) { var first = NAV.reduce(function (a, g) { return a.concat(g.items); }, []).find(function (i) { return can(i[3]); }); if (name !== (first && first[0])) { location.hash = '#/' + (first ? first[0] : 'account'); return; } }
    setActive(name);
    document.body.classList.remove('side-open');
    var fresh = view.cloneNode(false); view.parentNode.replaceChild(fresh, view); view = fresh; // drop old listeners
    view.innerHTML = name === 'dashboard' || !name
      ? '<div class="skel"><div class="skel-line w40"></div><div class="skel-line w60"></div><div class="skel-grid"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><div class="skel-row"><i></i><i></i></div></div>'
      : '<div class="skel"><div class="skel-line w30"></div><div class="skel-line w50"></div><div class="skel-table"><i></i><i></i><i></i><i></i><i></i><i></i></div></div>';
    var p = id && ENTITY_ROUTE[name] ? detailPage(ENTITY_ROUTE[name], id) : typeof r[0] === 'function' ? r[0](id) : listPage(r[0], { intro: INTRO[r[0]] });
    Promise.resolve(p).then(function () { view.focus({ preventScroll: true }); window.scrollTo(0, 0); }).catch(function (e) { view.innerHTML = '<div class="empty">' + ic('info') + '<p>' + esc(e.message || 'Could not load this page.') + '</p><a class="btn btn--ghost btn--sm" href="#/dashboard">Back to the dashboard</a></div>'; });
  }
  var ENTITY_ROUTE = { requests: 'requests', leads: 'leads', clients: 'clients', projects: 'projects', tasks: 'tasks', systems: 'systems', systemDocs: 'systemDocs', tickets: 'tickets', quotes: 'quotes', invoices: 'invoices', payments: 'payments', subscriptions: 'subscriptions' };

  /* ---------------- start ---------------- */
  S.listState = {};
  document.addEventListener('click', function (e) {
    var tr = e.target.closest('tr[data-href]');
    if (tr && !e.target.closest('a,button,select,input')) location.hash = tr.getAttribute('data-href');
  });
  document.addEventListener('keydown', function (e) { var tr = e.target.closest && e.target.closest('tr[data-href]'); if (tr && e.key === 'Enter') location.hash = tr.getAttribute('data-href'); });
  $('#side-toggle').addEventListener('click', function () { document.body.classList.toggle('side-open'); });
  $('#side-scrim').addEventListener('click', function () { document.body.classList.remove('side-open'); });
  // light/dark switch is handled by js/theme-init.js (shared with the website)

  /* ---------------- showcase profiles: each demo business gets its own menu, words, stages, colours and logo ---------------- */
  var PROFILES = {
    construction: {
      brand: ['NB', 'Ndlovu Builders', 'Construction management'], kind: 'construction company',
      intro: 'Here is what is happening on site and in the office: jobs in progress, quotes out, progress payments and call-outs.',
      hide: ['systems', 'quote-builder'],
      groups: { Pipeline: 'Sales', Delivery: 'Site work', Finance: 'Money', Company: 'Company' },
      nav: { requests: ['Quote requests', 'mail'], leads: ['Enquiries', 'users'], projects: ['Jobs', 'layers'], tasks: ['Job tasks', 'check'], tickets: ['Call-outs and defects', 'handshake'], subscriptions: ['Maintenance contracts', 'calendar'] },
      words: [['website requests', 'quote requests'], ['website request', 'quote request'], ['projects', 'jobs'], ['project', 'job'], ['leads', 'enquiries'], ['lead', 'enquiry'], ['open support tickets', 'open call-outs'], ['support tickets', 'call-outs'], ['support ticket', 'call-out'], ['tickets', 'call-outs'], ['ticket', 'call-out'], ['subscriptions', 'maintenance contracts'], ['subscription', 'maintenance contract'], ['monthly recurring', 'contract income'], ['packages asked for', 'work asked for']],
      values: { Discovery: 'Site visit', Design: 'Plans and approvals', Build: 'Construction', Testing: 'Inspection', Launch: 'Handover', Support: 'Defects period', 'Discovery call': 'Site visit', 'Proposal sent': 'Quote sent' },
      hideKpi: ['Systems live'], hideSections: ['Our systems'],
      tour: [['#/dashboard', '.kpi-grid', 'Your business at a glance', 'Quote requests, enquiries, jobs on site, money owed and call-outs, all on one screen.'],
        ['#/dashboard', '.proglist', 'Job progress', 'Every active job with its stage, how many tasks are done and whether it is running late.'],
        ['#/requests', '#ops-view .card', 'Quote requests', 'Requests from the website land here. Price them, send the quotation and follow up.'],
        ['#/projects', '#ops-view .card', 'Jobs', 'Each job from site visit to handover, with its tasks, team and due date.'],
        ['#/invoices', '#ops-view .card', 'Progress payments', 'Deposits and progress payments per job, with overdue invoices flagged.'],
        ['#/tickets', '#ops-view .card', 'Call-outs and defects', 'Client call-outs and defects during the warranty period, so nothing is forgotten.']]
    },
    salon: {
      brand: ['GS', 'Glow Studio', 'Salon and spa'], kind: 'beauty salon',
      intro: 'Today at the studio: booking requests, upcoming bookings and events, memberships and payments.',
      hide: ['systems', 'tasks', 'tickets', 'quote-builder'],
      groups: { Pipeline: 'Clients', Delivery: 'Bookings', Finance: 'Money', Company: 'Studio' },
      nav: { requests: ['Booking requests', 'calendar'], leads: ['Enquiries', 'users'], clients: ['Clients', 'user'], projects: ['Bookings and events', 'star'], quotes: ['Package quotes', 'file'], subscriptions: ['Memberships', 'users'] },
      words: [['website requests', 'booking requests'], ['website request', 'booking request'], ['projects', 'bookings'], ['project', 'booking'], ['leads', 'enquiries'], ['lead', 'enquiry'], ['subscriptions', 'memberships'], ['subscription', 'membership'], ['monthly recurring', 'membership income'], ['quotations', 'quotes'], ['quotation', 'quote'], ['packages asked for', 'treatments asked for']],
      values: { Discovery: 'Enquiry', Design: 'Consultation', Build: 'Confirmed', Testing: 'Trial run', Launch: 'Event day', Support: 'Aftercare', 'Discovery call': 'Consultation', 'Proposal sent': 'Quote sent', 'Custom': 'Membership' },
      hideKpi: ['Systems live', 'My open tasks', 'Open support tickets'], hideSections: ['Our systems', 'My tasks', 'Next 14 days', 'Project progress'],
      tour: [['#/dashboard', '.kpi-grid', 'The studio at a glance', 'Booking requests, enquiries, upcoming bookings, membership income and payments.'],
        ['#/requests', '#ops-view .card', 'Booking requests', 'Requests from the website and WhatsApp land here with the treatment and price.'],
        ['#/projects', '#ops-view .card', 'Bookings and events', 'Bridal parties, wellness days and promotions, from enquiry to aftercare.'],
        ['#/subscriptions', '#ops-view .card', 'Memberships', 'Monthly memberships billed automatically, with who is active and who is due.'],
        ['#/clients', '#ops-view .card', 'Client history', 'Every client with their bookings, quotes and payments in one place.']]
    },
    travel: {
      brand: ['KT', 'Kruger Trails Tours', 'Tours and safaris'], kind: 'tour operator',
      intro: 'Your trips at a glance: new trip requests, tours being planned, deposits due and corporate accounts.',
      hide: ['systems', 'tickets', 'quote-builder'],
      groups: { Pipeline: 'Sales', Delivery: 'Tours', Finance: 'Money', Company: 'Company' },
      nav: { requests: ['Trip requests', 'compass'], leads: ['Enquiries', 'users'], clients: ['Guests and accounts', 'users'], projects: ['Tours', 'compass'], tasks: ['Trip checklists', 'check'], subscriptions: ['Corporate accounts', 'briefcase'] },
      words: [['website requests', 'trip requests'], ['website request', 'trip request'], ['projects', 'tours'], ['project', 'tour'], ['leads', 'enquiries'], ['lead', 'enquiry'], ['my open tasks', 'my open checklist items'], ['tasks', 'checklist items'], ['task', 'checklist item'], ['subscriptions', 'corporate accounts'], ['subscription', 'corporate account'], ['monthly recurring', 'account income'], ['clients', 'guests'], ['client', 'guest'], ['packages asked for', 'trips asked for']],
      values: { Discovery: 'Enquiry', Design: 'Planning', Build: 'Booked', Testing: 'Final checks', Launch: 'On tour', Support: 'Follow-up', 'Discovery call': 'Call back', 'Proposal sent': 'Quote sent', 'Custom': 'Corporate' },
      hideKpi: ['Systems live', 'Open support tickets'], hideSections: ['Our systems'],
      tour: [['#/dashboard', '.kpi-grid', 'Your trips at a glance', 'Trip requests, enquiries, tours being planned, deposits and corporate income.'],
        ['#/requests', '#ops-view .card', 'Trip requests', 'Requests from the website land here with the dates, group size and price.'],
        ['#/projects', '#ops-view .card', 'Tours', 'Each tour from enquiry to follow-up, with its checklist: lodges, permits, guides and transfers.'],
        ['#/invoices', '#ops-view .card', 'Deposits and balances', 'Deposits and balances per tour, with overdue payments flagged.'],
        ['#/reports', '#ops-view', 'Reports', 'Bookings, revenue and busy months, ready to export.']]
    },
    retail: {
      brand: ['MT', 'Mzansi Threads', 'Clothing and printing'], kind: 'retail and online shop',
      intro: 'Today in the shop: new order requests, orders in production, customer queries and money in.',
      hide: ['systems', 'tasks', 'subscriptions', 'quote-builder'],
      groups: { Pipeline: 'Sales', Delivery: 'Orders', Finance: 'Money', Company: 'Shop' },
      nav: { requests: ['Order requests', 'mail'], leads: ['Sales leads', 'users'], clients: ['Customers', 'users'], projects: ['Orders', 'briefcase'], tickets: ['Customer queries', 'handshake'] },
      words: [['website requests', 'order requests'], ['website request', 'order request'], ['projects', 'orders'], ['project', 'order'], ['clients', 'customers'], ['client', 'customer'], ['open support tickets', 'open customer queries'], ['support tickets', 'customer queries'], ['support ticket', 'customer query'], ['tickets', 'customer queries'], ['ticket', 'customer query'], ['packages asked for', 'products asked for']],
      values: { Discovery: 'New order', Design: 'Artwork', Build: 'In production', Testing: 'Quality check', Launch: 'Dispatched', Support: 'Delivered', 'Discovery call': 'Sample request', 'Proposal sent': 'Quote sent' },
      hideKpi: ['Systems live', 'My open tasks', 'Monthly recurring'], hideSections: ['Our systems', 'My tasks', 'Next 14 days', 'Project progress'],
      tour: [['#/dashboard', '.kpi-grid', 'The shop at a glance', 'Order requests, sales leads, orders in production, money owed and customer queries.'],
        ['#/requests', '#ops-view .card', 'Order requests', 'Bulk and custom orders from the website and WhatsApp land here.'],
        ['#/projects', '#ops-view .card', 'Orders', 'Every order from artwork to production, quality check and dispatch.'],
        ['#/tickets', '#ops-view .card', 'Customer queries', 'Returns, sizing and delivery questions, assigned and tracked to the end.'],
        ['#/invoices', '#ops-view .card', 'Invoices and payments', 'Deposits for big orders and payments, with overdue invoices flagged.']]
    },
  };
  var PROFILE = null;
  function applyProfile(key) {
    var P = PROFILES[key]; if (!P) return;
    PROFILE = P;
    document.documentElement.setAttribute('data-showcase', key);
    var b = $('.sidebar-brand');
    if (b) b.innerHTML = '<a href="#/dashboard" class="sc-brand"><span class="sc-mark">' + esc(P.brand[0]) + '</span><span><b>' + esc(P.brand[1]) + '</b><small>' + esc(P.brand[2]) + '</small></span></a><small>Demo · built by M-Tech</small>';
    NAV.forEach(function (g) {
      if (P.groups[g.g]) g.g = P.groups[g.g];
      g.items = g.items.filter(function (i) { return P.hide.indexOf(i[0]) === -1; }).map(function (i) { var n = P.nav[i[0]]; return n ? [i[0], n[0], n[1] || i[2], i[3]] : i; });
    });
    if (P.tour) TOUR = P.tour;
    // words, stage names and hidden parts, applied to whatever the app draws
    var words = P.words.concat([['m-tech assist', 'the website assistant']]).map(function (w) { return [new RegExp('\\b' + w[0].replace(/[-]/g, '\\-') + '\\b', 'gi'), w[1]]; });
    var fix = function (str) {
      return words.reduce(function (s, w) { return s.replace(w[0], function (m) { var r = w[1]; return m[0] === m[0].toUpperCase() && m[0] !== m[0].toLowerCase() ? r[0].toUpperCase() + r.slice(1) : r; }); }, str);
    };
    var done = new WeakSet();
    var tidy = function (root) {
      // hide parts that do not belong to this kind of business
      P.hide.forEach(function (h) { $$('a[href^="#/' + h + '"],[data-q-new="' + h + '"]', root).forEach(function (a) { if (!a.closest('#ops-nav')) a.remove(); }); });
      $$('.kpi', root).forEach(function (k) { var l = $('.kpi-label', k); if (l && !done.has(l.firstChild) && P.hideKpi.some(function (x) { return l.textContent.indexOf(x) === 0; })) k.remove(); });
      $$('.card', root).forEach(function (c) { var t = $('.card-title', c); if (t && !done.has(t.firstChild) && P.hideSections.some(function (x) { return t.textContent.trim().indexOf(x) === 0; })) c.remove(); });
      $$('.badge, option, .stage-label, .board-head b, .funnel-label, .proglist-top .badge', root).forEach(function (e) { var v = e.textContent.trim(); if (P.values[v]) e.textContent = P.values[v]; });
      var tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), n, list = [];
      while ((n = tw.nextNode())) { if (!done.has(n) && n.nodeValue.trim() && !(n.parentNode && /^(SCRIPT|STYLE|TEXTAREA)$/.test(n.parentNode.nodeName)) && !(n.parentNode.closest && n.parentNode.closest('.showcase-bar,.sc-bubble,.tour-pop'))) list.push(n); }
      list.forEach(function (t) { var v = fix(t.nodeValue); if (v !== t.nodeValue) t.nodeValue = v; done.add(t); });
      $$('input[placeholder]', root).forEach(function (i) { i.placeholder = fix(i.placeholder); });
    };
    var shell = $('.app-shell') || document.body, busy = false;
    new MutationObserver(function () { if (busy) return; busy = true; try { tidy(shell); document.title = fix(document.title).replace('M-Tech Operations Centre', P.brand[1] + ' (demo)'); } finally { busy = false; } })
      .observe(shell, { childList: true, subtree: true });
    tidy(shell);
  }
  function showBubble(key) {
    var P = PROFILES[key], kind = P ? P.kind : 'services business', name = P ? P.brand[1] : 'M-Tech';
    var w = document.createElement('div'); w.className = 'sc-bubble';
    w.innerHTML = '<button type="button" class="sc-bubble-btn" aria-label="About this demo"><span class="sc-dot"></span>M</button>' +
      '<div class="sc-bubble-card" role="status"><button type="button" class="sc-x" aria-label="Close">&times;</button><b>Every business is different</b>' +
      '<p>This is a demo for a ' + esc(kind) + ' (' + esc(name) + '). We build each system to its own specification: the menu, the words, the steps, the colours and the logo all follow how that business works.</p>' +
      '<p class="sc-small">Everything here is sample data marked "(demo)". Nothing is saved or sent.</p>' +
      '<div class="sc-acts"><a class="btn btn--primary btn--sm" href="' + BASE + '/contact/">Get a system like this</a><button type="button" class="btn btn--ghost btn--sm" data-sc-tour>Take the tour</button></div></div>';
    document.body.appendChild(w);
    var open = function (on) { w.classList.toggle('open', on); };
    w.addEventListener('click', function (e) {
      if (e.target.closest('.sc-x')) open(false);
      else if (e.target.closest('.sc-bubble-btn')) open(!w.classList.contains('open'));
      else if (e.target.closest('[data-sc-tour]')) { open(false); startTour(); }
    });
    var k = 'mtech-bubble-' + key, seen = false; try { seen = sessionStorage.getItem(k) === '1'; sessionStorage.setItem(k, '1'); } catch (x) { seen = true; }
    setTimeout(function () { w.classList.add('ready'); if (!seen) setTimeout(function () { if (!$('.tour-layer')) open(true); else { var t = setInterval(function () { if (!$('.tour-layer')) { clearInterval(t); open(true); } }, 800); } }, 600); }, 400);
  }

  /* ---------------- guided tour (used in the showcase demo) ---------------- */
  var TOUR = [
    ['#/dashboard', '.kpi-grid', 'Everything at a glance', 'The dashboard pulls together leads, projects, money and systems. Every card opens the detail behind it.'],
    ['#/dashboard', '.funnel', 'See where sales come from', 'The sales funnel follows enquiries through to accepted quotations, with the win rate and average deal size.'],
    ['#/dashboard', '.target-card', 'Track the month', 'Money collected against the monthly target, updated as payments are recorded.'],
    ['#/requests', '#ops-view .card', 'Requests from the website', 'Every request from the website assistant lands here, whether the client chose email or WhatsApp. Staff add updates, revise and confirm.'],
    ['#/leads', '#ops-view .card', 'Sales pipeline', 'Leads move from New to Won. Switch to the board view to drag the picture into focus.'],
    ['#/projects', '#ops-view .card', 'Projects and tasks', 'Each job has its stage, health, due date and task list. When a client accepts a quotation online, the project and tasks are created automatically.'],
    ['#/invoices', '#ops-view .card', 'Invoices and payments', 'Deposits, progress payments and subscriptions. Overdue invoices are flagged and payments are verified by finance.'],
    ['#/reports', '#ops-view', 'Reports', 'Revenue, pipeline, workload and support reports for any period, ready to export.'],
  ];
  function startTour() {
    var i = 0, layer = document.createElement('div'); layer.className = 'tour-layer';
    layer.innerHTML = '<div class="tour-spot"></div><div class="tour-pop" role="dialog" aria-live="polite"><span class="tour-step"></span><h3></h3><p></p><div class="tour-acts"><button type="button" class="btn btn--ghost btn--sm" data-t="skip">Skip</button><span><button type="button" class="btn btn--ghost btn--sm" data-t="back">Back</button><button type="button" class="btn btn--primary btn--sm" data-t="next">Next</button></span></div></div>';
    document.body.appendChild(layer);
    var spot = $('.tour-spot', layer), pop = $('.tour-pop', layer);
    function place() {
      var st = TOUR[i], el = document.querySelector(st[1]);
      $('.tour-step', pop).textContent = (i + 1) + ' of ' + TOUR.length; $('h3', pop).textContent = st[2]; $('p', pop).textContent = st[3];
      $('[data-t=back]', pop).disabled = i === 0; $('[data-t=next]', pop).textContent = i === TOUR.length - 1 ? 'Finish' : 'Next';
      if (!el) { spot.style.opacity = 0; pop.className = 'tour-pop tour-pop--center'; return; }
      var html = document.documentElement, prev = html.style.scrollBehavior; html.style.scrollBehavior = 'auto';
      el.scrollIntoView({ block: el.getBoundingClientRect().height > window.innerHeight * 0.6 ? 'start' : 'center', behavior: 'instant' });
      window.scrollBy(0, el.getBoundingClientRect().top < 90 ? -(90 - el.getBoundingClientRect().top) : 0); html.style.scrollBehavior = prev;
      var r = el.getBoundingClientRect(), pad = 8, h = Math.min(r.height, window.innerHeight * 0.6);
      spot.style.opacity = 1; spot.style.left = (r.left - pad) + 'px'; spot.style.top = (r.top - pad) + 'px'; spot.style.width = (r.width + pad * 2) + 'px'; spot.style.height = (h + pad * 2) + 'px';
      pop.className = 'tour-pop';
      var below = r.top + h + 16 + 200 < window.innerHeight, w = Math.min(360, window.innerWidth - 24);
      pop.style.left = Math.max(12, Math.min(r.left, window.innerWidth - w - 12)) + 'px';
      var top = below ? r.top + h + 18 : r.top - 18 - pop.offsetHeight;
      if (top < 12 || top + pop.offsetHeight > window.innerHeight - 12) top = Math.max(12, window.innerHeight - pop.offsetHeight - 16);
      pop.style.top = top + 'px';
    }
    function show() {
      var st = TOUR[i];
      if (location.hash.split('?')[0] !== st[0]) { location.hash = st[0]; }
      var tries = 0; (function wait() { if (document.querySelector(st[1]) || tries++ > 30) setTimeout(place, 120); else setTimeout(wait, 100); })();
    }
    function end() { layer.remove(); window.removeEventListener('resize', place); }
    layer.addEventListener('click', function (e) {
      var b = e.target.closest('[data-t]'); if (!b) return;
      var t = b.getAttribute('data-t');
      if (t === 'skip') return end();
      if (t === 'back' && i > 0) { i--; show(); }
      if (t === 'next') { if (i === TOUR.length - 1) return end(); i++; show(); }
    });
    document.addEventListener('keydown', function esc_(e) { if (e.key === 'Escape') { end(); document.removeEventListener('keydown', esc_); } });
    window.addEventListener('resize', place);
    show();
  }
  var SHOWCASE_INFO = {
    agency: ['M-Tech Business Solutions', 'Our own operations: website requests, quotations, projects, systems and billing.'],
    construction: ['Construction and trades', 'Jobs, site progress, quotations, progress payments and maintenance contracts.'],
    salon: ['Salon, beauty and wellness', 'Bookings, bridal packages, memberships and client follow-ups.'],
    travel: ['Travel and tours', 'Enquiries, tour packages, bookings, deposits and corporate accounts.'],
    retail: ['Retail and online shop', 'Orders, corporate uniforms, wholesale accounts and customer support.'] };
  var signedIn = A.token() ? Promise.resolve() : A.showcase
    ? A.loadDemo().then(function () { return api('signIn', { email: window.MTechDemo.login.email, password: window.MTechDemo.login.password }); }).then(function (r) { A.save(r.token, false); })
    : null;
  if (!signedIn) { location.href = BASE + '/portal/login/?next=' + encodeURIComponent(location.hash || ''); return; }
  signedIn.then(function () {
    // one round trip when the app opens; falls back to separate calls on an older backend
    return api('boot').then(function (b) { S.bootDash = b.dashboard; S.backendVersion = b.version || '1.3'; return [b.me, b.settings]; }, function () { S.backendVersion = 'old'; return Promise.all([api('me'), api('settings')]); });
  }).then(function (res) {
    S.me = res[0]; S.settings = res[1]; S.lists = res[1].lists;
    (S.me.staff || []).forEach(function (u) { S.names[u.email] = u.name; });
    if (!S.me.isStaff) { view.innerHTML = '<div class="empty"><p>This account is not a staff account.</p></div>'; return; }
    $('#ops-name').textContent = S.me.name || S.me.email; $('#ops-role').textContent = S.me.role === 'SUPER_ADMIN' ? 'Super admin' : (S.me.jobTitle || 'Staff');
    $('#ops-avatar').textContent = initials(S.me.name || S.me.email);
    if (A.showcase) {
      applyProfile(A.showcase);
      var info = SHOWCASE_INFO[A.showcase] || ['Demo', ''];
      var ban = document.createElement('div'); ban.className = 'showcase-bar';
      ban.innerHTML = '<span class="showcase-tag">Live demo</span><span class="showcase-text"><b>' + esc(info[0]) + (PROFILE ? ' · ' + esc(PROFILE.brand[1]) : '') + '</b> · Please note: this is a demo with sample data, every record marked "(demo)". Each system we build follows that business\'s own specification, workflow and branding.</span>' +
        '<span class="showcase-acts"><button type="button" class="btn btn--sm btn--white" data-tour>Take the tour</button><a class="btn btn--sm btn--ghost-light" href="' + BASE + '/demo/">Switch industry</a><button type="button" class="btn btn--sm btn--ghost-light" data-exit-demo>Exit demo</button></span>';
      var content = $('.app-content'); content.insertBefore(ban, content.firstChild);
      var old = $('.demo-banner'); if (old) old.remove();
      ban.addEventListener('click', function (e) {
        if (e.target.closest('[data-tour]')) startTour();
        if (e.target.closest('[data-exit-demo]')) { A.exitShowcase(); location.href = BASE + '/'; }
      });
    }
    // the live backend must match this app: warn administrators if Apps Script is still running an older deployment
    var NEED = '2.1.0', cmp = function (a, b) { a = String(a).split('.').map(Number); b = b.split('.').map(Number); for (var i = 0; i < 3; i++) { if ((a[i] || 0) !== (b[i] || 0)) return (a[i] || 0) - (b[i] || 0); } return 0; };
    if (!A.demo && (S.backendVersion === 'old' || cmp(S.backendVersion, NEED) < 0) && can('settings.manage')) {
      var warn = document.createElement('div'); warn.className = 'backend-warn';
      warn.innerHTML = ic('info') + '<span><b>The backend needs updating.</b> Apps Script is still running an older version (' + esc(S.backendVersion === 'old' ? 'before ' + NEED : S.backendVersion) + '), so some screens may not work. In Apps Script: paste the latest MTech-Backend.gs, Save, then Deploy, Manage deployments, Edit (pencil) on the existing deployment, Version: New version, Deploy.</span>';
      var ct = $('.app-content'); ct.insertBefore(warn, ct.firstChild);
    }
    drawNav(); wireSearch();
    window.addEventListener('hashchange', route);
    route();
    if (A.showcase) showBubble(A.showcase);
    if (A.showcase) { var tk = 'mtech-tour-' + A.showcase; var seen = false; try { seen = sessionStorage.getItem(tk) === '1'; sessionStorage.setItem(tk, '1'); } catch (x) { seen = true; } if (!seen) setTimeout(startTour, 900); }
  }).catch(function (e) { if (e.code !== 'auth') view.innerHTML = '<div class="empty"><p>' + esc(e.message) + '</p><a class="btn btn--primary btn--sm" href="' + BASE + '/portal/login/">Sign in again</a></div>'; });
})();
