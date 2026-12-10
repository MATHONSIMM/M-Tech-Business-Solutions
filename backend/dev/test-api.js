#!/usr/bin/env node
/**
 * End-to-end API tests against the local mock server (node backend/dev/mock-server.js).
 *   node backend/dev/test-api.js [http://127.0.0.1:8787]
 * Covers sign-in (code + password + authenticator), staff accounts, permissions, every module and workflow.
 */
const BASE = process.argv[2] || 'http://127.0.0.1:8787';
let pass = 0, fail = 0;
const ok = (cond, msg) => { if (cond) { pass++; console.log('  ok  ' + msg); } else { fail++; console.log('  FAIL ' + msg); } };
async function call(action, body) { const r = await fetch(BASE, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(Object.assign({ action }, body || {})) }); return r.json(); }
async function get(p) { return (await fetch(BASE + p)).json(); }
async function must(action, body) { const r = await call(action, body); if (!r.ok) throw new Error(action + ': ' + r.error); return r.data; }
const OWNER = 'owner@example.com';

(async () => {
  console.log('Sign-in');
  ok((await call('ping')).ok, 'ping');
  ok(!(await call('dashboard', { token: 'nope' })).ok, 'protected action needs a session');
  ok(!(await call('signIn', { email: OWNER, password: 'x' })).ok, 'wrong password refused');
  await must('requestCode', { email: OWNER });
  const mail = await get('/__mail');
  const code = /letter-spacing:4px">(\d{6})</.exec(mail[mail.length - 1].htmlBody)[1];
  const r1 = await must('resetPassword', { email: OWNER, code, password: 'Owner-pass-2026' });
  ok(r1.mfa === 'setup' && r1.secret, 'super admin must set up an authenticator');
  const totp1 = (await get('/__totp?secret=' + r1.secret)).code;
  const s1 = await must('mfaSetupConfirm', { challenge: r1.challenge, code: totp1 });
  ok(s1.token && s1.recoveryCodes.length === 8, 'authenticator confirmed, 8 recovery codes');
  const T = s1.token;
  const me = await must('me', { token: T });
  ok(me.role === 'SUPER_ADMIN' && me.permissions.indexOf('data.erase') !== -1, 'owner is super admin with every permission');

  console.log('Staff accounts and permissions');
  ok(!(await call('saveUser', { token: T, email: 'dev@example.com', name: 'Dev', profiles: ['developer'], tempPassword: 'Temp-pass-123' })).ok, 'needs name and surname');
  await must('saveUser', { token: T, email: 'dev@example.com', name: 'Dev Eloper', username: 'dev', profiles: ['developer'], tempPassword: 'Temp-pass-123' });
  const f1 = await must('signIn', { email: 'dev', password: 'Temp-pass-123' });
  ok(f1.mustChangePassword && f1.challenge, 'temporary password asks for a new one');
  const d1 = await must('setFirstPassword', { challenge: f1.challenge, password: 'Dev-own-pass-77' });
  ok(d1.token && !d1.mfa, 'developer signed in (no authenticator needed)');
  const DT = d1.token;
  ok(!(await call('list', { token: DT, entity: 'invoices' })).ok, 'developer cannot see invoices');
  ok(!(await call('saveUser', { token: DT, email: 'x@example.com', name: 'X Y', profiles: ['administrator'], tempPassword: 'Temp-pass-123' })).ok, 'developer cannot create accounts');
  await must('saveUser', { token: T, email: 'fin@example.com', name: 'Fina Nce', profiles: ['finance'], tempPassword: 'Temp-pass-456' });
  const fu = await must('listUsers', { token: T });
  ok(fu.length === 3, 'three accounts listed');

  console.log('Current work (real records)');
  await get('/__seed?what=current');
  const sys = await must('list', { token: T, entity: 'systems' });
  ok(sys.rows.length === 4 && sys.rows.some(s => s.Name === 'KCM Travel & Tours' && s.Version === '1.7.0'), 'four systems incl. KCM 1.7.0');
  await get('/__seed?what=current');
  ok((await must('list', { token: T, entity: 'systems' })).rows.length === 4, 'loading current work twice does not duplicate');
  const projects = (await must('list', { token: T, entity: 'projects' })).rows;
  ok(projects.length === 4, 'four projects');
  const tasks = (await must('list', { token: T, entity: 'tasks' })).rows;
  ok(tasks.length >= 15 && tasks.every(t => t.Owner === OWNER), 'open tasks loaded and owned by the owner');

  console.log('Leads');
  const pub = await must('submitEnquiry', { name: 'Nomsa Dlamini', email: 'nomsa@example.com', company: 'Dlamini Catering', service: 'Website Development', message: 'We need a website with a menu and bookings.', phone: '082 000 0000' });
  ok(pub.id && pub.id.startsWith('L-'), 'website enquiry becomes a lead ' + pub.id);
  ok((await call('submitEnquiry', { name: 'Bot', email: 'b@example.com', message: 'spam spam', website: 'http://spam' })).data.received, 'honeypot quietly accepted');
  const mails = await get('/__mail');
  ok(mails.some(m => /New enquiry: Nomsa/.test(m.subject)), 'team emailed about the enquiry');
  const lead = await must('save', { token: T, entity: 'leads', data: { Name: '=HYPERLINK("x")', Company: 'Acme', Source: 'Referral', Value: '15 000' } });
  ok(lead.record.Name === '=HYPERLINK("x")' && lead.record.Value === 15000, 'formula text kept as plain text (stored with a text marker), money parsed');
  ok(!(await call('save', { token: T, entity: 'leads', data: { id: lead.id, Stage: 'Lost' } })).ok, 'lost needs a reason');
  await must('save', { token: T, entity: 'leads', data: { id: pub.id, Owner: OWNER, Stage: 'Discovery call', Value: 11500 } });
  const conv = await must('convertLead', { token: T, id: pub.id });
  ok(conv.clientId && conv.projectId, 'won lead converted to client ' + conv.clientId + ' and project ' + conv.projectId);
  const lg = await must('get', { token: T, entity: 'leads', id: pub.id });
  ok(lg.record.Stage === 'Won' && lg.record.ProjectID === conv.projectId, 'lead marked won and linked');

  console.log('Quotations and invoices');
  const q = await must('save', { token: T, entity: 'quotes', data: { ClientID: conv.clientId, ProjectID: conv.projectId, LeadID: pub.id, Title: 'Catering website', Lines: [{ d: 'M-Tech Professional', q: 1, p: 11500 }, { d: 'Extra page', q: 2, p: 600 }] } });
  ok(q.record.Total === 12700 && q.record.Status === 'Draft' && q.record.VatRate === 0, 'quote totals 12 700, no VAT while not registered');
  ok(!(await call('quoteToInvoice', { token: T, id: q.id, kind: 'Deposit' })).ok, 'cannot invoice before accepted');
  await must('quoteStatus', { token: T, id: q.id, status: 'Sent' });
  ok(!(await call('save', { token: T, entity: 'quotes', data: { id: q.id, Lines: [{ d: 'Changed', q: 1, p: 1 }] } })).ok, 'sent quote lines locked');
  await must('quoteStatus', { token: T, id: q.id, status: 'Accepted' });
  const inv = await must('quoteToInvoice', { token: T, id: q.id, kind: 'Deposit' });
  ok(inv.record.Total === 6350 && inv.record.Kind === 'Deposit', 'deposit invoice is 50% (6 350)');
  ok(inv.record.Due > inv.record.Issued, 'due date set from payment terms');
  await must('save', { token: T, entity: 'invoices', data: { id: inv.id, Status: 'Sent' } });
  const pay = await must('save', { token: T, entity: 'payments', data: { InvoiceID: inv.id, Amount: 3000, Date: new Date().toISOString().slice(0, 10), Reference: 'DLAMINI' } });
  let ig = await must('get', { token: T, entity: 'invoices', id: inv.id });
  ok(ig.record.Shown === 'Part paid' && ig.record.Balance === 3350 && ig.record.Unverified === 3000, 'part paid, balance 3 350, unverified 3 000');
  // finance user verifies
  const ff = await must('signIn', { email: 'fin@example.com', password: 'Temp-pass-456' });
  const fr = await must('setFirstPassword', { challenge: ff.challenge, password: 'Fin-own-pass-88' });
  ok(fr.mfa === 'setup', 'finance (verifies payments) must set up an authenticator');
  const fs1 = await must('mfaSetupConfirm', { challenge: fr.challenge, code: (await get('/__totp?secret=' + fr.secret)).code });
  const FT = fs1.token;
  await must('verifyPayment', { token: FT, id: pay.id });
  ig = await must('get', { token: T, entity: 'invoices', id: inv.id });
  ok(ig.record.Verified === 3000 && ig.related.payments.length === 1, 'payment verified by finance');
  ok(!(await call('save', { token: T, entity: 'payments', data: { id: pay.id, Amount: 1 } })).ok, 'verified payment locked');
  ok(!(await call('remove', { token: T, entity: 'invoices', id: inv.id })).ok, 'invoice with payments cannot be deleted');

  console.log('VAT setting');
  await must('saveSettings', { token: T, values: { vat_registered: 'yes', vat_rate: '15', bank_name: 'Test Bank' } });
  const q2 = await must('save', { token: T, entity: 'quotes', data: { ClientID: conv.clientId, Title: 'Add-on', Lines: [{ d: 'Booking integration', q: 1, p: 1000 }] } });
  ok(q2.record.Vat === 150 && q2.record.Total === 1150, 'VAT 15% applied when registered');
  const st = await must('settings', { token: DT });
  ok(!st.values.bank_name, 'developer does not see bank details');
  await must('saveSettings', { token: T, values: { vat_registered: 'no' } });

  console.log('Subscriptions and billing');
  const start = new Date(); start.setDate(1); start.setMonth(start.getMonth() - 1);
  const sub = await must('save', { token: T, entity: 'subscriptions', data: { ClientID: conv.clientId, ProjectID: conv.projectId, Plan: 'M-Tech Business', Kind: 'Lease-to-own (24 months)', Monthly: 1299, Onboarding: 2500, Start: start.toISOString().slice(0, 10), Status: 'Active' } });
  ok(sub.record.TermMonths === 24 && sub.record.BillingDay === 1, 'lease-to-own gets a 24-month term');
  const ob = await must('onboardingInvoice', { token: T, id: sub.id });
  ok(ob.record.Total === 2500 && ob.record.Kind === 'Onboarding', 'onboarding invoice 2 500');
  ok(!(await call('onboardingInvoice', { token: T, id: sub.id })).ok, 'onboarding invoice only once');
  const prev = start.toISOString().slice(0, 7);
  const b1 = await must('billSubscriptions', { token: T, period: prev });
  ok(b1.created.length === 1, 'billed last month: 1 invoice');
  const b2 = await must('billSubscriptions', { token: T, period: prev });
  ok(b2.created.length === 0 && b2.skipped.some(s => /already billed/.test(s)), 'billing the same month again creates nothing');
  const sg = await must('get', { token: T, entity: 'subscriptions', id: sub.id });
  ok(sg.record.MonthsBilled === 1 && sg.record.MonthsLeft === 24 && sg.record.NextBilling, 'term progress: 1 billed, 24 left to pay, next billing date');

  console.log('Projects, tasks and permissions');
  const t1 = await must('save', { token: DT, entity: 'tasks', data: { ProjectID: conv.projectId, Title: 'Build menu page', Due: '2026-12-20' } });
  ok(t1.record.Owner === 'dev@example.com', 'developer adds a task, owned by themselves');
  await must('save', { token: DT, entity: 'tasks', data: { id: t1.id, Status: 'Done' } });
  ok(!!(await must('get', { token: T, entity: 'tasks', id: t1.id })).record.Completed, 'done task gets a completed time');
  const ownerTask = tasks[0];
  ok(!(await call('save', { token: DT, entity: 'tasks', data: { id: ownerTask.id, Status: 'Done' } })).ok, 'developer cannot change someone else\'s task');
  ok(!(await call('save', { token: DT, entity: 'projects', data: { id: conv.projectId, Stage: 'Build' } })).ok, 'developer cannot change projects');
  const pg = await must('get', { token: T, entity: 'projects', id: conv.projectId });
  ok(pg.related.tasks.length === 1 && pg.related.quotes.length === 1 && pg.related.invoices.length >= 1, 'project shows its tasks, quotes and invoices');

  console.log('Systems');
  const ns = await must('save', { token: T, entity: 'systems', data: { Name: 'Dlamini Catering website', ClientID: conv.clientId, LiveUrl: 'https://down.example.com/', Status: 'Live' } });
  ok(!(await call('save', { token: T, entity: 'systems', data: { Name: 'Bad', LiveUrl: 'javascript:alert(1)' } })).ok, 'unsafe link refused');
  // colour tags: client colour flows to its system; a project's own colour flows to its tasks
  await must('save', { token: T, entity: 'clients', data: { id: conv.clientId, Name: 'Dlamini Catering', Color: '#0D9488' } });
  ok(!(await call('save', { token: T, entity: 'clients', data: { id: conv.clientId, Name: 'Dlamini Catering', Color: 'red;background:url(x)' } })).ok, 'colour: only #rrggbb accepted');
  const cp = await must('save', { token: T, entity: 'projects', data: { Name: 'Colour test project', ClientID: conv.clientId, Color: '#db2777' } });
  const ct = await must('save', { token: T, entity: 'tasks', data: { Title: 'Colour test task', ProjectID: cp.id } });
  const tl = await must('list', { token: T, entity: 'tasks' });
  ok(tl.colors[cp.id] === '#db2777' && tl.rows.some(r => r.id === ct.id), 'colour: task list carries its project colour');
  const sl = await must('list', { token: T, entity: 'systems' });
  ok(sl.colors[ns.id] === '#0d9488' && sl.colors[conv.clientId] === '#0d9488', 'colour: system without its own colour uses the client colour (stored lower case)');
  const cp2 = await must('save', { token: T, entity: 'projects', data: { Name: 'No colour project', ClientID: conv.clientId } });
  ok((await must('list', { token: T, entity: 'projects' })).colors[cp2.id] === '#0d9488', 'colour: project without a colour uses the client colour');
  // project files in Drive: folder made on create, upload, list, rename, trash; guarded against other files
  const png = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10, 1, 2, 3]).toString('base64');
  const pf0 = await must('projectFiles', { token: T, id: cp.id });
  ok(/drive\/folders\//.test(pf0.folderUrl) && pf0.files.length === 0 && pf0.canEdit, 'files: new project has an empty Drive folder');
  const up1 = await must('projectUpload', { token: T, id: cp.id, name: 'Logo final.png', mime: 'image/png', data: png });
  const up2 = await must('projectUpload', { token: T, id: cp.id, name: 'Company profile.pdf', mime: 'application/pdf', data: Buffer.from('%PDF-1.4 test').toString('base64') });
  ok(up1.file.kind === 'Images' && up1.file.thumb && up2.file.kind === 'Documents' && !up2.file.thumb, 'files: images and documents go to their own folders');
  const pf1 = await must('projectFiles', { token: T, id: cp.id });
  ok(pf1.files.length === 2 && pf1.files.some(f => f.name === 'Logo final.png' && f.by === 'owner@example.com'), 'files: list shows both uploads and who added them');
  ok(!(await call('projectUpload', { token: T, id: cp.id, name: 'run.exe', mime: 'application/octet-stream', data: png })).ok, 'files: executable types are refused');
  ok(!(await call('projectUpload', { token: T, id: cp.id, name: 'big.pdf', mime: 'application/pdf', data: 'A'.repeat(14 * 1024 * 1024) })).ok, 'files: over 10 MB is refused');
  const otherP = await must('save', { token: T, entity: 'projects', data: { Name: 'Other project', ClientID: conv.clientId } });
  const upO = await must('projectUpload', { token: T, id: otherP.id, name: 'secret.pdf', mime: 'application/pdf', data: png });
  ok(!(await call('projectFileDelete', { token: T, id: cp.id, fileId: upO.file.id })).ok, 'files: cannot remove a file that belongs to another project');
  await must('projectFileDelete', { token: T, id: cp.id, fileId: up1.file.id });
  ok((await must('projectFiles', { token: T, id: cp.id })).files.length === 1, 'files: removed file moves to Drive trash and leaves the list');
  // categories and notes decide the Drive name; repeats are numbered; editing renames
  const lg1 = await must('projectUpload', { token: T, id: cp.id, name: 'IMG_2231.PNG', mime: 'image/png', data: png, category: 'Logo' });
  const lg2 = await must('projectUpload', { token: T, id: cp.id, name: 'logo-white.png', mime: 'image/png', data: png, category: 'Logo' });
  const pr1 = await must('projectUpload', { token: T, id: cp.id, name: 'couch.jpg', mime: 'image/jpeg', data: png, category: 'Product', note: 'Leather couch / 3 seater' });
  ok(lg1.file.name === 'Logo.png' && lg2.file.name === 'Logo 2.png' && pr1.file.name === 'Product - Leather couch 3 seater.jpg', 'files: named from category and note, repeats numbered');
  ok(lg1.file.category === 'Logo' && pr1.file.note === 'Leather couch 3 seater', 'files: category and note are kept with the file');
  const odd = await must('projectUpload', { token: T, id: cp.id, name: 'x.pdf', mime: 'application/pdf', data: png, category: 'Hacker<script>' });
  ok(odd.file.category === 'Other' && odd.file.name === 'x.pdf', 'files: unknown category falls back to Other and keeps the file name');
  const ed = await must('projectFileUpdate', { token: T, id: cp.id, fileId: odd.file.id, category: 'Agreement', note: 'Signed' });
  ok(ed.file.name === 'Agreement - Signed.pdf' && ed.file.category === 'Agreement', 'files: changing the category renames the file');
  const rq = await must('projectFiles', { token: T, id: cp.id });
  ok(rq.required.find(x => x.k === 'Logo').n === 2 && rq.required.find(x => x.k === 'Agreement').n === 1 && rq.required.find(x => x.k === 'Company profile').n === 0 && rq.categories.length > 10, 'files: required checklist counts each kind');
  ok(!(await call('projectFileUpdate', { token: T, id: cp.id, fileId: upO.file.id, category: 'Logo' })).ok, 'files: cannot rename a file from another project');
  const th = await must('projectThumbs', { token: T, id: cp.id });
  ok(th.thumbs[lg1.file.id] === 'data:image/png;base64,' + png && !th.thumbs[ed.file.id], 'files: image previews come back as small data images (documents have none)');
  await must('save', { token: T, entity: 'projects', data: { id: cp.id, Name: 'Colour test project renamed' } });
  ok((await must('projectFiles', { token: T, id: cp.id })).files.length === 5, 'files: renaming the project keeps its files');
  const chk = await must('checkSystems', { token: T });
  ok(chk.checked.length === 5 && chk.checked.find(c => c.id === ns.id).up === false, 'status check: the down site is reported down');

  console.log('Support');
  const tk = await must('save', { token: DT, entity: 'tickets', data: { ClientID: conv.clientId, SystemID: ns.id, Subject: 'Site not loading', Priority: 'Urgent' } });
  await must('save', { token: DT, entity: 'tickets', data: { id: tk.id, Status: 'Resolved', Minutes: 30 } });
  ok(!!(await must('get', { token: T, entity: 'tickets', id: tk.id })).record.Resolved, 'ticket resolved with time');


  console.log('M-Tech Assist and quote builder');
  const ps = await must('advisorParse', { text: 'Dental clinic, 12 page website with online appointments and a client login, premium look' });
  ok(ps.mode === 'local' && ps.spec.pages === 12 && ps.spec.features.indexOf('booking') !== -1 && ps.spec.design === 'premium', 'typed description read into a specification');
  ok(!(await call('advisorQuote', { name: 'Thandi Nkosi', email: 'thandi@example.com', spec: { pages: 8 } })).ok, 'quotation needs consent');
  const mailBefore = (await get('/__mail')).length;
  const aq = await must('advisorQuote', { name: 'Thandi Nkosi', email: 'thandi@example.com', phone: '082 111 2222', company: 'Nkosi Dental', consent: true, choice: 'subscription', spec: ps.spec });
  ok(/^Q-/.test(aq.quoteId) && aq.emailed, 'assistant quotation created and emailed (' + aq.quoteId + ')');
  ok(/^https:\/\/wa\.me\/27722592240\?text=/.test(aq.whatsapp) && decodeURIComponent(aq.whatsapp).indexOf(aq.quoteId) !== -1, 'WhatsApp link to M-Tech with the reference');
  const amails = (await get('/__mail')).slice(mailBefore);
  const toClient = amails.find(m => m.to === 'thandi@example.com');
  ok(toClient && toClient.subject.indexOf(aq.quoteId) !== -1 && /R 2 299 per month/.test(toClient.htmlBody) && toClient.attachments && toClient.attachments.length === 1, 'client email has the reference, monthly fee and a PDF');
  ok(!/24 months: R|Total over/.test(toClient.htmlBody), 'no 24-month total in the client email');
  ok(amails.some(m => m.to.indexOf(OWNER) !== -1 && m.subject.indexOf(aq.requestId) !== -1), 'owner notified by email');
  const aqRow = (await must('get', { token: T, entity: 'quotes', id: aq.quoteId })).record;
  ok(aqRow.Status === 'Sent' && aqRow.Option === 'Subscription' && Number(aqRow.Monthly) === 2299 && aqRow.SpecObj && aqRow.SpecObj.pages === 12, 'quote saved with option, monthly fee and specification');
  const aqLead = (await must('list', { token: T, entity: 'leads' })).rows.find(l => l.id === aqRow.LeadID);
  ok(aqLead && aqLead.Source === 'Website' && aqLead.Stage === 'Proposal sent' && /Nkosi Dental|M-Tech Assist/.test(aqLead.Message), 'lead created from the assistant');
  const aq2 = await must('advisorQuote', { name: 'Thandi Nkosi', email: 'thandi@example.com', consent: true, choice: 'onceoff', spec: { pages: 5, design: 'simple' } });
  const clientsT = (await must('list', { token: T, entity: 'clients' })).rows.filter(c => c.Email === 'thandi@example.com');
  ok(clientsT.length === 1, 'same email reuses the client');
  const aqq2 = (await must('get', { token: T, entity: 'quotes', id: aq2.quoteId })).record;
  ok(aqq2.Option === 'Once-off' && Number(aqq2.Subtotal) === 6500, 'once-off Starter quote R6 500');
  ok((await call('advisorQuote', { name: 'Bot', email: 'b@example.com', consent: true, website: 'x', spec: {} })).ok, 'honeypot quietly accepted');
  const est = await must('estimate', { token: T, spec: { pages: 10, features: ['shop'] } });
  ok(est.packageName === 'M-Tech Premium' && est.onceOff.total === 22500 && est.subscription.monthly === 2299, 'staff estimate from a specification');
  ok(!(await call('estimate', { spec: {} })).ok, 'estimate needs a session');
  const qb = await must('quoteFromSpec', { token: T, clientId: clientsT[0].id, option: 'both', spec: { pages: 6, features: ['quoteForm', 'booking'] } });
  ok(qb.ids.length === 2, 'quote builder made a once-off and a monthly draft');
  const qbRows = await Promise.all(qb.ids.map(async id => (await must('get', { token: T, entity: 'quotes', id })).record));
  ok(qbRows[0].Status === 'Draft' && qbRows[0].Option === 'Once-off' && qbRows[1].Option === 'Subscription' && Number(qbRows[1].Monthly) === 1299, 'drafts carry the right option and monthly fee');
  const sq = await must('sendQuote', { token: T, id: qb.ids[0] });
  ok(sq.sent && sq.to === 'thandi@example.com', 'staff emailed the quotation to the client');
  ok((await must('get', { token: T, entity: 'quotes', id: qb.ids[0] })).record.Status === 'Sent', 'emailed draft marked Sent');
  ok(!(await call('sendQuote', { token: DT, id: qb.ids[1] })).ok, 'developer cannot email quotations');


  console.log('Website requests inbox');
  ok(aq.requestId && /^REQ-/.test(aq.requestId), 'email request recorded in the system (' + aq.requestId + ')');
  const rq1 = (await must('get', { token: T, entity: 'requests', id: aq.requestId })).record;
  ok(rq1.Status === 'New' && rq1.Channel === 'Email' && rq1.QuoteID === aq.quoteId && rq1.Package === 'M-Tech Premium' && Number(rq1.Monthly) === 2299, 'request holds channel, package, prices and the quote');
  ok(!(await call('advisorQuote', { name: 'Bongani', channel: 'whatsapp', consent: true, spec: { pages: 5 } })).ok, 'WhatsApp request needs a number');
  const mb2 = (await get('/__mail')).length;
  const wq = await must('advisorQuote', { name: 'Bongani Dlamini', phone: '073 555 1234', channel: 'whatsapp', consent: true, choice: 'onceoff', spec: { pages: 5, design: 'simple', notes: 'Need it before March' } });
  ok(/^REQ-/.test(wq.requestId) && !wq.emailed && /wa\.me\/27722592240/.test(wq.whatsapp) && decodeURIComponent(wq.whatsapp).indexOf(wq.requestId) !== -1, 'WhatsApp-only request recorded, no email needed, reference in the WhatsApp text');
  const wmails = (await get('/__mail')).slice(mb2);
  ok(wmails.length === 1 && wmails[0].to.indexOf(OWNER) !== -1 && /via WhatsApp/.test(wmails[0].subject), 'owner told about the WhatsApp request by email');
  const rq2 = (await must('get', { token: T, entity: 'requests', id: wq.requestId })).record;
  ok(rq2.Channel === 'WhatsApp' && rq2.Status === 'New' && /March/.test(rq2.Message), 'WhatsApp request saved with the client note');
  const wquote = (await must('get', { token: T, entity: 'quotes', id: wq.quoteId })).record;
  ok(wquote.Status === 'Draft', 'quote stays Draft until staff send it (no email given)');
  const rdash = await must('dashboard', { token: T });
  ok(rdash.kpis.newRequests >= 2 && rdash.attention.some(a => a.kind === 'request' && a.id === wq.requestId), 'dashboard shows new website requests');
  ok(rdash.funnel && rdash.funnel.steps.length === 4 && rdash.funnel.steps[1][1] >= 2 && Array.isArray(rdash.progress) && 'target' in rdash.kpis && rdash.charts.requests.length === 6, 'dashboard has sales funnel, project progress and target');
  const inbox = await must('list', { token: T, entity: 'requests' });
  ok(inbox.rows[0].id === wq.requestId, 'inbox lists the newest request first');
  ok((await must('search', { token: T, q: 'Bongani' })).results.some(x => x.entity === 'requests'), 'requests are searchable');
  const n1 = await must('requestNote', { token: T, id: wq.requestId, note: 'Called Bongani, he also wants a gallery.' });
  ok(n1.status === 'In discussion', 'adding a note moves a new request to In discussion');
  const rqd = await must('get', { token: T, entity: 'requests', id: wq.requestId });
  ok(rqd.activity.some(a => a.action === 'note' && /gallery/.test(a.details)) && rqd.record.Owner === OWNER, 'note on the timeline and request assigned to whoever picked it up');
  const rev = await must('quoteFromSpec', { token: T, requestId: wq.requestId, option: 'onceoff', spec: { pages: 6, features: ['gallery'] } });
  const rq3 = (await must('get', { token: T, entity: 'requests', id: wq.requestId })).record;
  ok(rq3.Status === 'Revised' && rq3.QuoteID === rev.ids[0] && rq3.Package === 'M-Tech Professional' && Number(rq3.OnceOff) === 11500, 'revised quote linked back to the request');
  const revQ = (await must('get', { token: T, entity: 'quotes', id: rev.ids[0] })).record;
  ok(revQ.LeadID === rq2.LeadID && revQ.ClientID === rq2.ClientID, 'revised quote keeps the client and lead');
  const sv = await must('save', { token: T, entity: 'requests', data: { id: wq.requestId, Email: 'bongani@example.com', NextAction: 'Send revised quote', NextDate: '2027-01-10' } });
  ok(sv.id === wq.requestId, 'staff can edit the request');
  await must('save', { token: T, entity: 'clients', data: { id: rq2.ClientID, Email: 'bongani@example.com' } });
  const cf = await must('requestConfirm', { token: T, id: wq.requestId, email: true });
  ok(cf.emailed === 'bongani@example.com', 'confirm emails the latest quotation to the client');
  ok((await must('get', { token: T, entity: 'requests', id: wq.requestId })).record.Status === 'Confirmed', 'request confirmed');
  ok(!(await call('requestNote', { token: DT, id: wq.requestId, note: 'x y' })).ok, 'developer cannot work on requests');
  await must('requestClose', { token: T, id: wq.requestId, outcome: 'accepted', note: 'Signed' });
  const rq4 = (await must('get', { token: T, entity: 'requests', id: wq.requestId })).record;
  const revQ2 = (await must('get', { token: T, entity: 'quotes', id: rev.ids[0] })).record;
  const wlead = (await must('get', { token: T, entity: 'leads', id: rq2.LeadID })).record;
  ok(rq4.Status === 'Accepted' && revQ2.Status === 'Accepted' && wlead.Stage === 'Won', 'accepting the request accepts the quote and wins the lead');
  ok((await must('get', { token: T, entity: 'leads', id: rq2.LeadID })).related.requests.length === 1, 'lead shows its request');


  console.log('Online acceptance');
  const allMail = await get('/__mail');
  const linkMail = allMail.filter(m => m.to === 'thandi@example.com' && m.subject.indexOf(aq.quoteId) !== -1).pop();
  const lm = /accept\/\?q=(Q-\d+)&amp;t=([a-f0-9]{40,})/.exec(linkMail.htmlBody);
  ok(lm && lm[1] === aq.quoteId, 'quotation email has a private accept link');
  ok(!(await call('quotePublic', { q: aq.quoteId, t: 'abc' })).ok, 'wrong link token refused');
  const qpub = await must('quotePublic', { q: lm[1], t: lm[2] });
  ok(qpub.status === 'Sent' && qpub.option === 'Subscription' && qpub.monthly === 2299 && qpub.lines.length >= 1 && !('AcceptToken' in qpub), 'acceptance page gets the quotation without secrets');
  ok(!('AcceptToken' in (await must('get', { token: T, entity: 'quotes', id: aq.quoteId })).record), 'token never shown in the Operations Centre');
  await must('quoteChanges', { q: lm[1], t: lm[2], message: 'Can we add a blog?' });
  ok((await must('get', { token: T, entity: 'requests', id: aq.requestId })).record.Status === 'In discussion', 'change request moves the request to In discussion');
  ok(!(await call('quoteAccept', { q: lm[1], t: lm[2], agree: true })).ok, 'accepting needs a typed name');
  ok(!(await call('quoteAccept', { q: lm[1], t: lm[2], name: 'Thandi Nkosi' })).ok, 'accepting needs agreement to the terms');
  const mb3 = (await get('/__mail')).length;
  const acc = await must('quoteAccept', { q: lm[1], t: lm[2], name: 'Thandi Nkosi', agree: true });
  ok(acc.accepted && /^P-/.test(acc.projectId) && /^INV-/.test(acc.invoiceId) && /^S-/.test(acc.subscriptionId), 'accepting sets up project, invoice and subscription');
  const accQ = (await must('get', { token: T, entity: 'quotes', id: aq.quoteId })).record;
  ok(accQ.Status === 'Accepted' && accQ.AcceptedBy === 'Thandi Nkosi' && accQ.ProjectID === acc.projectId, 'quote accepted, signed by name, linked to the project');
  const accP = await must('get', { token: T, entity: 'projects', id: acc.projectId });
  ok(accP.related.tasks.length === 11 && accP.record.Model === '24-month subscription', 'project has the Premium task list (' + accP.related.tasks.length + ' tasks)');
  const accI = (await must('get', { token: T, entity: 'invoices', id: acc.invoiceId })).record;
  ok(accI.Kind === 'Onboarding' && accI.Status === 'Sent' && Number(accI.Total) === Number(accQ.Total), 'onboarding invoice for the once-off amount');
  const accS = (await must('get', { token: T, entity: 'subscriptions', id: acc.subscriptionId })).record;
  ok(accS.Status === 'Pending' && Number(accS.Monthly) === 2299 && Number(accS.TermMonths) === 24, 'pending 24-month subscription at R2 299');
  ok((await must('get', { token: T, entity: 'requests', id: aq.requestId })).record.Status === 'Accepted' && (await must('get', { token: T, entity: 'leads', id: aqRow.LeadID })).record.Stage === 'Won', 'request accepted and lead won');
  const accMails = (await get('/__mail')).slice(mb3);
  ok(accMails.some(m => m.to === 'thandi@example.com' && /Welcome/.test(m.subject) && m.htmlBody.indexOf(acc.invoiceId) !== -1) && accMails.some(m => m.to.indexOf(OWNER) !== -1 && /Accepted online/.test(m.subject)), 'client welcomed with the invoice, owner notified');
  ok((await must('quoteAccept', { q: lm[1], t: lm[2], name: 'Thandi Nkosi', agree: true })).already, 'accepting twice does nothing more');
  // once-off: link from staff, 50% deposit
  const lk = await must('acceptLink', { token: T, id: aq2.quoteId });
  const lk2 = /q=(Q-\d+)&t=([a-f0-9]+)/.exec(lk.link);
  const acc2 = await must('quoteAccept', { q: lk2[1], t: lk2[2], name: 'Thandi Nkosi', agree: true });
  const acc2I = (await must('get', { token: T, entity: 'invoices', id: acc2.invoiceId })).record;
  ok(acc2I.Kind === 'Deposit' && Number(acc2I.Subtotal) === 3250 && !acc2.subscriptionId, 'once-off acceptance sends a 50% deposit invoice (R3 250)');
  ok((await must('get', { token: T, entity: 'projects', id: acc2.projectId })).related.tasks.length === 8, 'Starter task list');
  const draftQ = await must('quoteFromSpec', { token: T, clientId: clientsT[0].id, option: 'onceoff', spec: { pages: 3 } });
  const lk3 = /q=(Q-\d+)&t=([a-f0-9]+)/.exec((await must('acceptLink', { token: T, id: draftQ.ids[0] })).link);
  ok(!(await call('quoteAccept', { q: lk3[1], t: lk3[2], name: 'Thandi Nkosi', agree: true })).ok, 'draft quotations cannot be accepted');
  await must('quoteStatus', { token: T, id: draftQ.ids[0], status: 'Sent' });
  await must('save', { token: T, entity: 'quotes', data: { id: draftQ.ids[0], ValidUntil: '2020-01-01' } });
  ok(!(await call('quoteAccept', { q: lk3[1], t: lk3[2], name: 'Thandi Nkosi', agree: true })).ok && (await must('quotePublic', { q: lk3[1], t: lk3[2] })).status === 'Expired', 'expired quotation cannot be accepted (and the edit kept the link)');

  console.log('Dashboard, reports, search, activity');
  const dash = await must('dashboard', { token: T });
  ok(dash.kpis.activeProjects >= 5 && dash.kpis.mrr === 1299 && dash.kpis.systemsDown === 1, 'dashboard: projects, MRR 1 299, one system down');
  ok(dash.attention.some(a => a.kind === 'system'), 'attention list includes the down system');
  const dd = await must('dashboard', { token: DT });
  ok(dd.kpis.outstanding === undefined && dd.kpis.mrr === undefined, 'developer dashboard has no money figures');
  const rep = await must('report', { token: T });
  ok(rep.sections.some(s => s.id === 'revenue') && rep.sections.some(s => s.id === 'mrr'), 'report has revenue and MRR sections');
  const sr = await must('search', { token: T, q: 'kcm' });
  ok(sr.results.some(r => r.entity === 'systems'), 'search finds KCM');
  const act = await must('activity', { token: T });
  ok(act.some(a => a.action === 'payment_verified'), 'activity log records payment verification');
  ok(!(await call('activity', { token: DT })).ok, 'developer cannot read the activity log');

  console.log('Delete and demo data');
  ok(!(await call('remove', { token: DT, entity: 'leads', id: lead.id })).ok, 'developer cannot delete');
  await must('remove', { token: T, entity: 'leads', id: lead.id });
  await get('/__seed?what=demo');
  const withDemo = (await must('list', { token: T, entity: 'clients' })).rows;
  ok(withDemo.filter(c => c.Demo === 'yes').every(c => /\(demo\)/.test(c.Name)), 'every demo client is labelled (demo)');
  await get('/__seed?what=removedemo');
  ok(!(await must('list', { token: T, entity: 'clients' })).rows.some(c => c.Demo === 'yes'), 'demo data removed');
  ok((await must('list', { token: T, entity: 'systems' })).rows.length === 5, 'real systems kept after removing demo data');
  await must('signOut', { token: DT });
  ok(!(await call('me', { token: DT })).ok, 'signed out session no longer works');

  console.log(`\n${pass} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
