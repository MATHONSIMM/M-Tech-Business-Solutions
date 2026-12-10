/**
 * Client portal: one private link per client (/client/?c=C-1001&t=<token>), no password to remember.
 * The client sees their projects (stage, progress, next steps), sends the files each project needs
 * (straight into the project's Google Drive folder), reads and accepts quotations, sees invoices with
 * what is still owed and the banking details, and logs support requests.
 * Links last 90 days; staff can renew or switch a link off at any time. Every visit and action is in the activity log.
 */
const PORTAL_DAYS = 90;

Object.assign(ACTIONS, {
  portalLink: b => portalLink_(b),
  portalRevoke: b => portalRevoke_(b),
  portalView: b => portalView_(b),
  portalFiles: b => portalFiles_(b),
  portalUpload: b => portalUpload_(b),
  portalTicket: b => portalTicket_(b),
});

function portalUrl_(clientId, token, project) {
  return siteUrl_('/client/?c=' + encodeURIComponent(clientId) + '&t=' + token + (project ? '#files-' + encodeURIComponent(project) : ''));
}

/** Staff: the client's portal link (made the first time, or fresh with renew). */
function portalLink_(b) {
  const e = entity_('clients'), user = requirePerm_(b.token, e.view);
  const c = mustFind_(e, b.clientId);
  if (!canEditRecord_(user, 'clients', c)) throw userError_('You do not have permission to share this client’s portal.', 'forbidden');
  let t = String(c.PortalToken || ''), until = c.PortalUntil ? new Date(c.PortalUntil) : null;
  const fresh = b.renew || !/^[a-f0-9]{40,}$/.test(t) || !until || until < new Date();
  if (fresh) {
    if (b.renew || !/^[a-f0-9]{40,}$/.test(t)) t = randomToken_();
    until = new Date(Date.now() + PORTAL_DAYS * 864e5);
    patchRow_(e, c.ClientID, { PortalToken: t, PortalUntil: until });
    log_(user.Email, b.renew ? 'portal_renewed' : 'portal_link', c.ClientID, 'Portal link valid until ' + ymd_(until));
  }
  return { url: portalUrl_(c.ClientID, t, b.projectId && /^P-\d+$/.test(String(b.projectId)) ? b.projectId : ''), until: ymd_(until) };
}

function portalRevoke_(b) {
  const e = entity_('clients'), user = requirePerm_(b.token, e.view);
  const c = mustFind_(e, b.clientId);
  if (!canEditRecord_(user, 'clients', c)) throw userError_('You do not have permission to change this client’s portal.', 'forbidden');
  patchRow_(e, c.ClientID, { PortalToken: '', PortalUntil: '' });
  log_(user.Email, 'portal_off', c.ClientID, 'Portal link switched off');
  return { off: true };
}

/** The client behind a portal link, or a friendly refusal. */
function portalClient_(b) {
  publicRateLimit_();
  const id = String(b.c || '').trim().toUpperCase().slice(0, 20);
  const c = /^C-\d+$/.test(id) ? findRow_(entity_('clients'), id) : null;
  if (!c || !c.PortalToken || !sameToken_(b.t, c.PortalToken)) throw userError_('This portal link is not valid any more. Please ask us for a new one.', 'notfound');
  if (!c.PortalUntil || new Date(c.PortalUntil) < new Date()) throw userError_('This portal link has expired. Please ask us for a new one; it only takes a minute.', 'notfound');
  return c;
}
function portalProject_(c, projectId) {
  const p = findRow_(entity_('projects'), String(projectId || ''));
  if (!p || p.ClientID !== c.ClientID) throw userError_('That project is not on your account.', 'forbidden');
  return p;
}
function clean_(v) { return String(v == null ? '' : v).replace(/^'/, ''); }

/** Public: everything the client portal shows. */
function portalView_(b) {
  const c = portalClient_(b), cid = c.ClientID, colors = colorsMap_();
  const seen = CacheService.getScriptCache(), sk = 'portal-seen:' + cid;
  if (!seen.get(sk)) { log_('client', 'portal_opened', cid, 'Client opened their portal'); seen.put(sk, '1', 3600); }
  const tasks = readTable_('Tasks');
  const projects = readTable_('Projects').filter(p => p.ClientID === cid && p.Stage !== 'Cancelled').map(p => {
    const mine = tasks.filter(t => t.ProjectID === p.ProjectID), open = mine.filter(t => t.Status !== 'Done');
    open.sort((x, y) => (x.Due ? new Date(x.Due) : 9e15) - (y.Due ? new Date(y.Due) : 9e15));
    return { id: p.ProjectID, name: clean_(p.Name), stage: p.Stage, progress: num_(p.Progress), health: p.Health, start: ymd_(p.Start), due: ymd_(p.Due), color: colors[p.ProjectID] || '',
      tasksDone: mine.length - open.length, tasksTotal: mine.length, next: open.slice(0, 3).map(t => ({ title: clean_(t.Title), due: ymd_(t.Due) })) };
  }).sort((x, y) => (x.stage === 'Completed') - (y.stage === 'Completed'));
  const quotes = readTable_('Quotes').filter(q => q.ClientID === cid && ['Sent', 'Accepted', 'Declined'].indexOf(q.Status) !== -1).map(q => {
    const status = q.Status === 'Sent' && isExpired_(q) ? 'Expired' : q.Status;
    return { id: q.QuoteID, title: clean_(q.Title), total: num_(q.Total), monthly: num_(q.Monthly), option: q.Option || 'Once-off', status, validUntil: ymd_(q.ValidUntil),
      link: status === 'Sent' || status === 'Accepted' ? acceptLink_(q.QuoteID) : '' };
  }).reverse();
  let owed = 0;
  const invoices = readTable_('Invoices').filter(i => i.ClientID === cid && i.Status !== 'Draft' && i.Status !== 'Cancelled').map(i => {
    const m = invoiceMoney_(i); owed += m.Balance;
    return { id: i.InvoiceID, kind: i.Kind, period: clean_(i.Period), issued: ymd_(i.Issued), due: ymd_(i.Due), total: num_(i.Total), paid: m.Paid, balance: m.Balance, status: m.Shown };
  }).reverse();
  const tickets = readTable_('Tickets').filter(t => t.ClientID === cid).map(t => ({ id: t.TicketID, subject: clean_(t.Subject), status: t.Status, created: ymd_(t.Created), resolved: ymd_(t.Resolved) })).reverse();
  const systems = readTable_('Systems').filter(s => s.ClientID === cid && s.Status !== 'Retired').map(s => ({ id: s.SystemID, name: clean_(s.Name), url: /^https?:\/\//.test(String(s.LiveUrl)) ? String(s.LiveUrl) : '', status: s.Status, health: s.Health }));
  owed = Math.round(owed * 100) / 100;
  return {
    client: { id: cid, name: clean_(c.Name), contact: clean_(c.ContactPerson) }, until: ymd_(c.PortalUntil),
    company: { name: setting_('company_name') || APP.name, whatsapp: waNumber_(), phone: setting_('company_phone'), email: setting_('company_email') },
    projects, quotes, invoices, tickets, systems, owed, stages: PROJECT_STAGES.filter(s => ['On hold', 'Cancelled'].indexOf(s) === -1),
    bank: owed > 0 ? { bank: setting_('bank_name'), name: setting_('bank_account_name'), number: setting_('bank_account_no'), branch: setting_('bank_branch') } : null,
  };
}

/** Public: what a project still needs from the client and what they have sent (names only; Drive stays private). */
function portalFiles_(b) {
  const c = portalClient_(b), p = portalProject_(c, b.projectId), folder = projectFolder_(p), files = [];
  FILE_SUBFOLDERS.forEach(kind => {
    const it = subfolder_(folder, kind).getFiles();
    while (it.hasNext()) { const f = it.next(); if (!f.isTrashed()) { const m = fileMeta_(f.getDescription()); files.push({ name: f.getName(), kind, category: m.category, note: m.note, size: f.getSize(), updated: f.getLastUpdated(), mine: m.by === 'Client' }); } }
  });
  files.sort((a, x) => new Date(x.updated) - new Date(a.updated));
  const have = {}; files.forEach(f => { if (f.category) have[f.category] = (have[f.category] || 0) + 1; });
  return { project: { id: p.ProjectID, name: clean_(p.Name) }, files, categories: FILE_CATEGORIES.filter(x => ['Invoice', 'Quotation'].indexOf(x.k) === -1),
    required: REQUIRED_FILES.map(k => ({ k, n: have[k] || 0 })) };
}

/** Public: the client sends a file for one of their projects. */
function portalUpload_(b) {
  const c = portalClient_(b), p = portalProject_(c, b.projectId);
  const cache = CacheService.getScriptCache(), key = 'portal-up:' + c.ClientID + ':' + Math.floor(Date.now() / 3600000), n = Number(cache.get(key) || 0);
  if (n >= 60) throw userError_('That is a lot of files for one hour. Please send the rest a little later, or WhatsApp us.');
  cache.put(key, String(n + 1), 7200);
  if (cleanCategory_(b.category) === 'Invoice' || cleanCategory_(b.category) === 'Quotation') b.category = 'Other';
  const out = storeUpload_(p, b, 'Client');
  return { file: { name: out.file.name, kind: out.file.kind, category: out.file.category, note: out.file.note, size: out.file.size, updated: out.file.updated, mine: true } };
}

/** Public: the client logs a support request; the team is emailed. */
function portalTicket_(b) {
  const c = portalClient_(b);
  const subject = String(b.subject || '').replace(/[<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 120);
  const detail = String(b.detail || '').replace(/[<>]/g, '').trim().slice(0, 3000);
  if (subject.length < 3) throw userError_('Please give your request a short title.');
  if (detail.length < 5) throw userError_('Please tell us a little more so we can help.');
  let systemId = '';
  if (b.systemId) { const s = findRow_(entity_('systems'), String(b.systemId)); if (s && s.ClientID === c.ClientID) systemId = s.SystemID; }
  const cache = CacheService.getScriptCache(), key = 'portal-tk:' + c.ClientID + ':' + Math.floor(Date.now() / 3600000), n = Number(cache.get(key) || 0);
  if (n >= 10) throw userError_('You have sent several requests this hour. We will get back to you soon, or WhatsApp us if it is urgent.');
  cache.put(key, String(n + 1), 7200);
  const safe = v => v.replace(/^[=+\-@]/, "'$&");
  const id = writeRow_('tickets', { ClientID: c.ClientID, SystemID: systemId, Subject: safe(subject), Detail: safe(detail) + '\n\n(Sent from the client portal)', Priority: b.urgent ? 'High' : 'Normal', Status: 'Open' });
  log_('client', 'ticket_from_portal', id, clean_(c.Name) + ': ' + subject);
  try {
    const to = notifyList_();
    if (to.length) sendMail_(to.join(','), 'Support request ' + id + ' from ' + clean_(c.Name), '<p><b>' + esc_(clean_(c.Name)) + '</b> logged a support request in their portal' + (b.urgent ? ' and marked it <b>urgent</b>' : '') + '.</p><p><b>' + esc_(subject) + '</b><br>' + esc_(detail).replace(/\n/g, '<br>') + '</p><p><a href="' + siteUrl_('/portal/#/tickets/' + id) + '">Open ' + id + ' in the Operations Centre</a></p>');
  } catch (x) { /* the ticket is saved either way */ }
  return { id };
}
