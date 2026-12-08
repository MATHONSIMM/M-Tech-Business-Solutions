/**
 * M-Tech Assist (website) and the staff quote builder.
 *
 *  advisorParse  (public)  typed description → specification fields. Free keyword reader by default; if the Script
 *                          Property ANTHROPIC_API_KEY is set, Claude reads the text instead (it only fills in fields;
 *                          it never sets prices).
 *  advisorQuote  (public)  specification + contact details → prospect client, lead and quotation (prices from the
 *                          pricing engine in Pricing.gs), the quotation emailed to the client with its reference
 *                          number, and a notification emailed to M-Tech.
 *  estimate      (staff)   specification → both options, for the quote builder screen.
 *  quoteFromSpec (staff)   specification → draft quotation(s) for a client.
 *  sendQuote     (staff)   emails a quotation (with PDF) to the client and marks it sent.
 */

/* ---------- quotation email ---------- */

function R_(n) { return 'R ' + Number(n || 0).toFixed(2).replace(/\.00$/, '').replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }
function waNumber_() { return String(setting_('whatsapp_number') || '').replace(/\D/g, ''); }

/** HTML quotation used for the email body and the PDF. q = quote row (view), client = client row (view), est = engine result or null. */
function quoteHtml_(q, client, est, link) {
  const v = k => esc_(setting_(k));
  const lines = (q.Lines || []).map(l => `<tr><td style="padding:8px 10px;border-bottom:1px solid #e2e8f0">${esc_(l.d)}</td><td style="padding:8px 10px;border-bottom:1px solid #e2e8f0;text-align:right">${esc_(l.q)}</td><td style="padding:8px 10px;border-bottom:1px solid #e2e8f0;text-align:right">${R_(l.p)}</td><td style="padding:8px 10px;border-bottom:1px solid #e2e8f0;text-align:right">${R_(l.q * l.p)}</td></tr>`).join('');
  const sub = String(q.Option) === 'Subscription';
  const vatRow = Number(q.VatRate) ? `<tr><td colspan="3" style="padding:6px 10px;text-align:right">VAT ${q.VatRate}%</td><td style="padding:6px 10px;text-align:right">${R_(q.Vat)}</td></tr>` : '';
  let terms = '';
  if (sub) {
    terms = `<p style="margin:14px 0 0"><b>Monthly subscription:</b> ${R_(q.Monthly)} per month for 24 months after go-live, billed monthly in advance (debit order preferred). The amount above is payable once-off before work starts. When all 24 months are paid, the website deliverables made for you become yours.</p>`;
  } else {
    const t = Number(q.Total) || 0;
    terms = `<p style="margin:14px 0 0"><b>Payment schedule:</b> 50% deposit ${R_(t * .5)} to book and start · 30% ${R_(t * .3)} at the agreed development milestone · 20% ${R_(t * .2)} before final handover.</p>`;
  }
  let alt = '';
  if (est) {
    const o = est.onceOff, s = est.subscription;
    alt = `<div style="margin-top:18px;padding:14px 16px;border-radius:10px;background:#f1f5fb"><b style="display:block;margin-bottom:6px">Your options for ${esc_(est.packageName)}</b>` +
      `Once-off: ${o.from ? 'from ' : ''}<b>${R_(o.total)}</b> excl. VAT, paid 50% / 30% / 20%.${o.care ? ' Optional ' + esc_(o.care.name) + ' ' + (o.care.from ? 'from ' : '') + R_(o.care.monthly) + '/month.' : ''}<br>` +
      `Monthly: ${s.monthlyFrom ? 'from ' : ''}<b>${R_(s.monthly)} per month</b> for 24 months${s.upfront !== null ? ' + ' + R_(s.upfront) + ' once-off onboarding' : ' + onboarding confirmed after a discovery call'} (${esc_(s.plan)}).</div>`;
  }
  const wa = waNumber_();
  const contact = [setting_('company_email') ? v('company_email') : '', setting_('company_phone') ? v('company_phone') : '', wa ? 'WhatsApp +' + esc_(wa) : ''].filter(Boolean).join(' · ');
  return `<div style="font-family:Arial,sans-serif;color:#0f172a;font-size:14px;line-height:1.55;max-width:680px">
    <table style="width:100%;border-collapse:collapse;border-bottom:3px solid #1d4ed8;margin-bottom:16px"><tr>
      <td style="padding-bottom:12px"><b style="font-size:18px">${v('company_name')}</b><br><span style="color:#64748b;font-size:12px">${esc_([setting_('company_reg') ? 'Reg ' + setting_('company_reg') : '', setting_('company_vat_no') ? 'VAT ' + setting_('company_vat_no') : '', setting_('company_address')].filter(Boolean).join(' · '))}</span></td>
      <td style="padding-bottom:12px;text-align:right"><b style="font-size:22px;color:#1d4ed8">Quotation</b><br>No. <b>${esc_(q.QuoteID)}</b><br><span style="font-size:12px">Date ${esc_(ymd_(q.Created) || ymd_(new Date()))} · valid until ${esc_(q.ValidUntil)}</span></td></tr></table>
    <p style="margin:0 0 12px">Prepared for <b>${esc_(client ? client.Name : '')}</b>${client && client.ContactPerson && client.ContactPerson !== client.Name ? ' (' + esc_(client.ContactPerson) + ')' : ''}<br>${esc_(String(q.Title || ''))}</p>
    <table style="width:100%;border-collapse:collapse"><thead><tr style="background:#0f172a;color:#fff"><th style="text-align:left;padding:8px 10px">Description</th><th style="padding:8px 10px;text-align:right">Qty</th><th style="padding:8px 10px;text-align:right">Unit price</th><th style="padding:8px 10px;text-align:right">Amount</th></tr></thead>
      <tbody>${lines}</tbody>
      <tfoot><tr><td colspan="3" style="padding:6px 10px;text-align:right">Subtotal</td><td style="padding:6px 10px;text-align:right">${R_(q.Subtotal)}</td></tr>${vatRow}
      <tr><td colspan="3" style="padding:8px 10px;text-align:right;font-weight:bold;border-top:2px solid #0f172a">${sub ? 'Once-off amount' : 'Total'}${Number(q.VatRate) ? '' : ' (no VAT charged)'}</td><td style="padding:8px 10px;text-align:right;font-weight:bold;border-top:2px solid #0f172a">${R_(q.Total)}</td></tr></tfoot></table>
    ${terms}${alt}
    ${q.Notes ? '<p style="margin:14px 0 0;white-space:pre-wrap">' + esc_(String(q.Notes)) + '</p>' : ''}
    ${link ? `<p style="margin:20px 0 6px"><a href="${esc_(link)}" style="display:inline-block;background:#1d4ed8;color:#ffffff;text-decoration:none;font-weight:bold;padding:12px 22px;border-radius:8px">View and accept this quotation online</a></p><p style="margin:0;font-size:12px;color:#64748b">Or open: ${esc_(link)}</p>` : ''}
    <p style="margin:18px 0 0">${link ? 'You can also accept by replying to this email' : 'To accept, reply to this email'}${wa ? ' or WhatsApp us on +' + esc_(wa) : ''} with your quotation number <b>${esc_(q.QuoteID)}</b>. Prices are estimates from our current price list; your final scope and price are confirmed in a written proposal before work starts.</p>
    <p style="margin:14px 0 0;font-size:12px;color:#64748b">${esc_(setting_('document_footer'))} Terms and conditions: ${esc_(setting_('terms_url'))}<br>${contact}</p></div>`;
}

function mailQuote_(q, client, est, to) {
  if (!to) return false;
  let link = ''; try { link = acceptLink_(q.QuoteID); } catch (e) { link = ''; }
  const html = quoteHtml_(q, client, est, link);
  const pdfHtml = quoteHtml_(q, client, est, '');
  let attachments;
  try { if (typeof BROWSER_DEMO_ === 'undefined' || !BROWSER_DEMO_) attachments = [Utilities.newBlob('<html><body>' + pdfHtml + '</body></html>', 'text/html', q.QuoteID + '.html').getAs('application/pdf').setName('M-Tech quotation ' + q.QuoteID + '.pdf')]; } catch (e) { attachments = undefined; }
  return sendMail_(to, 'Your M-Tech quotation ' + q.QuoteID, `<p>Hello ${esc_(String((client && client.ContactPerson) || (client && client.Name) || '').split(' ')[0])},</p><p>Thank you for your interest in ${esc_(setting_('company_name'))}. Your quotation is below${attachments ? ' and attached as a PDF' : ''}. Your reference number is <b>${esc_(q.QuoteID)}</b>.</p>` + html,
    { attachments, raw: true, replyTo: setting_('company_email') || undefined });
}

/** People who are told about new assistant quotes: the notify_email setting (default: the owner) plus staff who handle leads. */
function notifyList_() {
  const list = String(setting_('notify_email') || prop_('OWNER_EMAIL') || '').split(/[,;\s]+/).map(e => e.trim().toLowerCase()).filter(e => /@/.test(e));
  readTable_('Users').forEach(u => { if (u.Status !== 'disabled' && isStaff_(u) && can_(u, 'leads.view') && !/\.test$/.test(u.Email) && list.indexOf(u.Email) === -1) list.push(u.Email); });
  return list;
}

/* ---------- writing records without a session (website) ---------- */

function writeRow_(entity, data) {
  const e = entity_(entity);
  const now = new Date();
  return withLock_(() => {
    const id = nextId_(e.prefix);
    sheet_(e.tab).appendRow(TABS[e.tab].map(h => (h === e.id ? id : h === 'Created' || h === 'Updated' ? now : data[h] !== undefined ? data[h] : '')));
    return id;
  });
}
function quoteTotals_(lines) {
  const rate = vatRate_(), sub = linesTotal_(lines), vat = Math.round(sub * rate) / 100;
  return { Subtotal: sub, VatRate: rate, Vat: vat, Total: Math.round((sub + vat) * 100) / 100 };
}
const NEED_SERVICE = { new: 'Website Development', redesign: 'Website Development', 'web+system': 'Software & Business Systems', system: 'Software & Business Systems', unsure: 'Other' };

function specText_(s) {
  return ['Need: ' + labelOf_(SPEC_OPTIONS.need, s.need), s.industry ? 'Industry: ' + s.industry : '', 'Pages: ' + pagesLabel_(s.pages), 'Design: ' + labelOf_(SPEC_OPTIONS.design, s.design),
    'Features: ' + (s.features.length ? s.features.map(f => labelOf_(SPEC_OPTIONS.features, f)).join(', ') : 'none extra'), 'Timeline: ' + labelOf_(SPEC_OPTIONS.timeline, s.timeline), s.notes ? 'Notes: ' + s.notes : ''].filter(Boolean).join('\n');
}

/* ---------- public: website assistant ---------- */

function advisorParse_(b) {
  publicRateLimit_();
  const text = String(b.text || '').trim().slice(0, 1200);
  if (!text) return { mode: 'local', spec: {} };
  const key = prop_('ANTHROPIC_API_KEY');
  if (!key || (typeof BROWSER_DEMO_ !== 'undefined' && BROWSER_DEMO_)) return { mode: 'local', spec: parseSpecText_(text) };
  try {
    const system = 'You turn a South African small-business owner\'s description of the website or system they want into JSON. Reply with ONLY a JSON object with these optional keys: ' +
      'need (one of: ' + SPEC_OPTIONS.need.map(x => x[0]).join(', ') + '), industry (short text), pages (number), design (one of: ' + SPEC_OPTIONS.design.map(x => x[0]).join(', ') + '), ' +
      'features (array, from: ' + SPEC_OPTIONS.features.map(x => x[0]).join(', ') + '), timeline (one of: ' + SPEC_OPTIONS.timeline.map(x => x[0]).join(', ') + '), notes (one short sentence of anything else). ' +
      'Only include what the text says or clearly implies. Never include prices.';
    const res = UrlFetchApp.fetch('https://api.anthropic.com/v1/messages', { method: 'post', contentType: 'application/json', muteHttpExceptions: true,
      headers: { 'x-api-key': key, 'anthropic-version': '2023-06-01' },
      payload: JSON.stringify({ model: prop_('ASSISTANT_MODEL') || 'claude-haiku-5-5', max_tokens: 400, temperature: 0, system, messages: [{ role: 'user', content: text }] }) });
    if (res.getResponseCode() !== 200) throw new Error('ai ' + res.getResponseCode());
    const out = JSON.parse(res.getContentText());
    const raw = (out.content || []).filter(c => c.type === 'text').map(c => c.text).join('');
    const json = JSON.parse(raw.slice(raw.indexOf('{'), raw.lastIndexOf('}') + 1));
    const local = parseSpecText_(text);
    const merged = Object.assign({}, local, json, { features: Array.from(new Set([].concat(local.features || [], json.features || []))) });
    return { mode: 'ai', spec: merged };
  } catch (e) {
    console.error('advisorParse AI', e);
    return { mode: 'local', spec: parseSpecText_(text) };
  }
}

/**
 * Every request from the assistant lands in the system first (Requests inbox + lead + quotation), whichever way the
 * client wants it: by email, on WhatsApp, or both. Only then is the email sent / the WhatsApp link handed back.
 */
function advisorQuote_(b) {
  if (b.website || b.company_site) return { quoteId: 'Q-0000', requestId: 'REQ-0000', summary: '' }; // honeypot
  publicRateLimit_();
  const channel = b.channel === 'whatsapp' ? 'WhatsApp' : b.channel === 'both' ? 'Email and WhatsApp' : 'Email';
  const name = safe_(b.name, 80), email = String(b.email || '').trim() ? cleanEmail_(b.email) : '';
  const phoneRaw = String(b.phone || '').replace(/[^\d+ ()-]/g, '').slice(0, 25);
  if (name.replace(/^'/, '').length < 2) throw userError_('Please enter your name.');
  if (channel !== 'WhatsApp' && !email) throw userError_('Please enter your email address so we can send your quotation.');
  if (channel === 'WhatsApp' && phoneRaw.replace(/\D/g, '').length < 9) throw userError_('Please enter your WhatsApp number so we can reply to you.');
  if (!b.consent) throw userError_('Please agree to the terms and to us contacting you about this quotation.');
  const phone = phoneRaw ? "'" + phoneRaw : '';
  const company = safe_(b.company, 120);
  const choice = b.choice === 'subscription' ? 'subscription' : 'onceoff';
  const est = estimateQuote_(b.spec || {});
  const spec = est.spec;
  const sub = choice === 'subscription';
  const plainName = name.replace(/^'/, ''), plainCompany = company.replace(/^'/, '');
  // client: reuse by email (or phone when there is no email), otherwise a new prospect
  const digits = phoneRaw.replace(/\D/g, '').slice(-9);
  let client = readTable_('Clients').find(c => (email && String(c.Email).toLowerCase() === email) || (!email && digits && String(c.Phone).replace(/\D/g, '').slice(-9) === digits));
  const clientId = client ? client.ClientID : writeRow_('clients', { Name: plainCompany ? company : name, ContactPerson: name, Email: email, Phone: phone, Industry: safe_(spec.industry, 80), Status: 'Prospect', Notes: 'Created by M-Tech Assist on the website.' });
  client = readTable_('Clients').find(c => c.ClientID === clientId);
  const lines = sub ? est.subscription.lines : est.onceOff.lines;
  const summary = quoteSummaryText_(est, choice);
  const leadId = writeRow_('leads', { Name: name, Company: company, Email: email, Phone: phone, Service: NEED_SERVICE[spec.need] || 'Other', Source: 'Website', Stage: 'Proposal sent',
    Value: est.onceOff.total, Message: 'From M-Tech Assist (website), wants it by ' + channel + '.\n' + summary + '\n\n' + specText_(spec), ClientID: clientId, NextAction: 'Confirm the assistant quotation with the client', NextDate: ymd_(new Date(Date.now() + 86400000)) });
  const totals = quoteTotals_(lines);
  const validDays = Number(setting_('quote_valid_days')) || 30;
  const quoteId = writeRow_('quotes', Object.assign({ ClientID: clientId, LeadID: leadId, Title: est.packageName + (sub ? ': monthly subscription (' + est.subscription.plan + ')' : ': once-off'), Lines: JSON.stringify(lines),
    Status: email ? 'Sent' : 'Draft', ValidUntil: ymd_(new Date(Date.now() + validDays * 86400000)), CreatedBy: 'M-Tech Assist', Option: sub ? 'Subscription' : 'Once-off', Monthly: sub ? est.subscription.monthly : '',
    Spec: JSON.stringify(spec), Notes: est.needsDiscovery ? 'This is a starting estimate. We will confirm the full scope and price after a short discovery call.' : '' }, totals));
  const requestId = writeRow_('requests', { Channel: channel, Name: name, Company: company, Email: email, Phone: phone, Industry: safe_(spec.industry, 80), Package: est.packageName,
    Option: sub ? 'Subscription' : 'Once-off', OnceOff: est.onceOff.total, Monthly: est.subscription.monthly, Upfront: est.subscription.upfront === null ? '' : est.subscription.upfront,
    Spec: JSON.stringify(spec), Message: spec.notes ? safe_(spec.notes, 1500) : '', QuoteID: quoteId, LeadID: leadId, ClientID: clientId, Status: 'New',
    NextAction: 'Confirm the quotation with the client', NextDate: ymd_(new Date(Date.now() + 86400000)) });
  log_('website', 'request_received', requestId, plainName + ': ' + est.packageName + ', ' + (sub ? 'monthly' : 'once-off') + ', by ' + channel + ' (quote ' + quoteId + ')');
  const q = view_('quotes', findRow_(entity_('quotes'), quoteId));
  const sent = email ? mailQuote_(q, view_('clients', client), est, email) : false;
  if (sent) log_('website', 'quote_emailed', quoteId, 'to ' + email);
  const notify = notifyList_();
  if (notify.length) sendMail_(notify.join(','), 'New website request ' + requestId + ': ' + plainName + (plainCompany ? ' (' + plainCompany + ')' : '') + ' via ' + channel,
    `<p><b>${esc_(name)}</b> built a quotation with M-Tech Assist and wants it by <b>${esc_(channel)}</b>.</p><p>${email ? 'Email: ' + esc_(email) + '<br>' : ''}${phoneRaw ? 'Phone / WhatsApp: ' + esc_(phoneRaw) : ''}</p>` +
    `<p style="white-space:pre-wrap">${esc_(summary)}\n\n${esc_(specText_(spec))}</p>${siteLink_('/portal/#/requests/' + requestId, 'Open the request')}`, email ? { replyTo: email } : {});
  const wa = waNumber_();
  const waText = 'Hi M-Tech, I built a quotation with M-Tech Assist.\nRequest: ' + requestId + ' (quote ' + quoteId + ')\nName: ' + plainName + (plainCompany ? '\nCompany: ' + plainCompany : '') + '\n' + summary;
  return { requestId, quoteId, leadId, emailed: !!sent, channel, summary, whatsapp: wa ? 'https://wa.me/' + wa + '?text=' + encodeURIComponent(waText) : '', phone: setting_('company_phone') };
}

/* ---------- staff: website requests inbox ---------- */

function patchRow_(e, id, data) {
  withLock_(() => {
    const sh = sheet_(e.tab); const rows = sh.getDataRange().getValues();
    const idx = rows.findIndex((r, i) => i > 0 && r[0] === id);
    if (idx < 1) throw userError_('That record no longer exists.', 'notfound');
    const h = TABS[e.tab];
    Object.keys(data).forEach(k => { const c = h.indexOf(k); if (c !== -1) sh.getRange(idx + 1, c + 1).setValue(data[k]); });
    const u = h.indexOf('Updated'); if (u !== -1) sh.getRange(idx + 1, u + 1).setValue(new Date());
  });
}

/** A note on the request's timeline (a call with the client, what was agreed, ...). */
function requestNote_(b) {
  const user = requirePerm_(b.token, 'leads.edit');
  const e = entity_('requests'), r = mustFind_(e, b.id);
  const note = String(b.note || '').trim().slice(0, 2000);
  if (note.length < 2) throw userError_('Type a note first.');
  const patch = {};
  if (b.status && REQ_STATUSES.indexOf(b.status) !== -1 && b.status !== r.Status) patch.Status = b.status;
  if (r.Status === 'New' && !patch.Status) patch.Status = 'In discussion';
  if (!r.Owner) patch.Owner = user.Email;
  patchRow_(e, r.RequestID, patch);
  log_(user.Email, 'note', r.RequestID, note.replace(/^[=+\-@]/, "'$&"));
  if (patch.Status) log_(user.Email, 'request_status', r.RequestID, r.Status + ' → ' + patch.Status);
  return { ok: true, status: patch.Status || r.Status };
}

/** Staff checked the request: mark it confirmed, take ownership, optionally email the client the (latest) quotation. */
function requestConfirm_(b) {
  const user = requirePerm_(b.token, 'leads.edit');
  const e = entity_('requests'), r = mustFind_(e, b.id);
  patchRow_(e, r.RequestID, { Status: 'Confirmed', Owner: r.Owner || user.Email, NextAction: 'Agree the scope and send the agreement', NextDate: ymd_(new Date(Date.now() + 2 * 86400000)) });
  log_(user.Email, 'request_confirmed', r.RequestID, b.note ? String(b.note).slice(0, 500) : 'Quotation checked and confirmed');
  let emailed = '';
  if (b.email) {
    if (!can_(user, 'quotes.approve')) throw userError_('Confirmed. You need approval rights to email the quotation.');
    if (!r.QuoteID) throw userError_('Confirmed, but there is no quotation linked to email.');
    emailed = sendQuote_({ token: b.token, id: r.QuoteID, to: r.Email || undefined }).to;
  }
  if (r.LeadID) { try { const l = findRow_(entity_('leads'), r.LeadID); if (l && ['New', 'Contacted', 'Discovery call'].indexOf(l.Stage) !== -1) writeCell_(entity_('leads'), r.LeadID, 'Stage', 'Proposal sent'); } catch (x) { /* lead removed */ } }
  return { ok: true, emailed };
}

/** Request outcome: accepted (lead won) or declined (lead lost). */
function requestClose_(b) {
  const user = requirePerm_(b.token, 'leads.edit');
  const e = entity_('requests'), r = mustFind_(e, b.id);
  const won = b.outcome === 'accepted';
  patchRow_(e, r.RequestID, { Status: won ? 'Accepted' : 'Declined', NextAction: '', NextDate: '' });
  log_(user.Email, won ? 'request_accepted' : 'request_declined', r.RequestID, String(b.note || '').slice(0, 500));
  if (r.QuoteID) { try { const q = findRow_(entity_('quotes'), r.QuoteID); if (q && q.Status !== (won ? 'Accepted' : 'Declined')) setQuoteStatus_({ token: b.token, id: r.QuoteID, status: won ? 'Accepted' : 'Declined' }); } catch (x) { /* no permission or quote gone: request still closed */ } }
  if (r.LeadID && !won) { try { writeCell_(entity_('leads'), r.LeadID, 'Stage', 'Lost'); } catch (x) { /* lead removed */ } }
  return { ok: true };
}

/* ---------- staff: quote builder ---------- */

function estimateAction_(b) {
  requirePerm_(b.token, 'quotes.view');
  return estimateQuote_(b.spec || {});
}

function quoteFromSpec_(b) {
  const user = requirePerm_(b.token, 'quotes.edit');
  if (b.requestId) { const rq = mustFind_(entity_('requests'), b.requestId); b.clientId = b.clientId || rq.ClientID; b.leadId = b.leadId || rq.LeadID; }
  const est = estimateQuote_(b.spec || {});
  const opts = b.option === 'both' ? ['onceoff', 'subscription'] : [b.option === 'subscription' ? 'subscription' : 'onceoff'];
  const ids = opts.map(o => {
    const sub = o === 'subscription';
    const r = saveRecord_({ token: b.token, entity: 'quotes', data: { ClientID: b.clientId, LeadID: b.leadId || '', ProjectID: b.projectId || '',
      Title: safe_(b.title || '', 120).replace(/^'/, '') || (est.packageName + (sub ? ': monthly subscription (' + est.subscription.plan + ')' : ': once-off')),
      Lines: sub ? est.subscription.lines : est.onceOff.lines, Option: sub ? 'Subscription' : 'Once-off', Monthly: sub ? est.subscription.monthly : '', Spec: JSON.stringify(est.spec),
      Notes: est.needsDiscovery ? 'This is a starting estimate. We will confirm the full scope and price after a short discovery call.' : '' } });
    return r.id;
  });
  log_(user.Email, 'quote_builder', ids.join(', '), est.packageName);
  if (b.requestId) {
    const re = entity_('requests'), rq = mustFind_(re, b.requestId);
    const subFirst = opts[0] === 'subscription';
    patchRow_(re, rq.RequestID, { QuoteID: ids[0], Package: est.packageName, Option: subFirst ? 'Subscription' : 'Once-off', OnceOff: est.onceOff.total, Monthly: est.subscription.monthly,
      Upfront: est.subscription.upfront === null ? '' : est.subscription.upfront, Spec: JSON.stringify(est.spec), Status: ['Accepted', 'Declined'].indexOf(rq.Status) === -1 ? 'Revised' : rq.Status, Owner: rq.Owner || user.Email });
    log_(user.Email, 'request_revised', rq.RequestID, 'New quotation ' + ids.join(' and ') + ': ' + est.packageName + ', once-off ' + est.onceOff.total + ', monthly ' + est.subscription.monthly);
  }
  return { ids, estimate: est };
}

function sendQuote_(b) {
  const user = requirePerm_(b.token, 'quotes.approve');
  const e = entity_('quotes');
  const row = mustFind_(e, b.id);
  if (!parseLines_(row.Lines).length) throw userError_('Add at least one line before sending.');
  const client = findRow_(entity_('clients'), row.ClientID);
  const to = b.to ? cleanEmail_(b.to) : String(client && client.Email || '');
  if (!to) throw userError_('This client has no email address. Add one to the client, or type an address.');
  let est = null;
  try { if (row.Spec) est = estimateQuote_(JSON.parse(row.Spec)); } catch (x) { est = null; }
  const ok = mailQuote_(view_('quotes', row), client ? view_('clients', client) : null, est, to);
  if (!ok) throw userError_('The email could not be sent. Please try again.');
  if (row.Status === 'Draft') setQuoteStatus_({ token: b.token, id: row.QuoteID, status: 'Sent' });
  log_(user.Email, 'quote_emailed', row.QuoteID, 'to ' + to);
  return { sent: true, to };
}

Object.assign(ACTIONS, {
  advisorParse: advisorParse_,
  advisorQuote: advisorQuote_,
  estimate: estimateAction_,
  quoteFromSpec: quoteFromSpec_,
  sendQuote: sendQuote_,
  requestNote: requestNote_,
  requestConfirm: requestConfirm_,
  requestClose: requestClose_,
});
