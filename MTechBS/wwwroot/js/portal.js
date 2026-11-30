/* M-Tech Business Solutions – portal.js
   Browser-side portal data layer.
   All data comes from the Google Apps Script backend via MtechApi.call().
   No data is ever fetched through public (unauthenticated) routes.

   Phase 1 shell: wires up the UI; real API calls go in when the backend
   is deployed. Demo data shown when window.MTECH_DEMO === true. */

(function () {
  'use strict';

  /* ── Config (injected by _PortalLayout or ClientPortal) ───────── */
  const API_URL   = window.MTECH_API_URL   || '';
  const DEMO_MODE = window.MTECH_DEMO      || false;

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
      'New': 'badge--active',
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
      'In Progress': 'badge--active',
      'Blocked': 'badge--error',
      'Done': 'badge--active',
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

  /* ── Demo data (shown when backend not connected) ─────────────── */
  const DEMO = {
    kpis: { leads: 4, projects: 2, invoices: 3, revenue: 'R28 500' },
    leads: [
      { id: 'L001', name: 'Thandi Dlamini', company: 'TechStart SA', service: 'Web application', date: '2026-11-20', status: 'New' },
      { id: 'L002', name: 'Kabelo Mokoena', company: 'BuildRight', service: 'Business system', date: '2026-11-18', status: 'Contacted' },
      { id: 'L003', name: 'Priya Naidoo', company: 'DataBridge', service: 'Data analytics', date: '2026-11-14', status: 'Quoted' },
    ],
    tasks: [
      { task: 'Set up Google Sheet backend', project: 'M-Tech Portal', due: '2026-12-05', priority: 'High' },
      { task: 'Write KCM user guide', project: 'KCM Travel & Tours', due: '2026-11-30', priority: 'Medium' },
    ]
  };

  /* ── Page bootstrap: detect which page we're on ──────────────── */
  const path = window.location.pathname.toLowerCase();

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
  if (path === '/portal/login' || path === '/portal/client-login') {
    initLogin();
  }

  // ── Client portal ───────────────────────────────────────────────
  if (path === '/portal/client-portal') initClientPortal();

  /* ════════════════════════════════════════════════════════════════
     DASHBOARD
  ════════════════════════════════════════════════════════════════ */
  function renderDashboardDemo() {
    const d = DEMO;
    setTd('kpi-leads',    String(d.kpis.leads));
    setTd('kpi-projects', String(d.kpis.projects));
    setTd('kpi-invoices', String(d.kpis.invoices));
    setTd('kpi-revenue',  d.kpis.revenue);

    const leadsBody = d.leads.map(function (l) {
      return '<tr><td>' + l.name + '</td><td>' + l.service + '</td><td>'
        + fmtDate(l.date) + '</td><td>' + badge(l.status) + '</td></tr>';
    }).join('');
    const lt = el('recent-leads');
    if (lt) lt.querySelector('tbody').innerHTML = leadsBody;

    const tasksBody = d.tasks.map(function (t) {
      return '<tr><td>' + t.task + '</td><td>' + t.project + '</td><td>'
        + fmtDate(t.due) + '</td><td>' + badge(t.priority) + '</td></tr>';
    }).join('');
    const tt = el('open-tasks');
    if (tt) tt.querySelector('tbody').innerHTML = tasksBody;

    const mw = el('milestones-wrap');
    if (mw) mw.innerHTML = '<p class="text-muted" style="font-size:13px">No milestones recorded yet.</p>';
    const aw = el('activity-wrap');
    if (aw) aw.innerHTML = '<p class="text-muted" style="font-size:13px">Activity log will populate when the backend is connected.</p>';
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
        + '<td style="font-family:monospace; font-size:12px">' + (l.id || '—') + '</td>'
        + '<td><a href="/portal/leads/' + (l.id || '') + '">' + (l.name || '—') + '</a></td>'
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
      var demo = DEMO.leads.find(function (l) { return l.id === id; });
      if (demo) showFn(Object.assign({ phone: '—', email: 'demo@example.co.za', message: 'Demo lead — connect backend for real data.' }, demo));
      return;
    }
    MtechApi.call('lead_get', { id: id }).then(showFn).catch(apiError);
  }

  /* ════════════════════════════════════════════════════════════════
     CLIENTS
  ════════════════════════════════════════════════════════════════ */
  function loadClients() {
    if (!API_URL) {
      renderClients([]);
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
    if (!API_URL) return;
    MtechApi.call('client_get', { id: id }).then(function (c) {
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
    if (!API_URL) { renderQuotations([]); return; }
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
    if (!API_URL) return;
    MtechApi.call('quote_get', { id: id }).then(function (q) {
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
    if (!API_URL) { renderInvoices([]); return; }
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
    if (!API_URL) return;
    MtechApi.call('invoice_get', { id: id }).then(function (inv) {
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
    if (!API_URL) { renderProjects([]); return; }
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
    if (!API_URL) return;
    MtechApi.call('project_get', { id: id }).then(function (p) {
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
    if (!API_URL) { renderTasks([]); return; }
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
    if (!API_URL) { renderTeam([]); return; }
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
    if (!API_URL) return;
    const period = (el('report-period') || {}).value || 'this_month';
    MtechApi.call('report_summary', { period: period }).then(function (d) {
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
        // Dev mode: skip auth and go straight to portal
        window.location.href = '/portal/dashboard';
        return;
      }

      MtechApi.call('login', { email: email, password: password }).then(function (d) {
        if (d.token) {
          sessionStorage.setItem('mtech_token', d.token);
          MtechApi.setToken(d.token);
          window.location.href = d.redirect || '/portal/dashboard';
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

  // Expose API for inline scripts if needed
  window.MtechApi = MtechApi;

})();
