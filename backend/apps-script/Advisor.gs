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
function quoteHtml_(q, client, est, forPdf) {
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
    <p style="margin:18px 0 0">To accept, reply to this email${wa ? ' or WhatsApp us on +' + esc_(wa) : ''} with your quotation number <b>${esc_(q.QuoteID)}</b>. Prices are estimates from our current price list; your final scope and price are confirmed in a written proposal before work starts.</p>
    <p style="margin:14px 0 0;font-size:12px;color:#64748b">${esc_(setting_('document_footer'))} Terms and conditions: ${esc_(setting_('terms_url'))}<br>${contact}</p></div>`;
}

function mailQuote_(q, client, est, to) {
  if (!to) return false;
  const html = quoteHtml_(q, client, est);
  let attachments;
  try { if (typeof BROWSER_DEMO_ === 'undefined' || !BROWSER_DEMO_) attachments = [Utilities.newBlob('<html><body>' + html + '</body></html>', 'text/html', q.QuoteID + '.html').getAs('application/pdf').setName('M-Tech quotation ' + q.QuoteID + '.pdf')]; } catch (e) { attachments = undefined; }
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

function advisorQuote_(b) {
  if (b.website || b.company_site) return { quoteId: 'Q-0000', summary: '' }; // honeypot
  publicRateLimit_();
  const name = safe_(b.name, 80), email = cleanEmail_(b.email);
  if (name.replace(/^'/, '').length < 2) throw userError_('Please enter your name.');
  if (!email) throw userError_('Please enter your email address so we can send your quotation.');
  if (!b.consent) throw userError_('Please agree to the terms and to us contacting you about this quotation.');
  const phone = b.phone ? "'" + String(b.phone).replace(/[^\d+ ()-]/g, '').slice(0, 25) : '';
  const company = safe_(b.company, 120);
  const choice = b.choice === 'subscription' ? 'subscription' : 'onceoff';
  const est = estimateQuote_(b.spec || {});
  const spec = est.spec;
  // client: reuse by email, otherwise a new prospect
  let client = readTable_('Clients').find(c => String(c.Email).toLowerCase() === email);
  const clientId = client ? client.ClientID : writeRow_('clients', { Name: company.replace(/^'/, '') ? company : name, ContactPerson: name, Email: email, Phone: phone, Industry: safe_(spec.industry, 80), Status: 'Prospect', Notes: 'Created by M-Tech Assist on the website.' });
  client = readTable_('Clients').find(c => c.ClientID === clientId);
  const sub = choice === 'subscription';
  const lines = sub ? est.subscription.lines : est.onceOff.lines;
  const leadId = writeRow_('leads', { Name: name, Company: company, Email: email, Phone: phone, Service: NEED_SERVICE[spec.need] || 'Other', Source: 'Website', Stage: 'Proposal sent',
    Value: est.onceOff.total, Message: 'From M-Tech Assist (website).\n' + quoteSummaryText_(est, choice) + '\n\n' + specText_(spec), ClientID: clientId, NextAction: 'Follow up on the assistant quotation', NextDate: ymd_(new Date(Date.now() + 2 * 86400000)) });
  const totals = quoteTotals_(lines);
  const validDays = Number(setting_('quote_valid_days')) || 30;
  const quoteId = writeRow_('quotes', Object.assign({ ClientID: clientId, LeadID: leadId, Title: est.packageName + (sub ? ': monthly subscription (' + est.subscription.plan + ')' : ': once-off'), Lines: JSON.stringify(lines),
    Status: 'Sent', ValidUntil: ymd_(new Date(Date.now() + validDays * 86400000)), CreatedBy: 'M-Tech Assist', Option: sub ? 'Subscription' : 'Once-off', Monthly: sub ? est.subscription.monthly : '',
    Spec: JSON.stringify(spec), Notes: est.needsDiscovery ? 'This is a starting estimate. We will confirm the full scope and price after a short discovery call.' : '' }, totals));
  writeCell_(entity_('leads'), leadId, 'Updated', new Date());
  log_('website', 'assistant_quote', quoteId, name + ': ' + est.packageName + ', ' + (sub ? 'monthly' : 'once-off'));
  const q = view_('quotes', findRow_(entity_('quotes'), quoteId));
  const sent = mailQuote_(q, view_('clients', client), est, email);
  const notify = notifyList_();
  if (notify.length) sendMail_(notify.join(','), 'New assistant quotation ' + quoteId + ': ' + name.replace(/^'/, '') + (company ? ' (' + company.replace(/^'/, '') + ')' : ''),
    `<p><b>${esc_(name)}</b> built a quotation with M-Tech Assist on the website.</p><p>Email: ${esc_(email)}${phone ? '<br>Phone: ' + esc_(phone.replace(/^'/, '')) : ''}</p>` +
    `<p style="white-space:pre-wrap">${esc_(quoteSummaryText_(est, choice))}\n\n${esc_(specText_(spec))}</p>${siteLink_('/portal/#/quotes/' + quoteId, 'Open the quotation')}`, { replyTo: email });
  const wa = waNumber_();
  const waText = 'Hi M-Tech, I built a quotation with M-Tech Assist.\nReference: ' + quoteId + '\nName: ' + name.replace(/^'/, '') + (company ? '\nCompany: ' + company.replace(/^'/, '') : '') + '\n' + quoteSummaryText_(est, choice);
  return { quoteId, leadId, emailed: !!sent, summary: quoteSummaryText_(est, choice), whatsapp: wa ? 'https://wa.me/' + wa + '?text=' + encodeURIComponent(waText) : '', phone: setting_('company_phone') };
}

/* ---------- staff: quote builder ---------- */

function estimateAction_(b) {
  requirePerm_(b.token, 'quotes.view');
  return estimateQuote_(b.spec || {});
}

function quoteFromSpec_(b) {
  const user = requirePerm_(b.token, 'quotes.edit');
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
});
