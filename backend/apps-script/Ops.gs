/**
 * M-Tech Operations Centre: business modules.
 * One generic record engine (list / get / save / delete with validation and permissions) for every table,
 * plus the workflows: website enquiry → lead, lead → client + project, quote → invoice, payments and
 * verification, monthly subscription billing, system status checks, dashboard, reports and search.
 */

/* =====================================================================
 * Lists of values
 * ===================================================================== */

const LEAD_STAGES = ['New', 'Contacted', 'Discovery call', 'Proposal sent', 'Won', 'Lost'];
const LEAD_OPEN = ['New', 'Contacted', 'Discovery call', 'Proposal sent'];
const LEAD_SOURCES = ['Website', 'WhatsApp', 'Referral', 'Phone call', 'Email', 'Social media', 'Walk-in', 'Other'];
const SERVICES = ['Website Development', 'Software & Business Systems', 'Data & Business Intelligence', 'Automation & AI', 'Business Strategy & Blueprints', 'Support & care', 'Other'];
const CLIENT_STATUSES = ['Prospect', 'Active', 'Past'];
const PROJECT_STAGES = ['Discovery', 'Design', 'Build', 'Testing', 'Launch', 'Support', 'Completed', 'On hold', 'Cancelled'];
const PROJECT_OPEN = ['Discovery', 'Design', 'Build', 'Testing', 'Launch', 'Support'];
const PROJECT_HEALTH = ['On track', 'At risk', 'Blocked'];
const MODELS = ['Once-off', '24-month subscription', 'Care plan', 'Internal'];
const TASK_STATUSES = ['To do', 'In progress', 'Waiting', 'Done'];
const PRIORITIES = ['Low', 'Normal', 'High', 'Urgent'];
const SYSTEM_TYPES = ['Website', 'Business system', 'Website + business system', 'Web app', 'Dashboard', 'Automation'];
const SYSTEM_STATUSES = ['Planned', 'In progress', 'Live', 'Paused', 'Retired'];
const TICKET_STATUSES = ['Open', 'In progress', 'Waiting on client', 'Resolved'];
const REQ_STATUSES = ['New', 'Confirmed', 'In discussion', 'Revised', 'Accepted', 'Declined'];
const REQ_CHANNELS = ['Email', 'WhatsApp', 'Email and WhatsApp'];
const REQ_OPEN = ['New', 'Confirmed', 'In discussion', 'Revised'];
const QUOTE_STATUSES = ['Draft', 'Sent', 'Accepted', 'Declined', 'Expired'];
const INVOICE_KINDS = ['Deposit', 'Milestone', 'Final', 'Once-off', 'Onboarding', 'Subscription', 'Care plan', 'Add-on', 'Other'];
const INVOICE_SET_STATUSES = ['Draft', 'Sent', 'Cancelled'];
const PAY_METHODS = ['EFT', 'Debit order', 'Card', 'Cash', 'Other'];
const SUB_KINDS = ['Lease-to-own (24 months)', 'Care plan', 'Hosting'];
const SUB_STATUSES = ['Pending', 'Active', 'Suspended', 'Cancelled', 'Completed'];
const SUB_PLANS = { 'M-Tech Launch': [699, 1500], 'M-Tech Business': [1299, 2500], 'M-Tech Growth': [2299, 4500], 'M-Tech Enterprise': [3999, 0],
  'Basic Care': [349, 0], 'Professional Care': [699, 0], 'Business Care': [1199, 0], 'Advanced Systems Care': [1999, 0], 'Managed hosting': [249, 0], 'Custom': [0, 0] };

/* =====================================================================
 * Record engine
 * ===================================================================== */

/** f(type, options): text | long | email | phone | url | num | money | pct | date | enum | ref | lines | staff */
const ENTITIES = {
  clients: { tab: 'Clients', id: 'ClientID', prefix: 'C-', view: 'clients.view', edit: 'clients.edit', title: r => r.Name,
    fields: { Name: ['text', { req: 1, max: 120 }], Industry: ['text', { max: 80 }], ContactPerson: ['text', { max: 80 }], Email: ['email'], Phone: ['phone'],
      VatNumber: ['text', { max: 30 }], Address: ['long', { max: 300 }], Website: ['url'], Status: ['enum', { opts: CLIENT_STATUSES, def: 'Active' }],
      Owner: ['staff'], Notes: ['long', { max: 2000 }], Color: ['color'] } },
  leads: { tab: 'Leads', id: 'LeadID', prefix: 'L-', view: 'leads.view', edit: 'leads.edit', title: r => r.Name + (r.Company ? ' (' + r.Company + ')' : ''),
    fields: { Name: ['text', { req: 1, max: 80 }], Company: ['text', { max: 120 }], Email: ['email'], Phone: ['phone'], Service: ['enum', { opts: SERVICES, def: 'Other' }],
      Budget: ['text', { max: 60 }], Message: ['long', { max: 3000 }], Source: ['enum', { opts: LEAD_SOURCES, def: 'Other' }], Stage: ['enum', { opts: LEAD_STAGES, def: 'New' }],
      Owner: ['staff'], Value: ['money'], NextAction: ['text', { max: 160 }], NextDate: ['date'], ClientID: ['ref', { to: 'clients' }], ProjectID: ['ref', { to: 'projects' }],
      LostReason: ['text', { max: 200 }] } },
  projects: { tab: 'Projects', id: 'ProjectID', prefix: 'P-', view: 'projects.view', edit: 'projects.edit', title: r => r.Name,
    fields: { Name: ['text', { req: 1, max: 120 }], ClientID: ['ref', { to: 'clients' }], Service: ['enum', { opts: SERVICES, def: 'Website Development' }],
      Model: ['enum', { opts: MODELS, def: 'Once-off' }], Package: ['text', { max: 60 }], Stage: ['enum', { opts: PROJECT_STAGES, def: 'Discovery' }],
      Health: ['enum', { opts: PROJECT_HEALTH, def: 'On track' }], Progress: ['pct'], Owner: ['staff'], Start: ['date'], Due: ['date'], Value: ['money'],
      Summary: ['long', { max: 3000 }], Color: ['color'] } },
  tasks: { tab: 'Tasks', id: 'TaskID', prefix: 'T-', view: 'projects.view', edit: 'projects.edit', title: r => r.Title,
    fields: { ProjectID: ['ref', { to: 'projects' }], Title: ['text', { req: 1, max: 160 }], Owner: ['staff'], Due: ['date'], Priority: ['enum', { opts: PRIORITIES, def: 'Normal' }],
      Status: ['enum', { opts: TASK_STATUSES, def: 'To do' }], Notes: ['long', { max: 2000 }] } },
  systems: { tab: 'Systems', id: 'SystemID', prefix: 'SYS-', view: 'systems.view', edit: 'systems.edit', title: r => r.Name,
    fields: { Name: ['text', { req: 1, max: 120 }], ClientID: ['ref', { to: 'clients' }], ProjectID: ['ref', { to: 'projects' }], Type: ['enum', { opts: SYSTEM_TYPES, def: 'Website' }],
      Status: ['enum', { opts: SYSTEM_STATUSES, def: 'In progress' }], Version: ['text', { max: 30 }], LiveUrl: ['url'], AdminUrl: ['url'], RepoUrl: ['url'],
      Backend: ['text', { max: 120 }], Hosting: ['text', { max: 120 }], Domain: ['text', { max: 120 }], LastDeploy: ['date'], Notes: ['long', { max: 3000 }], Color: ['color'] } },
  systemDocs: { tab: 'SystemDocs', id: 'DocID', prefix: 'KB-', view: 'systems.view', edit: 'systems.edit', title: r => r.Title,
    fields: { Title: ['text', { req: 1, max: 160 }], SystemID: ['ref', { to: 'systems' }], Industry: ['text', { max: 80 }], Version: ['text', { max: 60 }], Summary: ['long', { max: 20000 }], Modules: ['long', { max: 20000 }], Roles: ['long', { max: 20000 }], Workflows: ['long', { max: 20000 }], DataModel: ['long', { max: 20000 }], TechStack: ['long', { max: 20000 }], Security: ['long', { max: 20000 }], Deployment: ['long', { max: 20000 }], Testing: ['long', { max: 20000 }], Handover: ['long', { max: 20000 }], Reuse: ['long', { max: 20000 }], Effort: ['long', { max: 20000 }], Lessons: ['long', { max: 20000 }] } },
  requests: { tab: 'Requests', id: 'RequestID', prefix: 'REQ-', view: 'leads.view', edit: 'leads.edit', title: r => r.Name + (r.Company ? ' (' + r.Company + ')' : ''),
    fields: { Name: ['text', { req: 1, max: 80 }], Company: ['text', { max: 120 }], Email: ['email'], Phone: ['phone'], Industry: ['text', { max: 80 }],
      Channel: ['enum', { opts: REQ_CHANNELS, def: 'Email' }], Package: ['text', { max: 60 }], Option: ['enum', { opts: ['Once-off', 'Subscription'] }],
      OnceOff: ['money'], Monthly: ['money'], Upfront: ['money'], Status: ['enum', { opts: REQ_STATUSES, def: 'New' }], Owner: ['staff'],
      NextAction: ['text', { max: 160 }], NextDate: ['date'], Message: ['long', { max: 3000 }], QuoteID: ['ref', { to: 'quotes' }], LeadID: ['ref', { to: 'leads' }], ClientID: ['ref', { to: 'clients' }] } },
  tickets: { tab: 'Tickets', id: 'TicketID', prefix: 'SUP-', view: 'support.view', edit: 'support.edit', title: r => r.Subject,
    fields: { ClientID: ['ref', { to: 'clients' }], SystemID: ['ref', { to: 'systems' }], Subject: ['text', { req: 1, max: 160 }], Detail: ['long', { max: 3000 }],
      Priority: ['enum', { opts: PRIORITIES, def: 'Normal' }], Status: ['enum', { opts: TICKET_STATUSES, def: 'Open' }], Owner: ['staff'], Minutes: ['num'] } },
  quotes: { tab: 'Quotes', id: 'QuoteID', prefix: 'Q-', view: 'quotes.view', edit: 'quotes.edit', title: r => r.Title,
    fields: { ClientID: ['ref', { to: 'clients', req: 1 }], LeadID: ['ref', { to: 'leads' }], ProjectID: ['ref', { to: 'projects' }], Title: ['text', { req: 1, max: 160 }],
      Lines: ['lines'], ValidUntil: ['date'], Notes: ['long', { max: 2000 }], Option: ['enum', { opts: ['Once-off', 'Subscription'] }], Monthly: ['money'], Spec: ['long', { max: 3000 }] } },
  invoices: { tab: 'Invoices', id: 'InvoiceID', prefix: 'INV-', view: 'invoices.view', edit: 'invoices.edit', title: r => r.InvoiceID,
    fields: { ClientID: ['ref', { to: 'clients', req: 1 }], ProjectID: ['ref', { to: 'projects' }], QuoteID: ['ref', { to: 'quotes' }], SubscriptionID: ['ref', { to: 'subscriptions' }],
      Kind: ['enum', { opts: INVOICE_KINDS, def: 'Once-off' }], Period: ['text', { max: 7 }], Lines: ['lines'], Issued: ['date'], Due: ['date'],
      Status: ['enum', { opts: INVOICE_SET_STATUSES, def: 'Draft' }], Notes: ['long', { max: 2000 }] } },
  payments: { tab: 'Payments', id: 'PaymentID', prefix: 'PAY-', view: 'invoices.view', edit: 'pay.record', title: r => r.PaymentID,
    fields: { InvoiceID: ['ref', { to: 'invoices', req: 1 }], Amount: ['money', { req: 1 }], Date: ['date', { req: 1 }], Method: ['enum', { opts: PAY_METHODS, def: 'EFT' }],
      Reference: ['text', { max: 80 }], Notes: ['long', { max: 1000 }] } },
  subscriptions: { tab: 'Subscriptions', id: 'SubscriptionID', prefix: 'S-', view: 'subs.view', edit: 'subs.edit', title: r => r.Plan,
    fields: { ClientID: ['ref', { to: 'clients', req: 1 }], ProjectID: ['ref', { to: 'projects' }], SystemID: ['ref', { to: 'systems' }], Plan: ['enum', { opts: Object.keys(SUB_PLANS), def: 'M-Tech Launch' }],
      Kind: ['enum', { opts: SUB_KINDS, def: 'Lease-to-own (24 months)' }], Monthly: ['money', { req: 1 }], Onboarding: ['money'], Start: ['date', { req: 1 }],
      TermMonths: ['num'], BillingDay: ['num'], Status: ['enum', { opts: SUB_STATUSES, def: 'Pending' }], Notes: ['long', { max: 2000 }] } },
};

function entity_(name) {
  const e = ENTITIES[String(name || '')];
  if (!e) throw userError_('Unknown record type.');
  return e;
}

/** Next readable ID per prefix (L-1001, INV-1001 …), kept in the Counters tab. */
function nextId_(prefix) {
  return withLock_(() => {
    const sh = sheet_('Counters');
    const rows = sh.getDataRange().getValues();
    const idx = rows.findIndex((r, i) => i > 0 && r[0] === prefix);
    let n = 1001;
    if (idx > 0) { n = Number(rows[idx][1]) || 1001; sh.getRange(idx + 1, 2).setValue(n + 1); }
    else sh.appendRow([prefix, n + 1]);
    return prefix + n;
  });
}

function findRow_(e, id) { return readTable_(e.tab).find(r => r[e.id] === id) || null; }
function mustFind_(e, id) { const r = findRow_(e, String(id || '')); if (!r) throw userError_('That record no longer exists.', 'notfound'); return r; }

/** Validates and cleans one field value from the browser. */
function cleanField_(name, def, v) {
  const [type, o] = def; const opt = o || {};
  if (v === undefined || v === null) v = '';
  if (typeof v === 'string') v = v.trim();
  if (v === '' && opt.req) throw userError_(fieldLabel_(name) + ' is required.');
  if (v === '') return opt.def !== undefined && type === 'enum' ? opt.def : '';
  switch (type) {
    case 'text': case 'long': return safe_(v, opt.max || 200);
    case 'email': return cleanEmail_(v);
    case 'phone': { const s = String(v).replace(/[^\d+ ()-]/g, '').slice(0, 25); return s ? "'" + s : ''; }
    case 'url': { const s = String(v).slice(0, 300); if (!/^https?:\/\/[^\s]+$/i.test(s)) throw userError_(fieldLabel_(name) + ' must be a web address starting with https://'); return s; }
    case 'num': case 'money': { const n = Number(String(v).replace(/[\s,R]/g, '')); if (!isFinite(n) || n < 0) throw userError_(fieldLabel_(name) + ' must be a number.'); return type === 'money' ? Math.round(n * 100) / 100 : n; }
    case 'pct': { const n = Math.round(Number(v)); if (!isFinite(n) || n < 0 || n > 100) throw userError_('Progress is a percentage from 0 to 100.'); return n; }
    case 'date': { const s = String(v).slice(0, 10); if (!/^\d{4}-\d{2}-\d{2}$/.test(s) || isNaN(new Date(s).getTime())) throw userError_(fieldLabel_(name) + ' must be a date.'); return s; }
    case 'enum': if (opt.opts.indexOf(v) === -1) throw userError_(fieldLabel_(name) + ': choose one of the options.'); return v;
    case 'staff': { const email = String(v).toLowerCase(); const u = findUser_(email); if (!u || !isStaff_(u)) throw userError_('Choose a team member as owner.'); return email; }
    case 'ref': { const t = entity_(opt.to); if (!findRow_(t, String(v))) throw userError_(fieldLabel_(name) + ' was not found.'); return String(v); }
    case 'lines': return JSON.stringify(cleanLines_(v));
    case 'color': { const s = String(v).toLowerCase(); if (!/^#[0-9a-f]{6}$/.test(s)) throw userError_('Choose a colour from the list.'); return s; }
  }
  return safe_(v);
}
function fieldLabel_(n) { return String(n).replace(/ID$/, '').replace(/([a-z])([A-Z])/g, '$1 $2'); }
function cleanLines_(v) {
  let arr = v;
  if (typeof v === 'string') { try { arr = JSON.parse(v || '[]'); } catch (e) { arr = []; } }
  if (!Array.isArray(arr)) arr = [];
  return arr.slice(0, 40).map(l => ({ d: safe_(l.d || l.description || '', 300).replace(/^'/, ''), q: Math.max(0, Number(l.q || l.qty || 0)) || 0, p: Math.round(Math.max(0, Number(l.p || l.price || 0)) * 100) / 100 }))
    .filter(l => l.d && l.q > 0);
}
function linesTotal_(lines) { return Math.round(lines.reduce((s, l) => s + l.q * l.p, 0) * 100) / 100; }
function parseLines_(s) { try { const a = JSON.parse(s || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; } }

/** Plain object for the browser: dates as yyyy-mm-dd, phone without the text marker, Lines parsed, plus derived fields. */
function view_(name, r) {
  const e = entity_(name), o = {};
  TABS[e.tab].forEach(h => {
    let v = r[h];
    if (v instanceof Date) v = h === 'Created' || h === 'Updated' || h === 'LastChecked' ? iso_(v) : ymd_(v);
    if (typeof v === 'string' && v[0] === "'") v = v.slice(1);
    o[h] = v;
  });
  o.id = r[e.id];
  if ('AcceptToken' in o) { o.OnlineLink = !!o.AcceptToken; delete o.AcceptToken; }
  if ('PortalToken' in o) { o.PortalOn = !!o.PortalToken && !!o.PortalUntil && new Date(o.PortalUntil) >= startOfToday_(); delete o.PortalToken; }
  if (o.AcceptedAt) o.AcceptedAt = iso_(r.AcceptedAt);
  if ('Lines' in o) o.Lines = parseLines_(r.Lines);
  if ((name === 'quotes' || name === 'requests') && o.Spec) { try { o.SpecObj = JSON.parse(String(o.Spec)); } catch (e) { o.SpecObj = null; } }
  if (name === 'invoices') Object.assign(o, invoiceMoney_(r));
  if (name === 'subscriptions') Object.assign(o, subProgress_(r));
  if (name === 'tasks') o.Overdue = o.Status !== 'Done' && !!o.Due && day_(o.Due) < startOfToday_();
  return o;
}
function startOfToday_() { const d = new Date(); d.setHours(0, 0, 0, 0); return d.getTime(); }

function canEditRecord_(user, name, row) {
  const e = entity_(name);
  if (can_(user, e.edit)) return true;
  if (name === 'tasks' && can_(user, 'tasks.edit.own')) return !row || String(row.Owner || '').toLowerCase() === user.Email || String(row.CreatedBy || '') === user.Email;
  return false;
}

/** List: everything the person may see in one table (newest first). */
function listRecords_(b) {
  const name = String(b.entity), e = entity_(name);
  const user = requirePerm_(b.token, e.view);
  let rows = readTable_(e.tab).slice().reverse();
  if (b.filter && typeof b.filter === 'object') Object.keys(b.filter).forEach(k => { if (TABS[e.tab].indexOf(k) !== -1 && b.filter[k] !== '') rows = rows.filter(r => String(r[k]) === String(b.filter[k])); });
  return { rows: rows.map(r => view_(name, r)), canEdit: can_(user, e.edit) || (name === 'tasks' && can_(user, 'tasks.edit.own')), names: namesMap_(), colors: colorsMap_() };
}

/** One record with what is linked to it. */
function getRecord_(b) {
  const name = String(b.entity), e = entity_(name);
  const user = requirePerm_(b.token, e.view);
  const r = mustFind_(e, b.id);
  const out = { record: view_(name, r), canEdit: canEditRecord_(user, name, r), names: namesMap_(), colors: colorsMap_(), related: {} };
  const rel = (ent, key, val) => { const t = entity_(ent); if (!can_(user, t.view)) return; out.related[ent] = readTable_(t.tab).filter(x => String(x[key]) === String(val)).reverse().map(x => view_(ent, x)); };
  if (name === 'clients') { ['requests', 'leads', 'projects', 'systems', 'tickets', 'quotes', 'invoices', 'subscriptions'].forEach(t => rel(t, 'ClientID', r.ClientID)); rel('payments', 'ClientID', r.ClientID); }
  if (name === 'projects') { rel('tasks', 'ProjectID', r.ProjectID); rel('systems', 'ProjectID', r.ProjectID); rel('quotes', 'ProjectID', r.ProjectID); rel('invoices', 'ProjectID', r.ProjectID); rel('subscriptions', 'ProjectID', r.ProjectID); }
  if (name === 'systems') { rel('tickets', 'SystemID', r.SystemID); rel('subscriptions', 'SystemID', r.SystemID); rel('systemDocs', 'SystemID', r.SystemID); }
  if (name === 'invoices') rel('payments', 'InvoiceID', r.InvoiceID);
  if (name === 'subscriptions') rel('invoices', 'SubscriptionID', r.SubscriptionID);
  if (name === 'leads') { rel('requests', 'LeadID', r.LeadID); rel('quotes', 'LeadID', r.LeadID); }
  if (name === 'requests' && r.LeadID) rel('quotes', 'LeadID', r.LeadID);
  if (name === 'quotes') rel('invoices', 'QuoteID', r.QuoteID);
  out.activity = readTable_('Activity').filter(a => a.Target === r[e.id]).slice(-30).reverse().map(a => ({ time: iso_(a.Time), actor: namesMap_()[a.Actor] || a.Actor, action: a.Action, details: a.Details }));
  return out;
}

/** Create or update. Only fields defined for the table are written; system fields are set here. */
function saveRecord_(b) {
  const name = String(b.entity), e = entity_(name);
  const user = requireUser_(b.token);
  const d = b.data || {};
  const id = String(d.id || d[e.id] || '');
  const existing = id ? mustFind_(e, id) : null;
  if (!canEditRecord_(user, name, existing)) throw userError_('You do not have access to change this.', 'forbidden');
  const clean = {};
  Object.keys(e.fields).forEach(f => { if (f in d || !existing) clean[f] = cleanField_(f, e.fields[f], d[f]); });
  if (name === 'tasks' && !can_(user, e.edit) && clean.Owner && clean.Owner !== user.Email && existing && String(existing.Owner).toLowerCase() !== clean.Owner) {
    throw userError_('You can only assign tasks to yourself.', 'forbidden');
  }
  beforeSave_(name, clean, existing, user);
  const now = new Date();
  let recId = id;
  withLock_(() => {
    const sh = sheet_(e.tab);
    const head = TABS[e.tab];
    if (!existing) {
      recId = nextId_(e.prefix);
      const row = head.map(h => (h === e.id ? recId : h === 'Created' ? now : h === 'Updated' ? now : h === 'CreatedBy' ? user.Email : h === 'Demo' ? (d.Demo ? 'yes' : '') : (h in clean ? clean[h] : '')));
      sh.appendRow(row);
    } else {
      const rows = sh.getDataRange().getValues();
      const idx = rows.findIndex((r, i) => i > 0 && r[0] === id);
      if (idx < 1) throw userError_('That record no longer exists.', 'notfound');
      const row = rows[idx];
      head.forEach((h, c) => { if (h in clean) row[c] = clean[h]; if (h === 'Updated') row[c] = now; });
      sh.getRange(idx + 1, 1, 1, row.length).setValues([row]);
    }
  });
  const changed = existing ? Object.keys(clean).filter(k => String(clean[k]) !== String(existing[k] instanceof Date ? ymd_(existing[k]) : existing[k])) : [];
  log_(user.Email, existing ? name + '_updated' : name + '_created', recId, existing ? changed.map(k => k + ': ' + String(clean[k]).replace(/^'/, '').slice(0, 60)).join('; ') : e.title(Object.assign({}, clean, { [e.id]: recId })));
  afterSave_(name, recId, clean, existing, user);
  if (name === 'projects' && (!existing || 'Name' in clean)) ensureProjectFolder_(recId);
  return { id: recId, record: view_(name, findRow_(e, recId)) };
}

/** Per-table rules applied before writing. */
function beforeSave_(name, c, existing, user) {
  if (name === 'quotes' || name === 'invoices') {
    if ('Lines' in c) {
      const lines = parseLines_(c.Lines);
      const rate = vatRate_();
      c.Subtotal = linesTotal_(lines); c.VatRate = rate; c.Vat = Math.round(c.Subtotal * rate) / 100; c.Total = Math.round((c.Subtotal + c.Vat) * 100) / 100;
    }
  }
  if (name === 'quotes') {
    if (existing && existing.Status !== 'Draft' && ('Lines' in c)) {
      const before = parseLines_(existing.Lines);
      if (JSON.stringify(before) !== c.Lines) throw userError_('This quotation has been sent. Make a new quotation instead of changing its lines.');
    }
    if (!existing) { c.Status = 'Draft'; if (!c.ValidUntil) c.ValidUntil = ymd_(new Date(Date.now() + (Number(setting_('quote_valid_days')) || 30) * 86400000)); }
  }
  if (name === 'invoices') {
    if (existing && existing.Status !== 'Draft' && ('Lines' in c) && JSON.stringify(parseLines_(existing.Lines)) !== c.Lines && payments_(existing.InvoiceID).length) {
      throw userError_('Payments are recorded on this invoice. Cancel it and make a new one instead of changing its lines.');
    }
    if (!c.Issued && !existing) c.Issued = ymd_(new Date());
    if (!c.Due && !existing) c.Due = ymd_(new Date(day_(c.Issued) + (Number(setting_('invoice_terms_days')) || 7) * 86400000));
  }
  if (name === 'payments') {
    const inv = mustFind_(entity_('invoices'), c.InvoiceID || (existing && existing.InvoiceID));
    if (existing && existing.Status === 'Verified') throw userError_('Verified payments cannot be changed.');
    c.ClientID = inv.ClientID;
    if (!existing) c.Status = 'Recorded';
    c.RecordedBy = existing ? existing.RecordedBy : user.Email;
  }
  if (name === 'subscriptions') {
    if (!c.TermMonths && c.TermMonths !== 0 && !existing) c.TermMonths = c.Kind === 'Lease-to-own (24 months)' ? 24 : 0;
    if (c.Kind === 'Lease-to-own (24 months)' && 'TermMonths' in c && !c.TermMonths) c.TermMonths = 24;
    if ('BillingDay' in c && c.BillingDay !== '' && (c.BillingDay < 1 || c.BillingDay > 28)) throw userError_('Billing day must be between 1 and 28.');
    if (!existing && !c.BillingDay) c.BillingDay = 1;
  }
  if (name === 'tasks') {
    if ('Status' in c) c.Completed = c.Status === 'Done' ? (existing && existing.Completed ? existing.Completed : new Date()) : '';
    if (!existing && !c.Owner) c.Owner = user.Email;
  }
  if (name === 'tickets' && 'Status' in c) c.Resolved = c.Status === 'Resolved' ? (existing && existing.Resolved ? existing.Resolved : new Date()) : '';
  if (name === 'leads' && 'Stage' in c && c.Stage === 'Lost' && !c.LostReason && !(existing && existing.LostReason)) throw userError_('Add a short reason why the lead was lost.');
  if (name === 'projects' && 'Stage' in c && c.Stage === 'Completed') c.Progress = 100;
}

function afterSave_(name, id, c, existing, user) {
  if (name === 'projects' && !existing && c.ClientID) setClientActive_(c.ClientID);
}
function setClientActive_(clientId) {
  const e = entity_('clients');
  withLock_(() => {
    const sh = sheet_(e.tab); const rows = sh.getDataRange().getValues();
    const idx = rows.findIndex((r, i) => i > 0 && r[0] === clientId);
    const col = TABS.Clients.indexOf('Status');
    if (idx > 0 && rows[idx][col] === 'Prospect') sh.getRange(idx + 1, col + 1).setValue('Active');
  });
}

function deleteRecord_(b) {
  const name = String(b.entity), e = entity_(name);
  const user = requireUser_(b.token);
  const r = mustFind_(e, b.id);
  const ownDraftTask = name === 'tasks' && canEditRecord_(user, name, r) && String(r.CreatedBy) === user.Email;
  if (!can_(user, 'data.erase') && !ownDraftTask) throw userError_('You do not have access to delete records.', 'forbidden');
  if (name === 'invoices' && payments_(r.InvoiceID).length) throw userError_('This invoice has payments. Cancel it instead of deleting it.');
  if (name === 'payments' && r.Status === 'Verified' && !can_(user, 'data.erase')) throw userError_('Verified payments cannot be deleted.');
  withLock_(() => deleteRowsWhere_(sheet_(e.tab), row => row[0] === r[e.id]));
  log_(user.Email, name + '_deleted', r[e.id], e.title(r));
  return { deleted: true };
}

/** ID → display name for every table the UI links to (clients, projects, systems, leads, quotes, staff). */
let NAMES_ = null;
/** Colour per client, project, system and invoice. A project without its own colour uses its client's;
 *  a system uses its own, then its project's, then its client's. Every linked record shows the same colour. */
let COLORS_ = null;
function colorsMap_() {
  if (COLORS_ && COLORS_.ver === TABLE_CACHE_) return COLORS_.m;
  const m = {};
  readTable_('Clients').forEach(r => { if (r.Color) m[r.ClientID] = r.Color; });
  readTable_('Projects').forEach(r => { const c = r.Color || m[r.ClientID]; if (c) m[r.ProjectID] = c; });
  readTable_('Systems').forEach(r => { const c = r.Color || m[r.ProjectID] || m[r.ClientID]; if (c) m[r.SystemID] = c; });
  readTable_('Invoices').forEach(r => { const c = m[r.ProjectID] || m[r.ClientID]; if (c) m[r.InvoiceID] = c; });
  COLORS_ = { m, ver: TABLE_CACHE_ };
  return m;
}

function namesMap_() {
  if (NAMES_ && NAMES_.ver === TABLE_CACHE_) return NAMES_.m;
  const m = {};
  readTable_('Clients').forEach(r => { m[r.ClientID] = r.Name; });
  readTable_('Projects').forEach(r => { m[r.ProjectID] = r.Name; });
  readTable_('Systems').forEach(r => { m[r.SystemID] = r.Name; });
  readTable_('Leads').forEach(r => { m[r.LeadID] = r.Name; });
  readTable_('Quotes').forEach(r => { m[r.QuoteID] = r.QuoteID + ' ' + r.Title; });
  readTable_('Subscriptions').forEach(r => { m[r.SubscriptionID] = r.Plan; });
  readTable_('Invoices').forEach(r => { m[r.InvoiceID] = r.InvoiceID; });
  readTable_('Users').forEach(u => { if (isStaff_(u)) m[u.Email] = u.Name || u.Email; });
  NAMES_ = { m, ver: TABLE_CACHE_ };
  return m;
}

/* =====================================================================
 * Money
 * ===================================================================== */

function vatRate_() { return String(setting_('vat_registered')).toLowerCase() === 'yes' ? (Number(setting_('vat_rate')) || 15) : 0; }
function payments_(invoiceId) { return readTable_('Payments').filter(p => p.InvoiceID === invoiceId); }

/** Paid, balance and the status shown (Draft/Cancelled as set; otherwise Paid / Part paid / Overdue / Sent). */
function invoiceMoney_(inv) {
  const pays = payments_(inv.InvoiceID);
  const paid = Math.round(pays.reduce((s, p) => s + num_(p.Amount), 0) * 100) / 100;
  const verified = Math.round(pays.filter(p => p.Status === 'Verified').reduce((s, p) => s + num_(p.Amount), 0) * 100) / 100;
  const total = num_(inv.Total);
  const balance = Math.max(0, Math.round((total - paid) * 100) / 100);
  let shown = inv.Status || 'Draft';
  if (shown !== 'Draft' && shown !== 'Cancelled') {
    if (total > 0 && paid >= total) shown = 'Paid';
    else if (paid > 0) shown = day_(inv.Due) && day_(inv.Due) < startOfToday_() ? 'Overdue' : 'Part paid';
    else if (day_(inv.Due) && day_(inv.Due) < startOfToday_()) shown = 'Overdue';
    else shown = 'Sent';
  }
  return { Paid: paid, Verified: verified, Balance: shown === 'Cancelled' || shown === 'Draft' ? 0 : balance, Shown: shown, Unverified: Math.round((paid - verified) * 100) / 100 };
}

function verifyPayment_(b) {
  const user = requirePerm_(b.token, 'pay.verify');
  const e = entity_('payments');
  const p = mustFind_(e, b.id);
  if (p.Status === 'Verified') return { verified: true };
  if (String(p.RecordedBy) === user.Email && readTable_('Users').filter(u => u.Status !== 'disabled' && can_(u, 'pay.verify')).length > 1) {
    throw userError_('Someone else must verify a payment you recorded.');
  }
  withLock_(() => {
    const sh = sheet_(e.tab); const rows = sh.getDataRange().getValues();
    const idx = rows.findIndex((r, i) => i > 0 && r[0] === p.PaymentID);
    const H = TABS.Payments;
    sh.getRange(idx + 1, H.indexOf('Status') + 1).setValue('Verified');
    sh.getRange(idx + 1, H.indexOf('VerifiedBy') + 1).setValue(user.Email);
    sh.getRange(idx + 1, H.indexOf('VerifiedAt') + 1).setValue(new Date());
  });
  log_(user.Email, 'payment_verified', p.PaymentID, zar_(p.Amount) + ' on ' + p.InvoiceID);
  return { verified: true };
}

/** Quote → invoice. Deposit invoices use the deposit % (default 50%); 'full' uses the whole quote. */
function quoteToInvoice_(b) {
  const user = requirePerm_(b.token, 'invoices.edit');
  const q = mustFind_(entity_('quotes'), b.id);
  if (q.Status !== 'Accepted') throw userError_('Mark the quotation accepted first.');
  const lines = parseLines_(q.Lines);
  const kind = ['Deposit', 'Milestone', 'Final', 'Once-off'].indexOf(b.kind) !== -1 ? b.kind : 'Deposit';
  let invLines = lines;
  if (kind !== 'Once-off') {
    const pct = Math.min(100, Math.max(1, Number(b.percent) || (kind === 'Deposit' ? 50 : kind === 'Milestone' ? 30 : 20)));
    invLines = [{ d: kind + ' (' + pct + '%) for ' + q.QuoteID + ': ' + String(q.Title).replace(/^'/, ''), q: 1, p: Math.round(linesTotal_(lines) * pct) / 100 }];
  }
  return saveRecord_({ token: b.token, entity: 'invoices', data: { ClientID: q.ClientID, ProjectID: q.ProjectID, QuoteID: q.QuoteID, Kind: kind, Lines: invLines, Status: 'Draft', Demo: q.Demo } });
}

function setQuoteStatus_(b) {
  const user = requirePerm_(b.token, 'quotes.approve');
  const e = entity_('quotes');
  const q = mustFind_(e, b.id);
  const status = String(b.status);
  if (QUOTE_STATUSES.indexOf(status) === -1) throw userError_('Invalid status.');
  if (status === 'Sent' && !parseLines_(q.Lines).length) throw userError_('Add at least one line before sending.');
  writeCell_(e, q.QuoteID, 'Status', status);
  log_(user.Email, 'quote_' + status.toLowerCase(), q.QuoteID, q.Title);
  if (status === 'Accepted' && q.LeadID) { const l = findRow_(entity_('leads'), q.LeadID); if (l && LEAD_OPEN.indexOf(l.Stage) !== -1) writeCell_(entity_('leads'), l.LeadID, 'Stage', 'Won'); }
  if (status === 'Sent' && q.LeadID) { const l = findRow_(entity_('leads'), q.LeadID); if (l && ['New', 'Contacted', 'Discovery call'].indexOf(l.Stage) !== -1) writeCell_(entity_('leads'), l.LeadID, 'Stage', 'Proposal sent'); }
  return { status };
}

function writeCell_(e, id, col, value) {
  withLock_(() => {
    const sh = sheet_(e.tab); const rows = sh.getDataRange().getValues();
    const idx = rows.findIndex((r, i) => i > 0 && r[0] === id);
    if (idx < 1) throw userError_('That record no longer exists.', 'notfound');
    sh.getRange(idx + 1, TABS[e.tab].indexOf(col) + 1).setValue(value);
    const u = TABS[e.tab].indexOf('Updated'); if (u !== -1) sh.getRange(idx + 1, u + 1).setValue(new Date());
  });
}

/* =====================================================================
 * Leads
 * ===================================================================== */

/** Public: the website contact form. Creates a lead and emails the team. */
function submitEnquiry_(b) {
  if (b.website || b.company_site) return { received: true }; // honeypot: pretend success
  publicRateLimit_();
  const name = safe_(b.name, 80), email = cleanEmail_(b.email);
  if (name.length < 2) throw userError_('Please enter your name.');
  const message = safe_(b.message, 3000);
  if (message.length < 5) throw userError_('Please tell us a little about what you need.');
  const service = SERVICES.indexOf(b.service) !== -1 ? b.service : 'Other';
  const interest = service === 'Other' && b.service ? 'Interested in: ' + safe_(b.service, 80).replace(/^'/, '') + '\n\n' : '';
  const id = nextId_('L-');
  withLock_(() => {
    const row = TABS.Leads.map(h => ({ LeadID: id, Created: new Date(), Name: name, Company: safe_(b.company, 120), Email: email, Phone: b.phone ? "'" + String(b.phone).replace(/[^\d+ ()-]/g, '').slice(0, 25) : '',
      Service: service, Budget: safe_(b.budget, 60), Message: interest + message, Source: 'Website', Stage: 'New', Updated: new Date() }[h] || ''));
    sheet_('Leads').appendRow(row);
  });
  log_('website', 'leads_created', id, name + ' via website form');
  const to = readTable_('Users').filter(u => u.Status !== 'disabled' && isStaff_(u) && can_(u, 'leads.view')).map(u => u.Email).filter(e => !/\.test$/.test(e));
  if (to.length) sendMail_(to.join(','), 'New enquiry: ' + name + (b.company ? ' (' + safe_(b.company, 120) + ')' : ''),
    `<p><b>${esc_(name)}</b> sent an enquiry from the website.</p><p>Service: ${esc_(service)}<br>Email: ${esc_(email)}${b.phone ? '<br>Phone: ' + esc_(b.phone) : ''}</p><p>${esc_(message).replace(/\n/g, '<br>')}</p>${siteLink_('/portal/#/leads/' + id, 'Open the lead')}`, { replyTo: email });
  return { received: true, id };
}

/** Won lead → client (new or existing) + project, both linked back to the lead. */
function convertLead_(b) {
  const user = requirePerm_(b.token, 'leads.edit');
  if (!can_(user, 'projects.edit') || !can_(user, 'clients.edit')) throw userError_('Converting needs access to add clients and projects.', 'forbidden');
  const L = entity_('leads');
  const lead = mustFind_(L, b.id);
  if (lead.ProjectID) throw userError_('This lead already has a project.');
  let clientId = lead.ClientID || String(b.clientId || '');
  const demo = lead.Demo ? 'yes' : '';
  if (!clientId) {
    clientId = saveRecord_({ token: b.token, entity: 'clients', data: { Name: String(lead.Company || lead.Name).replace(/^'/, ''), ContactPerson: lead.Name, Email: lead.Email, Phone: String(lead.Phone).replace(/^'/, ''), Status: 'Active', Owner: lead.Owner || user.Email, Demo: demo } }).id;
  }
  const proj = saveRecord_({ token: b.token, entity: 'projects', data: { Name: safe_(b.projectName || (lead.Service + ' for ' + String(lead.Company || lead.Name).replace(/^'/, '')), 120), ClientID: clientId, Service: lead.Service || 'Other',
    Stage: 'Discovery', Owner: lead.Owner || user.Email, Start: ymd_(new Date()), Value: num_(lead.Value) || '', Summary: String(lead.Message || '').replace(/^'/, ''), Demo: demo } });
  withLock_(() => {
    const sh = sheet_(L.tab); const rows = sh.getDataRange().getValues();
    const idx = rows.findIndex((r, i) => i > 0 && r[0] === lead.LeadID);
    const H = TABS.Leads;
    sh.getRange(idx + 1, H.indexOf('ClientID') + 1).setValue(clientId);
    sh.getRange(idx + 1, H.indexOf('ProjectID') + 1).setValue(proj.id);
    sh.getRange(idx + 1, H.indexOf('Stage') + 1).setValue('Won');
  });
  log_(user.Email, 'lead_converted', lead.LeadID, clientId + ' / ' + proj.id);
  return { clientId, projectId: proj.id };
}

/* =====================================================================
 * Subscriptions
 * ===================================================================== */

function monthsBetween_(a, b) { const x = new Date(a), y = new Date(b); return (y.getFullYear() - x.getFullYear()) * 12 + (y.getMonth() - x.getMonth()); }
function period_(d) { const t = new Date(d); return t.getFullYear() + '-' + ('0' + (t.getMonth() + 1)).slice(-2); }

function subProgress_(s) {
  const invs = readTable_('Invoices').filter(i => i.SubscriptionID === s.SubscriptionID && i.Kind !== 'Onboarding' && i.Status !== 'Cancelled');
  const billed = invs.length;
  const paid = invs.filter(i => invoiceMoney_(i).Shown === 'Paid').length;
  const term = num_(s.TermMonths);
  const start = day_(s.Start);
  let next = '';
  if (s.Status === 'Active' && (!term || billed < term)) {
    const base = start ? new Date(start) : new Date();
    const n = new Date(base.getFullYear(), base.getMonth() + billed, Math.min(28, num_(s.BillingDay) || 1));
    next = ymd_(n);
  }
  const ends = term && start ? ymd_(new Date(new Date(start).getFullYear(), new Date(start).getMonth() + term, new Date(start).getDate())) : '';
  return { MonthsBilled: billed, MonthsPaid: paid, MonthsLeft: term ? Math.max(0, term - paid) : '', NextBilling: next, TermEnds: ends,
    OwnershipDue: s.Kind === 'Lease-to-own (24 months)' && term && paid >= term };
}

/** Creates the month's invoices for every active subscription that started on or before that month (once per month). */
function billSubscriptions_(b) {
  const user = requirePerm_(b.token, 'subs.edit');
  if (!can_(user, 'invoices.edit')) throw userError_('Billing needs access to create invoices.', 'forbidden');
  const period = /^\d{4}-\d{2}$/.test(String(b.period || '')) ? String(b.period) : period_(new Date());
  const created = [], skipped = [];
  readTable_('Subscriptions').filter(s => s.Status === 'Active').forEach(s => {
    if (!s.Start || period_(s.Start) > period) { skipped.push(s.SubscriptionID + ': starts later'); return; }
    const invs = readTable_('Invoices').filter(i => i.SubscriptionID === s.SubscriptionID && i.Status !== 'Cancelled');
    if (invs.some(i => i.Period === period && i.Kind !== 'Onboarding')) { skipped.push(s.SubscriptionID + ': already billed'); return; }
    const term = num_(s.TermMonths);
    if (term && invs.filter(i => i.Kind !== 'Onboarding').length >= term) { skipped.push(s.SubscriptionID + ': term complete'); return; }
    const n = invs.filter(i => i.Kind !== 'Onboarding').length + 1;
    const [y, m] = period.split('-').map(Number);
    const issued = ymd_(new Date(y, m - 1, Math.min(28, num_(s.BillingDay) || 1)));
    const label = String(s.Plan) + ' – ' + period + (term ? ' (month ' + n + ' of ' + term + ')' : '');
    const r = saveRecord_({ token: b.token, entity: 'invoices', data: { ClientID: s.ClientID, ProjectID: s.ProjectID, SubscriptionID: s.SubscriptionID,
      Kind: s.Kind === 'Care plan' ? 'Care plan' : 'Subscription', Period: period, Lines: [{ d: label, q: 1, p: num_(s.Monthly) }], Issued: issued,
      Due: issued, Status: 'Sent', Demo: s.Demo } });
    created.push(r.id);
  });
  log_(user.Email, 'subscriptions_billed', period, created.length + ' invoice(s)');
  return { period, created, skipped };
}

function onboardingInvoice_(b) {
  const user = requirePerm_(b.token, 'invoices.edit');
  const s = mustFind_(entity_('subscriptions'), b.id);
  if (!num_(s.Onboarding)) throw userError_('This subscription has no onboarding fee.');
  if (readTable_('Invoices').some(i => i.SubscriptionID === s.SubscriptionID && i.Kind === 'Onboarding' && i.Status !== 'Cancelled')) throw userError_('The onboarding invoice already exists.');
  return saveRecord_({ token: b.token, entity: 'invoices', data: { ClientID: s.ClientID, ProjectID: s.ProjectID, SubscriptionID: s.SubscriptionID, Kind: 'Onboarding',
    Lines: [{ d: 'Onboarding fee: ' + s.Plan, q: 1, p: num_(s.Onboarding) }], Status: 'Draft', Demo: s.Demo } });
}

/* =====================================================================
 * Systems: status checks against the live address
 * ===================================================================== */

function checkSystems_(b) {
  const user = requirePerm_(b.token, 'systems.view');
  const e = entity_('systems');
  const list = readTable_(e.tab).filter(s => s.LiveUrl && (!b.id || s.SystemID === b.id) && s.Status !== 'Retired');
  const results = checkUrls_(list.map(s => s.LiveUrl));
  withLock_(() => {
    const sh = sheet_(e.tab); const rows = sh.getDataRange().getValues(); const H = TABS.Systems;
    list.forEach((s, k) => {
      const idx = rows.findIndex((r, i) => i > 0 && r[0] === s.SystemID);
      if (idx < 1) return;
      sh.getRange(idx + 1, H.indexOf('Health') + 1).setValue(results[k].up ? 'Up' : 'Down');
      sh.getRange(idx + 1, H.indexOf('HealthCode') + 1).setValue(results[k].code);
      sh.getRange(idx + 1, H.indexOf('LastChecked') + 1).setValue(new Date());
    });
  });
  if (user) log_(user.Email, 'systems_checked', b.id || 'all', results.filter(r => r.up).length + ' up, ' + results.filter(r => !r.up).length + ' down');
  return { checked: list.map((s, k) => ({ id: s.SystemID, name: s.Name, up: results[k].up, code: results[k].code })) };
}
function checkUrls_(urls) {
  if (typeof BROWSER_DEMO_ !== 'undefined' && BROWSER_DEMO_) return urls.map(() => ({ up: true, code: 'demo' }));
  if (!urls.length) return [];
  try {
    const res = UrlFetchApp.fetchAll(urls.map(u => ({ url: u, muteHttpExceptions: true, followRedirects: true, validateHttpsCertificates: true })));
    return res.map(r => { const c = r.getResponseCode(); return { up: c >= 200 && c < 400, code: c }; });
  } catch (e) {
    return urls.map(u => { try { const c = UrlFetchApp.fetch(u, { muteHttpExceptions: true }).getResponseCode(); return { up: c >= 200 && c < 400, code: c }; } catch (x) { return { up: false, code: 'error' }; } });
  }
}
/** Time-driven trigger (installed from the sheet menu): daily check, emails the owner if something is down. */
function dailySystemCheck() {
  const e = entity_('systems');
  const list = readTable_(e.tab).filter(s => s.LiveUrl && s.Status === 'Live');
  const res = checkUrls_(list.map(s => s.LiveUrl));
  withLock_(() => {
    const sh = sheet_(e.tab); const rows = sh.getDataRange().getValues(); const H = TABS.Systems;
    list.forEach((s, k) => { const idx = rows.findIndex((r, i) => i > 0 && r[0] === s.SystemID); if (idx < 1) return;
      sh.getRange(idx + 1, H.indexOf('Health') + 1).setValue(res[k].up ? 'Up' : 'Down'); sh.getRange(idx + 1, H.indexOf('HealthCode') + 1).setValue(res[k].code); sh.getRange(idx + 1, H.indexOf('LastChecked') + 1).setValue(new Date()); });
  });
  const down = list.filter((s, k) => !res[k].up);
  if (down.length && prop_('OWNER_EMAIL')) sendMail_(prop_('OWNER_EMAIL'), 'System check: ' + down.length + ' system(s) not responding', '<p>' + down.map(s => esc_(s.Name) + ' (' + esc_(s.LiveUrl) + ')').join('<br>') + '</p>' + siteLink_('/portal/#/systems', 'Open Systems'));
}

/* =====================================================================
 * Settings
 * ===================================================================== */

const SETTING_KEYS = { company_name: 'Company name on documents', company_reg: 'Company registration number', company_vat_no: 'VAT number', company_email: 'Email on documents',
  company_phone: 'Phone on documents', company_address: 'Address on documents', vat_registered: 'VAT registered (yes / no)', vat_rate: 'VAT rate %',
  invoice_terms_days: 'Days to pay an invoice', quote_valid_days: 'Days a quotation is valid', bank_name: 'Bank', bank_account_name: 'Account name',
  bank_account_no: 'Account number', bank_branch: 'Branch code', document_footer: 'Footer on quotations and invoices', terms_url: 'Terms and conditions link',
  whatsapp_number: 'WhatsApp number for clients (with country code)', monthly_target: 'Monthly revenue target (rand, for the dashboard)', notify_email: 'Who gets new website quotations (emails, comma separated; blank = owner)' };
const SETTING_DEFAULTS = { company_name: 'M-Tech Business Solutions', vat_registered: 'no', vat_rate: '15', invoice_terms_days: '7', quote_valid_days: '30',
  document_footer: 'Thank you for your business. All terms and conditions apply.', terms_url: 'https://mathonsimm.github.io/M-Tech-Business-Solutions/terms/',
  company_phone: '072 259 2240', whatsapp_number: '27722592240' };

let SETTINGS_CACHE_ = null;
function setting_(k) {
  if (!SETTINGS_CACHE_) { SETTINGS_CACHE_ = {}; readTable_('Settings').forEach(r => { SETTINGS_CACHE_[r.Key] = String(r.Value).replace(/^'/, ''); }); }
  return SETTINGS_CACHE_[k] !== undefined && SETTINGS_CACHE_[k] !== '' ? SETTINGS_CACHE_[k] : (SETTING_DEFAULTS[k] || '');
}
function getSettings_(b) {
  const user = requireUser_(b.token);
  const showBank = can_(user, 'settings.view') || can_(user, 'invoices.view');
  const values = {};
  Object.keys(SETTING_KEYS).forEach(k => { if (k.indexOf('bank_') !== 0 || showBank) values[k] = setting_(k); });
  return { labels: SETTING_KEYS, values, canEdit: can_(user, 'settings.manage'), version: APP.version, lists: lists_() };
}
function saveSettings_(b) {
  const user = requirePerm_(b.token, 'settings.manage');
  const v = b.values || {};
  withLock_(() => {
    const sh = sheet_('Settings'); const rows = sh.getDataRange().getValues();
    Object.keys(SETTING_KEYS).forEach(k => {
      if (!(k in v)) return;
      let val = safe_(v[k], 300);
      if (k === 'vat_registered') val = /^y/i.test(val) ? 'yes' : 'no';
      if (['vat_rate', 'invoice_terms_days', 'quote_valid_days'].indexOf(k) !== -1 && !(Number(val) >= 0)) throw userError_(SETTING_KEYS[k] + ' must be a number.');
      const idx = rows.findIndex((r, i) => i > 0 && r[0] === k);
      if (idx > 0) sh.getRange(idx + 1, 2, 1, 3).setValues([[val, new Date(), user.Email]]); else sh.appendRow([k, val, new Date(), user.Email]);
    });
  });
  SETTINGS_CACHE_ = null;
  log_(user.Email, 'settings_saved', 'Settings', Object.keys(v).filter(k => k in SETTING_KEYS && k.indexOf('bank_') !== 0).join(', ') + (Object.keys(v).some(k => k.indexOf('bank_') === 0) ? ', bank details' : ''));
  return { saved: true };
}
function lists_() {
  return { leadStages: LEAD_STAGES, leadSources: LEAD_SOURCES, services: SERVICES, clientStatuses: CLIENT_STATUSES, projectStages: PROJECT_STAGES, health: PROJECT_HEALTH,
    models: MODELS, taskStatuses: TASK_STATUSES, priorities: PRIORITIES, systemTypes: SYSTEM_TYPES, systemStatuses: SYSTEM_STATUSES, ticketStatuses: TICKET_STATUSES, reqStatuses: REQ_STATUSES, reqChannels: REQ_CHANNELS,
    quoteStatuses: QUOTE_STATUSES, invoiceKinds: INVOICE_KINDS, invoiceStatuses: INVOICE_SET_STATUSES, payMethods: PAY_METHODS, subKinds: SUB_KINDS, subStatuses: SUB_STATUSES,
    subPlans: SUB_PLANS };
}

/* =====================================================================
 * Dashboard, reports and search
 * ===================================================================== */

function monthKeys_(n) { const out = [], d = new Date(); d.setDate(1); for (let i = n - 1; i >= 0; i--) { const x = new Date(d.getFullYear(), d.getMonth() - i, 1); out.push(period_(x)); } return out; }
function monthLabel_(k) { const [y, m] = k.split('-').map(Number); return ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][m - 1] + (m === 1 ? ' ' + String(y).slice(2) : ''); }

function dashboard_(b) {
  const user = requirePerm_(b.token, 'dashboard.view');
  const C = p => can_(user, p);
  const today = startOfToday_(), in14 = today + 14 * 86400000, monthStart = new Date(new Date().getFullYear(), new Date().getMonth(), 1).getTime();
  const out = { kpis: {}, charts: {}, attention: [], deadlines: [], activity: [], systems: [], me: user.Email };
  const months = monthKeys_(6);
  out.charts.months = months.map(monthLabel_);
  if (C('leads.view')) {
    const leads = readTable_('Leads');
    const open = leads.filter(l => LEAD_OPEN.indexOf(l.Stage) !== -1);
    out.kpis.openLeads = open.length;
    out.kpis.pipelineValue = open.reduce((s, l) => s + num_(l.Value), 0);
    out.kpis.newLeads30 = leads.filter(l => day_(l.Created) >= today - 30 * 86400000).length;
    out.kpis.wonThisMonth = leads.filter(l => l.Stage === 'Won' && day_(l.Updated) >= monthStart).length;
    out.charts.leads = months.map(m => leads.filter(l => period_(l.Created) === m).length);
    out.charts.pipeline = LEAD_OPEN.map(s => [s, open.filter(l => l.Stage === s).length, open.filter(l => l.Stage === s).reduce((a, l) => a + num_(l.Value), 0)]);
    open.filter(l => l.NextDate && day_(l.NextDate) < today + 86400000).slice(0, 6).forEach(l => out.attention.push({ kind: 'lead', id: l.LeadID, text: 'Follow up ' + l.Name + (l.NextAction ? ': ' + l.NextAction : ''), when: ymd_(l.NextDate) }));
    open.filter(l => l.Stage === 'New' && !l.Owner).slice(0, 4).forEach(l => out.attention.push({ kind: 'lead', id: l.LeadID, text: 'New lead nobody owns yet: ' + l.Name, when: ymd_(l.Created) }));
  }
  if (C('leads.view')) {
    const reqs = readTable_('Requests');
    out.kpis.newRequests = reqs.filter(r => r.Status === 'New').length;
    out.kpis.openRequests = reqs.filter(r => REQ_OPEN.indexOf(r.Status) !== -1).length;
    reqs.filter(r => r.Status === 'New').slice(-6).reverse().forEach(r => out.attention.unshift({ kind: 'request', id: r.RequestID, text: 'New website request: ' + r.Name + (r.Company ? ' (' + r.Company + ')' : '') + ', ' + r.Package + ' via ' + r.Channel, when: ymd_(r.Created) }));
    // sales funnel, last 90 days: website requests → quotations sent → accepted
    const since = today - 90 * 86400000, quotes = readTable_('Quotes');
    const sentQ = quotes.filter(q => day_(q.Created) >= since && ['Sent', 'Accepted', 'Declined', 'Expired'].indexOf(q.Status) !== -1);
    const accQ = quotes.filter(q => q.Status === 'Accepted' && day_(q.AcceptedAt || q.Updated) >= since);
    const leads90 = readTable_('Leads').filter(l => day_(l.Created) >= since).length;
    out.funnel = { days: 90, steps: [['Enquiries and leads', leads90], ['Website requests', reqs.filter(r => day_(r.Created) >= since).length], ['Quotations sent', sentQ.length], ['Accepted', accQ.length]],
      acceptedValue: accQ.reduce((a, q) => a + num_(q.Total), 0), acceptedOnline: accQ.filter(q => q.AcceptedBy).length,
      monthlyWon: accQ.filter(q => q.Option === 'Subscription').reduce((a, q) => a + num_(q.Monthly), 0),
      winRate: sentQ.length ? Math.round(accQ.length / sentQ.length * 100) : 0, avgDeal: accQ.length ? Math.round(accQ.reduce((a, q) => a + num_(q.Total), 0) / accQ.length) : 0 };
    out.charts.requests = months.map(m => reqs.filter(r => period_(r.Created) === m).length);
    out.charts.accepted = months.map(m => quotes.filter(q => q.Status === 'Accepted' && period_(q.AcceptedAt || q.Updated) === m).length);
    const pk = {}; reqs.filter(r => day_(r.Created) >= since).forEach(r => { const k = String(r.Package || 'Other').replace('M-Tech ', ''); pk[k] = (pk[k] || 0) + 1; });
    out.charts.packages = Object.keys(pk).sort((a, b) => pk[b] - pk[a]).map(k => [k, pk[k]]);
    reqs.filter(r => REQ_OPEN.indexOf(r.Status) !== -1 && r.NextDate && day_(r.NextDate) < today + 86400000).slice(0, 4).forEach(r => out.attention.push({ kind: 'request', id: r.RequestID, text: 'Follow up request from ' + r.Name + (r.NextAction ? ': ' + r.NextAction : ''), when: ymd_(r.NextDate) }));
  }
  if (C('projects.view')) {
    const projects = readTable_('Projects'), tasks = readTable_('Tasks');
    const active = projects.filter(p => PROJECT_OPEN.indexOf(p.Stage) !== -1);
    out.kpis.activeProjects = active.length;
    out.kpis.atRisk = active.filter(p => p.Health !== 'On track').length;
    out.kpis.overdueTasks = tasks.filter(t => t.Status !== 'Done' && t.Due && day_(t.Due) < today).length;
    out.kpis.myOpenTasks = tasks.filter(t => t.Status !== 'Done' && String(t.Owner).toLowerCase() === user.Email).length;
    out.charts.projects = PROJECT_STAGES.slice(0, 7).map(s => [s, projects.filter(p => p.Stage === s).length]);
    out.charts.projectsDone = months.map(m => projects.filter(p => p.Stage === 'Completed' && period_(p.Updated) === m).length);
    active.filter(p => p.Health !== 'On track').forEach(p => out.attention.push({ kind: 'project', id: p.ProjectID, text: p.Name + ' is ' + String(p.Health).toLowerCase(), when: ymd_(p.Due) }));
    tasks.filter(t => t.Status !== 'Done' && t.Due && day_(t.Due) < today).slice(0, 6).forEach(t => out.attention.push({ kind: 'task', id: t.TaskID, text: 'Overdue task: ' + t.Title, when: ymd_(t.Due) }));
    active.filter(p => p.Due && day_(p.Due) >= today && day_(p.Due) <= in14).forEach(p => out.deadlines.push({ kind: 'project', id: p.ProjectID, text: p.Name, sub: p.Stage, when: ymd_(p.Due) }));
    tasks.filter(t => t.Status !== 'Done' && t.Due && day_(t.Due) >= today && day_(t.Due) <= in14).forEach(t => out.deadlines.push({ kind: 'task', id: t.TaskID, text: t.Title, sub: (namesMap_()[t.ProjectID] || 'Task'), when: ymd_(t.Due) }));
    out.deadlines.sort((a, c) => a.when < c.when ? -1 : 1); out.deadlines = out.deadlines.slice(0, 8);
    out.colors = colorsMap_();
    out.progress = active.map(p => {
      const pt = tasks.filter(t => t.ProjectID === p.ProjectID), done = pt.filter(t => t.Status === 'Done').length;
      const pct = pt.length ? Math.round(done / pt.length * 100) : num_(p.Progress);
      return { id: p.ProjectID, name: p.Name, client: namesMap_()[p.ClientID] || '', pkg: p.Package || p.Model || '', stage: p.Stage, health: p.Health, pct, tasks: pt.length, done, due: ymd_(p.Due), late: p.Due && day_(p.Due) < today };
    }).sort((a, b) => (a.due || '9') < (b.due || '9') ? -1 : 1).slice(0, 8);
    out.myTasks = tasks.filter(t => t.Status !== 'Done' && String(t.Owner).toLowerCase() === user.Email).sort((a, c) => (day_(a.Due) || 9e15) - (day_(c.Due) || 9e15)).slice(0, 6).map(t => view_('tasks', t));
  }
  if (C('invoices.view')) {
    const invs = readTable_('Invoices').filter(i => i.Status !== 'Cancelled' && i.Status !== 'Draft');
    const money = invs.map(i => Object.assign({ i }, invoiceMoney_(i)));
    const pays = readTable_('Payments');
    out.kpis.invoicedThisMonth = invs.filter(i => day_(i.Issued) >= monthStart).reduce((s, i) => s + num_(i.Total), 0);
    out.kpis.collectedThisMonth = pays.filter(p => day_(p.Date) >= monthStart).reduce((s, p) => s + num_(p.Amount), 0);
    out.kpis.outstanding = money.reduce((s, m) => s + m.Balance, 0);
    out.kpis.overdueAmount = money.filter(m => m.Shown === 'Overdue').reduce((s, m) => s + m.Balance, 0);
    out.kpis.target = num_(setting_('monthly_target'));
    out.kpis.unverified = pays.filter(p => p.Status !== 'Verified').length;
    out.charts.invoiced = months.map(m => invs.filter(i => period_(i.Issued) === m).reduce((s, i) => s + num_(i.Total), 0));
    out.charts.collected = months.map(m => pays.filter(p => period_(p.Date) === m).reduce((s, p) => s + num_(p.Amount), 0));
    money.filter(m => m.Shown === 'Overdue').slice(0, 6).forEach(m => out.attention.push({ kind: 'invoice', id: m.i.InvoiceID, text: 'Overdue: ' + m.i.InvoiceID + ' ' + (namesMap_()[m.i.ClientID] || '') + ' R ' + zar_(m.Balance), when: ymd_(m.i.Due) }));
    if (out.kpis.unverified && C('pay.verify')) out.attention.push({ kind: 'payments', id: '', text: out.kpis.unverified + ' payment(s) waiting to be verified', when: '' });
  }
  if (C('subs.view')) {
    const subs = readTable_('Subscriptions').filter(s => s.Status === 'Active');
    out.kpis.mrr = subs.reduce((s, x) => s + num_(x.Monthly), 0);
    out.kpis.activeSubs = subs.length;
    const thisPeriod = period_(new Date());
    const unbilled = subs.filter(s => period_(s.Start) <= thisPeriod && !readTable_('Invoices').some(i => i.SubscriptionID === s.SubscriptionID && i.Period === thisPeriod && i.Status !== 'Cancelled'));
    if (unbilled.length && C('subs.edit')) out.attention.push({ kind: 'billing', id: '', text: unbilled.length + ' subscription(s) not billed for ' + thisPeriod, when: '' });
  }
  if (C('systems.view')) {
    const sys = readTable_('Systems').filter(s => s.Status !== 'Retired');
    out.systems = sys.map(s => view_('systems', s));
    out.kpis.systemsLive = sys.filter(s => s.Status === 'Live').length;
    out.kpis.systemsBuilding = sys.filter(s => s.Status === 'In progress').length;
    out.kpis.systemsDown = sys.filter(s => s.Health === 'Down').length;
    sys.filter(s => s.Health === 'Down').forEach(s => out.attention.push({ kind: 'system', id: s.SystemID, text: s.Name + ' did not respond at the last check', when: ymd_(s.LastChecked) }));
  }
  if (C('support.view')) {
    const t = readTable_('Tickets');
    out.kpis.openTickets = t.filter(x => x.Status !== 'Resolved').length;
    t.filter(x => x.Status !== 'Resolved' && x.Priority === 'Urgent').forEach(x => out.attention.push({ kind: 'ticket', id: x.TicketID, text: 'Urgent ticket: ' + x.Subject, when: ymd_(x.Created) }));
  }
  if (C('audit.view') || C('dashboard.view')) out.activity = readTail_('Activity', 300).filter(a => !/^(sign_in|mfa_|password_|sign_in_failed)/.test(a.Action)).slice(-10).reverse().map(a => ({ time: iso_(a.Time), actor: namesMap_()[a.Actor] || a.Actor, action: a.Action, target: a.Target, details: a.Details }));
  out.attention = out.attention.slice(0, 12);
  out.names = namesMap_();
  return out;
}

function report_(b) {
  const user = requirePerm_(b.token, 'reports.view');
  const C = p => can_(user, p);
  const from = String(b.from || ymd_(new Date(new Date().getFullYear(), new Date().getMonth() - 5, 1)));
  const to = String(b.to || ymd_(new Date()));
  const inRange = d => { const s = ymd_(d); return s && s >= from && s <= to; };
  const names = namesMap_();
  const out = { from, to, sections: [] };
  // months in range
  const months = []; { let d = new Date(from); d.setDate(1); const end = new Date(to); while (d <= end && months.length < 36) { months.push(period_(d)); d = new Date(d.getFullYear(), d.getMonth() + 1, 1); } }
  if (C('invoices.view')) {
    const invs = readTable_('Invoices').filter(i => i.Status !== 'Cancelled' && i.Status !== 'Draft');
    const pays = readTable_('Payments');
    const rangeInv = invs.filter(i => inRange(i.Issued)), rangePay = pays.filter(p => inRange(p.Date));
    out.sections.push({ id: 'revenue', title: 'Revenue by month', columns: ['Month', 'Invoiced', 'Collected'], money: [1, 2],
      rows: months.map(m => [monthLabel_(m) + ' ' + m.slice(0, 4), rangeInv.filter(i => period_(i.Issued) === m).reduce((s, i) => s + num_(i.Total), 0), rangePay.filter(p => period_(p.Date) === m).reduce((s, p) => s + num_(p.Amount), 0)]),
      totals: ['Total', rangeInv.reduce((s, i) => s + num_(i.Total), 0), rangePay.reduce((s, p) => s + num_(p.Amount), 0)] });
    const byClient = {};
    rangeInv.forEach(i => { const k = i.ClientID; byClient[k] = byClient[k] || [names[k] || k, 0, 0, 0]; byClient[k][1] += num_(i.Total); });
    invs.forEach(i => { const k = i.ClientID; const m = invoiceMoney_(i); if (!byClient[k] && m.Balance) byClient[k] = [names[k] || k, 0, 0, 0]; if (byClient[k]) byClient[k][3] += m.Balance; });
    rangePay.forEach(p => { const k = p.ClientID; byClient[k] = byClient[k] || [names[k] || k, 0, 0, 0]; byClient[k][2] += num_(p.Amount); });
    out.sections.push({ id: 'clients', title: 'By client', columns: ['Client', 'Invoiced', 'Collected', 'Outstanding now'], money: [1, 2, 3], rows: Object.values(byClient).sort((a, c) => c[1] - a[1]) });
    const age = [['Not yet due', 0, 0], ['1–30 days late', 0, 0], ['31–60 days late', 0, 0], ['61–90 days late', 0, 0], ['Over 90 days late', 0, 0]];
    invs.forEach(i => { const m = invoiceMoney_(i); if (!m.Balance) return; const late = Math.floor((startOfToday_() - day_(i.Due)) / 86400000); const k = late <= 0 ? 0 : late <= 30 ? 1 : late <= 60 ? 2 : late <= 90 ? 3 : 4; age[k][1]++; age[k][2] += m.Balance; });
    out.sections.push({ id: 'aging', title: 'Money owed (age of unpaid invoices)', columns: ['Age', 'Invoices', 'Amount'], money: [2], rows: age });
  }
  if (C('subs.view')) {
    const subs = readTable_('Subscriptions');
    const plans = {};
    subs.filter(s => s.Status === 'Active').forEach(s => { plans[s.Plan] = plans[s.Plan] || [s.Plan, 0, 0]; plans[s.Plan][1]++; plans[s.Plan][2] += num_(s.Monthly); });
    out.sections.push({ id: 'mrr', title: 'Monthly recurring revenue (active plans)', columns: ['Plan', 'Active', 'Per month'], money: [2], rows: Object.values(plans),
      totals: ['Total', Object.values(plans).reduce((s, p) => s + p[1], 0), Object.values(plans).reduce((s, p) => s + p[2], 0)] });
  }
  if (C('leads.view')) {
    const leads = readTable_('Leads').filter(l => inRange(l.Created));
    out.sections.push({ id: 'pipeline', title: 'Leads by stage (created in period)', columns: ['Stage', 'Leads', 'Value'], money: [2], rows: LEAD_STAGES.map(s => [s, leads.filter(l => l.Stage === s).length, leads.filter(l => l.Stage === s).reduce((a, l) => a + num_(l.Value), 0)]) });
    const won = leads.filter(l => l.Stage === 'Won').length, lost = leads.filter(l => l.Stage === 'Lost').length;
    out.winRate = won + lost ? Math.round(won / (won + lost) * 100) : null;
    out.sections.push({ id: 'sources', title: 'Where leads came from', columns: ['Source', 'Leads', 'Won'], rows: LEAD_SOURCES.map(s => [s, leads.filter(l => l.Source === s).length, leads.filter(l => l.Source === s && l.Stage === 'Won').length]).filter(r => r[1]) });
  }
  if (C('projects.view')) {
    const projects = readTable_('Projects'), tasks = readTable_('Tasks');
    out.sections.push({ id: 'projects', title: 'Projects by stage', columns: ['Stage', 'Projects', 'On track', 'At risk or blocked'], rows: PROJECT_STAGES.map(s => { const p = projects.filter(x => x.Stage === s); return [s, p.length, p.filter(x => x.Health === 'On track').length, p.filter(x => x.Health !== 'On track').length]; }).filter(r => r[1]) });
    const staff = {};
    tasks.forEach(t => { const k = String(t.Owner || 'unassigned').toLowerCase(); staff[k] = staff[k] || [names[k] || k, 0, 0, 0]; if (t.Status === 'Done') { if (inRange(t.Completed)) staff[k][3]++; } else { staff[k][1]++; if (t.Due && day_(t.Due) < startOfToday_()) staff[k][2]++; } });
    out.sections.push({ id: 'workload', title: 'Workload by person', columns: ['Person', 'Open tasks', 'Overdue', 'Done in period'], rows: Object.values(staff) });
  }
  if (C('support.view')) {
    const t = readTable_('Tickets').filter(x => inRange(x.Created));
    out.sections.push({ id: 'support', title: 'Support tickets (created in period)', columns: ['Status', 'Tickets', 'Minutes logged'], rows: TICKET_STATUSES.map(s => [s, t.filter(x => x.Status === s).length, t.filter(x => x.Status === s).reduce((a, x) => a + num_(x.Minutes), 0)]) });
  }
  return out;
}

function search_(b) {
  const user = requireUser_(b.token);
  const q = String(b.q || '').trim().toLowerCase();
  if (q.length < 2) return { results: [] };
  const out = [];
  Object.keys(ENTITIES).forEach(name => {
    const e = ENTITIES[name];
    if (!can_(user, e.view) || name === 'payments') return;
    readTable_(e.tab).forEach(r => {
      const hay = TABS[e.tab].filter(h => ['Lines', 'PasswordHash'].indexOf(h) === -1).map(h => String(r[h] || '')).join(' ').toLowerCase();
      if (hay.indexOf(q) !== -1) out.push({ entity: name, id: r[e.id], title: e.title(r), sub: r.Stage || r.Status || '' });
    });
  });
  return { results: out.slice(0, 30) };
}

/* =====================================================================
 * Register the actions
 * ===================================================================== */

Object.assign(ACTIONS, {
  list: listRecords_,
  get: getRecord_,
  save: saveRecord_,
  remove: deleteRecord_,
  convertLead: convertLead_,
  quoteStatus: setQuoteStatus_,
  quoteToInvoice: quoteToInvoice_,
  verifyPayment: verifyPayment_,
  billSubscriptions: billSubscriptions_,
  onboardingInvoice: onboardingInvoice_,
  checkSystems: checkSystems_,
  dashboard: dashboard_,
  report: report_,
  search: search_,
  settings: getSettings_,
  saveSettings: saveSettings_,
});

/** Creates tabs and default settings (called from setup()). */
function opsSetup_() {
  ['Clients', 'Leads', 'Projects', 'Tasks', 'Systems', 'Tickets', 'Quotes', 'Invoices', 'Payments', 'Subscriptions', 'Settings', 'Counters'].forEach(t => sheet_(t));
}
