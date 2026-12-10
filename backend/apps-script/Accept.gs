/**
 * Online quotation acceptance.
 *
 * Every emailed quotation carries a private link (/accept/?q=Q-1001&t=<token>). The client opens it, reads the quotation
 * and either accepts it (typing their name and agreeing to the terms) or asks for changes. Accepting, with nobody at M-Tech
 * needing to do anything:
 *   quotation → Accepted · website request → Accepted · lead → Won · client → Active
 *   project created (package, value, due date) with the package's standard task list
 *   once-off: 50% deposit invoice  ·  monthly: pending 24-month subscription + once-off onboarding invoice
 *   client emailed the invoice with banking details · M-Tech notified
 */

/** Standard task list per package: [task, days after acceptance]. Edit freely. */
const PROJECT_TEMPLATES = {
  starter: [['Discovery call and content checklist', 1], ['Collect logo, photos and page wording', 4], ['Sitemap and homepage design', 7], ['Build the pages', 12],
    ['Contact form, WhatsApp button and Google Maps', 13], ['Basic SEO, speed and mobile checks', 15], ['Client review and changes', 18], ['Go live, handover and training', 21]],
  professional: [['Discovery call and content checklist', 1], ['Collect logo, photos and page wording', 5], ['Sitemap and wireframes', 8], ['Custom design: homepage and key pages', 12],
    ['Build the pages', 20], ['Quote and enquiry forms, portfolio, analytics', 22], ['SEO set-up and Google Business Profile', 24], ['Testing on phones and browsers', 26],
    ['Client review and changes', 28], ['Go live, handover and training', 30]],
  premium: [['Discovery workshop', 2], ['Content plan and collect material', 6], ['Sitemap, wireframes and user journeys', 10], ['Premium design: all key pages', 16],
    ['Build the pages and interactive sections', 26], ['Booking or quotation interface', 30], ['Integrations (payments, email, analytics)', 33], ['SEO, speed and accessibility checks', 36],
    ['Testing on phones and browsers', 39], ['Client review and changes', 42], ['Go live, handover and training', 45]],
  custom: [['Discovery workshop and requirements', 3], ['Written scope and final proposal', 7], ['Data model and system design', 12], ['Designs for the main screens', 18],
    ['Build phase 1', 32], ['Build phase 2', 44], ['Integrations', 50], ['Testing and fixes', 55], ['Client acceptance testing', 58], ['Go live, training and handover', 60]],
};

function tierOfQuote_(q) {
  try { if (q.Spec) return estimateQuote_(JSON.parse(String(q.Spec).replace(/^'/, ''))).tier; } catch (e) { /* fall through */ }
  const t = String(q.Title || '').toLowerCase();
  return /custom|enterprise/.test(t) ? 'custom' : /premium|growth/.test(t) ? 'premium' : /professional|business/.test(t) ? 'professional' : 'starter';
}

/** The private acceptance link for a quotation (creates its token the first time). */
function acceptLink_(quoteId) {
  const e = entity_('quotes'), r = mustFind_(e, quoteId);
  let t = String(r.AcceptToken || '');
  if (!/^[a-f0-9]{40,}$/.test(t)) { t = randomToken_(); writeCell_(e, quoteId, 'AcceptToken', t); }
  return siteUrl_('/accept/?q=' + encodeURIComponent(quoteId) + '&t=' + t);
}

function sameToken_(a, b) {
  a = String(a || ''); b = String(b || '');
  if (!a || a.length !== b.length) return false;
  let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}
function quoteByLink_(b) {
  const id = String(b.q || '').trim().toUpperCase().slice(0, 20);
  const r = /^Q-\d+$/.test(id) ? findRow_(entity_('quotes'), id) : null;
  if (!r || !sameToken_(b.t, r.AcceptToken)) throw userError_('This link is not valid any more. Please contact us for a new quotation.', 'notfound');
  return r;
}
function isExpired_(r) { return r.ValidUntil && day_(r.ValidUntil) < startOfToday_(); }

/** Public: what the acceptance page shows. */
function quotePublic_(b) {
  publicRateLimit_();
  const r = quoteByLink_(b), q = view_('quotes', r);
  const client = q.ClientID ? findRow_(entity_('clients'), q.ClientID) : null;
  let est = null; try { if (q.Spec) est = estimateQuote_(JSON.parse(q.Spec)); } catch (e) { est = null; }
  const status = q.Status === 'Sent' && isExpired_(r) ? 'Expired' : q.Status;
  return { id: q.QuoteID, title: q.Title, client: client ? String(client.Name).replace(/^'/, '') : '', created: ymd_(r.Created), validUntil: q.ValidUntil, status,
    lines: q.Lines, subtotal: num_(q.Subtotal), vatRate: num_(q.VatRate), vat: num_(q.Vat), total: num_(q.Total), option: q.Option || 'Once-off', monthly: num_(q.Monthly),
    plan: est ? est.subscription.plan : '', care: est ? est.onceOff.care : null, notes: q.Notes || '', acceptedBy: q.AcceptedBy || '', acceptedAt: q.AcceptedAt ? ymd_(r.AcceptedAt) : '',
    company: setting_('company_name'), termsUrl: setting_('terms_url'), whatsapp: waNumber_(), phone: setting_('company_phone') };
}

/** Public: the client asks for changes instead of accepting. */
function quoteChanges_(b) {
  publicRateLimit_();
  const r = quoteByLink_(b);
  const msg = String(b.message || '').replace(/[<>]/g, '').trim().slice(0, 1500);
  if (msg.length < 3) throw userError_('Please tell us what you would like to change.');
  log_('client', 'quote_change_request', r.QuoteID, msg.replace(/^[=+\-@]/, "'$&"));
  const rq = requestForQuote_(r);
  if (rq) { patchRow_(entity_('requests'), rq.RequestID, { Status: 'In discussion', NextAction: 'Client asked for changes', NextDate: ymd_(new Date()) }); log_('client', 'note', rq.RequestID, 'Asked for changes to ' + r.QuoteID + ': ' + msg); }
  const notify = notifyList_();
  if (notify.length) sendMail_(notify.join(','), 'Changes requested on ' + r.QuoteID, `<p>The client asked for changes to quotation <b>${esc_(r.QuoteID)}</b> (${esc_(String(r.Title).replace(/^'/, ''))}):</p><p style="white-space:pre-wrap">${esc_(msg)}</p>` +
    siteLink_(rq ? '/portal/#/requests/' + rq.RequestID : '/portal/#/quotes/' + r.QuoteID, 'Open it'));
  return { ok: true };
}

function requestForQuote_(r) {
  const reqs = readTable_('Requests');
  return reqs.find(x => x.QuoteID === r.QuoteID) || (r.LeadID ? reqs.slice().reverse().find(x => x.LeadID === r.LeadID) : null) || null;
}

/** Public: the client accepts. Everything that follows happens automatically. */
function quoteAccept_(b) {
  publicRateLimit_();
  const r = quoteByLink_(b);
  const name = String(b.name || '').replace(/[<>=+@]/g, '').trim().slice(0, 80);
  if (r.Status === 'Accepted') return { already: true, quoteId: r.QuoteID };
  if (r.Status !== 'Sent') throw userError_(r.Status === 'Declined' ? 'This quotation was declined. Please contact us for a new one.' : 'This quotation is not open for acceptance yet. Please contact us.');
  if (isExpired_(r)) throw userError_('This quotation has expired. Please contact us and we will send you an updated one.');
  if (name.length < 2) throw userError_('Please type your full name to accept.');
  if (!b.agree) throw userError_('Please tick the box to agree to the terms and conditions.');
  const Q = entity_('quotes'), now = new Date();
  patchRow_(Q, r.QuoteID, { Status: 'Accepted', AcceptedBy: name, AcceptedAt: now });
  log_('client', 'quote_accepted_online', r.QuoteID, 'Accepted online by ' + name);
  const q = view_('quotes', findRow_(Q, r.QuoteID));
  const sub = q.Option === 'Subscription';
  const tier = tierOfQuote_(r);
  let est = null; try { if (q.Spec) est = estimateQuote_(JSON.parse(q.Spec)); } catch (e) { est = null; }
  const T = PRICE_BOOK.tiers[tier];
  const lead = q.LeadID ? findRow_(entity_('leads'), q.LeadID) : null;
  const client = findRow_(entity_('clients'), q.ClientID);
  if (client && client.Status === 'Prospect') patchRow_(entity_('clients'), client.ClientID, { Status: 'Active' });
  const clientName = client ? String(client.Name).replace(/^'/, '') : name;

  // project with the package's task list (reuse one the lead already has)
  let projectId = q.ProjectID || (lead && lead.ProjectID) || '';
  const tpl = PROJECT_TEMPLATES[tier] || PROJECT_TEMPLATES.starter;
  const day = n => ymd_(new Date(startOfToday_() + n * 86400000));
  if (!projectId) {
    projectId = writeRow_('projects', { Name: T.name.replace('M-Tech ', '') + ' ' + (sub ? 'subscription' : 'website') + ' for ' + clientName, ClientID: q.ClientID,
      Service: lead && lead.Service ? lead.Service : (tier === 'custom' ? 'Software & Business Systems' : 'Website Development'), Model: sub ? '24-month subscription' : 'Once-off',
      Package: sub && est ? est.subscription.plan : T.name, Stage: 'Discovery', Health: 'On track', Progress: 0, Owner: (lead && lead.Owner) || '', Start: day(0), Due: day(tpl[tpl.length - 1][1]),
      Value: sub && est ? num_(q.Total) + est.subscription.monthly * PRICE_BOOK.termMonths : num_(q.Total), Summary: 'Accepted online from quotation ' + q.QuoteID + ' by ' + name + '.' + (est ? '\n' + specText_(est.spec) : '') });
    ensureProjectFolder_(projectId);
    tpl.forEach(t => writeRow_('tasks', { ProjectID: projectId, Title: t[0], Due: day(t[1]), Priority: 'Normal', Status: 'To do', CreatedBy: 'Online acceptance' }));
    patchRow_(Q, q.QuoteID, { ProjectID: projectId });
  }
  if (lead) patchRow_(entity_('leads'), lead.LeadID, { Stage: 'Won', ProjectID: lead.ProjectID || projectId, ClientID: lead.ClientID || q.ClientID, NextAction: 'Kick-off call', NextDate: day(1) });

  // money: deposit invoice (once-off) or subscription + onboarding invoice (monthly)
  const terms = Number(setting_('invoice_terms_days')) || 7;
  let invoiceId = '', invoiceTotal = 0, subId = '';
  if (sub) {
    const start = new Date(new Date().getFullYear(), new Date().getMonth() + 1, 1);
    subId = writeRow_('subscriptions', { ClientID: q.ClientID, ProjectID: projectId, Plan: est ? est.subscription.plan : (SUB_PLANS[T.plan] ? T.plan : 'M-Tech Launch'), Kind: 'Lease-to-own (24 months)',
      Monthly: num_(q.Monthly) || (est ? est.subscription.monthly : T.monthly), Onboarding: num_(q.Total), Start: ymd_(start), TermMonths: PRICE_BOOK.termMonths, BillingDay: 1, Status: 'Pending',
      Notes: 'From quotation ' + q.QuoteID + ', accepted online by ' + name + '. Starts billing after go-live.' });
    if (num_(q.Total) > 0) {
      const lines = parseLines_(r.Lines);
      invoiceId = writeRow_('invoices', Object.assign({ ClientID: q.ClientID, ProjectID: projectId, QuoteID: q.QuoteID, SubscriptionID: subId, Kind: 'Onboarding', Lines: JSON.stringify(lines),
        Status: 'Sent', Issued: day(0), Due: day(terms), CreatedBy: 'Online acceptance' }, quoteTotals_(lines)));
    }
  } else {
    const lines = [{ d: 'Deposit (50%) for ' + q.QuoteID + ': ' + q.Title, q: 1, p: Math.round(num_(q.Subtotal) * 50) / 100 }];
    invoiceId = writeRow_('invoices', Object.assign({ ClientID: q.ClientID, ProjectID: projectId, QuoteID: q.QuoteID, Kind: 'Deposit', Lines: JSON.stringify(lines),
      Status: 'Sent', Issued: day(0), Due: day(terms), CreatedBy: 'Online acceptance' }, quoteTotals_(lines)));
  }
  if (invoiceId) invoiceTotal = num_(findRow_(entity_('invoices'), invoiceId).Total);

  const rq = requestForQuote_(r);
  if (rq) { patchRow_(entity_('requests'), rq.RequestID, { Status: 'Accepted', NextAction: 'Kick-off call', NextDate: day(1) }); log_('client', 'request_accepted', rq.RequestID, 'Quotation ' + q.QuoteID + ' accepted online by ' + name); }
  log_('client', 'auto_setup', q.QuoteID, ['project ' + projectId, subId ? 'subscription ' + subId : '', invoiceId ? 'invoice ' + invoiceId : ''].filter(Boolean).join(', '));

  // emails
  const to = client && client.Email ? String(client.Email) : (lead && lead.Email ? String(lead.Email) : '');
  const bank = setting_('bank_account_no') ? `<table style="border-collapse:collapse;margin:8px 0">${[['Bank', setting_('bank_name')], ['Account name', setting_('bank_account_name')], ['Account number', setting_('bank_account_no')], ['Branch code', setting_('bank_branch')], ['Reference', invoiceId]].map(x => `<tr><td style="padding:3px 14px 3px 0;color:#64748b">${x[0]}</td><td style="padding:3px 0"><b>${esc_(x[1])}</b></td></tr>`).join('')}</table>` : '<p>We will send you our banking details separately.</p>';
  if (to) sendMail_(to, 'Welcome to M-Tech: quotation ' + q.QuoteID + ' accepted', `<div style="font-family:Arial,sans-serif;font-size:14px;line-height:1.55;color:#0f172a;max-width:640px">
    <p>Hello ${esc_(name.split(' ')[0])},</p><p>Thank you for accepting quotation <b>${esc_(q.QuoteID)}</b>. Your project is set up and our team will contact you within one working day for the kick-off call.</p>` +
    (invoiceId ? `<p><b>Next step:</b> ${sub ? 'the once-off onboarding amount' : 'the 50% deposit'} of <b>${R_(invoiceTotal)}</b> (invoice ${esc_(invoiceId)}), due by ${esc_(day(terms))}. Work starts once it is received.</p>${bank}` : '') +
    (sub ? `<p>Your monthly subscription of <b>${R_(num_(q.Monthly))}</b> per month starts after your website goes live.</p>` : `<p>The remaining 30% is due at the agreed development milestone and 20% before handover.</p>`) +
    `<p>Terms and conditions: ${esc_(setting_('terms_url'))}</p><p>Kind regards,<br>${esc_(setting_('company_name'))}${waNumber_() ? '<br>WhatsApp +' + esc_(waNumber_()) : ''}</p></div>`, { replyTo: setting_('company_email') || undefined });
  const notify = notifyList_();
  if (notify.length) sendMail_(notify.join(','), 'Accepted online: ' + q.QuoteID + ' by ' + name + ' (' + clientName + ')',
    `<p><b>${esc_(name)}</b> accepted quotation <b>${esc_(q.QuoteID)}</b> online (${esc_(q.Title)}).</p><p>Set up automatically: project ${esc_(projectId)} with ${tpl.length} tasks${subId ? ', subscription ' + esc_(subId) + ' (pending)' : ''}${invoiceId ? ', invoice ' + esc_(invoiceId) + ' for ' + R_(invoiceTotal) + ' sent to the client' : ''}.</p>` +
    siteLink_('/portal/#/projects/' + projectId, 'Open the project'));
  return { accepted: true, quoteId: q.QuoteID, projectId, invoiceId, invoiceTotal, subscriptionId: subId, emailed: !!to };
}

/** Staff: the client's acceptance link, to share on WhatsApp. */
function acceptLinkAction_(b) {
  requirePerm_(b.token, 'quotes.view');
  const r = mustFind_(entity_('quotes'), b.id);
  if (['Draft', 'Sent'].indexOf(r.Status) === -1) throw userError_('Only open quotations can be accepted online.');
  return { link: acceptLink_(r.QuoteID) };
}

Object.assign(ACTIONS, { quotePublic: quotePublic_, quoteAccept: quoteAccept_, quoteChanges: quoteChanges_, acceptLink: acceptLinkAction_ });
