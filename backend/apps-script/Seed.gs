/**
 * Setup, the Sheet menu, M-Tech's current real work, and demo records.
 *
 * loadCurrentWork_(): the real clients, projects, open tasks and systems as at December 2026
 *   (KCM Travel & Tours, WIMVA Projects, The Blood of Jesus Family Church, M-Tech's own website and Operations Centre). Real records, not demo.
 * loadDemo_(): sample leads, quotes, invoices, payments and subscriptions, every one marked "(demo)"
 *   and Demo = yes, so removeDemo_() can delete them all. Never present demo records as real.
 */

function setup() {
  Object.keys(TABS).forEach(name => {
    const sh = sheet_(name);
    sh.getRange(1, 1, 1, TABS[name].length).setValues([TABS[name]]).setFontWeight('bold').setBackground('#0f172a').setFontColor('#ffffff');
    sh.setFrozenRows(1);
  });
  const props = PropertiesService.getScriptProperties();
  const me = String(Session.getEffectiveUser().getEmail() || '').toLowerCase();
  if (!props.getProperty('OWNER_EMAIL') && me) props.setProperty('OWNER_EMAIL', me);
  if (!props.getProperty('SITE_URL')) props.setProperty('SITE_URL', 'https://mathonsimm.github.io/M-Tech-Business-Solutions');
  pepper_();
  dataKey_();
  opsSetup_();
  const owner = props.getProperty('OWNER_EMAIL');
  if (owner) upsertUser_(owner, { provider: 'owner', name: 'Owner' });
  ['Sessions', 'Codes', 'Counters'].forEach(n => { try { sheet_(n).hideSheet(); } catch (e) { /* mock */ } });
  log_(me || 'setup', 'setup', 'Operations Centre', 'v' + APP.version);
  try { MailApp.getRemainingDailyQuota(); } catch (e) { /* asks for the email permission during setup */ }
  return 'Setup complete. Owner (super admin): ' + owner + '. Next: open the Operations Centre sign-in page and use "Forgot or set password" with this email.';
}

function onOpen() {
  SpreadsheetApp.getUi().createMenu('M-Tech Admin')
    .addItem('Run setup', 'menuSetup_')
    .addItem('Load our current projects and systems', 'menuLoadCurrent_')
    .addItem('Set website address', 'menuSiteUrl_')
    .addItem('Turn on daily system check', 'menuDailyCheck_')
    .addSeparator()
    .addItem('Rotate data-encryption key', 'menuRotateKey_')
    .addSeparator()
    .addItem('Load demo data (testing only)', 'menuLoadDemo_')
    .addItem('Remove demo data', 'menuRemoveDemo_')
    .addToUi();
}
function menuSetup_() { SpreadsheetApp.getUi().alert(setup()); }
function menuLoadCurrent_() { SpreadsheetApp.getUi().alert(loadCurrentWork_()); }
function menuLoadDemo_() { SpreadsheetApp.getUi().alert(loadDemo_()); }
function menuRemoveDemo_() { SpreadsheetApp.getUi().alert(removeDemo_()); }
function menuRotateKey_() {
  const ui = SpreadsheetApp.getUi();
  if (ui.alert('Rotate the data-encryption key?', 'Stored secrets are re-encrypted with a new key.', ui.ButtonSet.OK_CANCEL) !== ui.Button.OK) return;
  ui.alert('Done. Now using key version ' + rotateDataKey_() + '.');
}
function menuSiteUrl_() {
  const ui = SpreadsheetApp.getUi();
  const r = ui.prompt('Website address', 'Used for links in emails, e.g. https://mathonsimm.github.io/M-Tech-Business-Solutions', ui.ButtonSet.OK_CANCEL);
  if (r.getSelectedButton() === ui.Button.OK && r.getResponseText().trim()) { PropertiesService.getScriptProperties().setProperty('SITE_URL', r.getResponseText().trim()); ui.alert('Saved.'); }
}
function menuDailyCheck_() {
  ScriptApp.getProjectTriggers().filter(t => t.getHandlerFunction() === 'dailySystemCheck').forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('dailySystemCheck').timeBased().everyDays(1).atHour(7).create();
  SpreadsheetApp.getUi().alert('Daily system check is on (around 07:00). You get an email if a live system does not respond.');
}

/* ---------- helpers that write rows directly (no session needed) ---------- */

function seedRow_(entity, data) {
  const e = entity_(entity);
  const id = nextId_(e.prefix);
  const now = new Date();
  const row = TABS[e.tab].map(h => (h === e.id ? id : h === 'Created' ? (data.Created || now) : h === 'Updated' ? now : data[h] !== undefined ? data[h] : ''));
  withLock_(() => sheet_(e.tab).appendRow(row));
  return id;
}
function findByName_(tab, col, value) { return readTable_(tab).find(r => String(r[col]).replace(/^'/, '') === value) || null; }
function ensure_(entity, keyCol, data) {
  const e = entity_(entity);
  const have = findByName_(e.tab, keyCol, data[keyCol]);
  return have ? have[e.id] : seedRow_(entity, data);
}

/** Follow-ups for the church project (also used to fill the live Sheet). */
/** Life Ledger: what was built (done) and what is still open. */
const LEDGER_TASKS = [
  ['Plan the app from the Excel budget reconciler, name it Life Ledger, set up the repo and GitHub Pages', 'High', 'Done'],
  ['Backend on Google Apps Script and a private Google Sheet: accounts, transactions, categories, rules, budgets', 'High', 'Done'],
  ['Statement import (CSV and OFX) with duplicate checks, and a Drive folder per account', 'High', 'Done'],
  ['Map transactions screen with remembered payee rules', 'High', 'Done'],
  ['Starting data from the Excel workbook (accounts, categories, rules, earlier statements)', 'Normal', 'Done'],
  ['Goals as small projects, tasks, year plan and reviews', 'Normal', 'Done'],
  ['Voice: speak goals and tasks; filler words removed, short title plus details', 'Normal', 'Done'],
  ['Dashboard redesign with tabs, red flags and Google Calendar', 'High', 'Done'],
  ['Connect to Google Drive and deploy the live backend', 'High', 'Done'],
  ['Monthly expenses with pay dates, mark as paid, regular payments found from statements', 'High', 'Done'],
  ['Money date routine, pay month from payday (20th), savings calculator', 'High', 'Done'],
  ['Graphite dark theme, phone layout, tables that scroll in their own box', 'Normal', 'Done'],
  ['Demo mode with sample data, to show the app without real balances', 'High', 'Done'],
  ['Paste backend 1.4.0 into Apps Script and deploy a new version', 'High', 'To do'],
  ['Set up the monthly routine on the Money date page (payday 20)', 'High', 'To do'],
  ['Map transactions from the first real statements', 'Normal', 'To do'],
  ['Test the microphone and phone notifications on a real phone', 'Normal', 'To do'],
];
const CHURCH_TASKS = [
  ['Get the church\'s official documentation (constitution, structure, policies)', 'High'],
  ['Get the list of ministries and sub-structures, their chairpersons and treasurers, and which have their own money', 'High'],
  ['Confirm access per ministry: what the chairperson and ministry treasurer may see and record', 'High'],
  ['Confirm the offering workflow: who counts, who deposits, how slips reach the treasurer, rejected notes (petty cash)', 'High'],
  ['Get the church bank account(s) and the references used on slips (offering, tithes, ministry fundraising)', 'Normal'],
  ['Set up the church Google account: paste Church-Backend.gs, run setup, deploy, set Site:ApiUrl', 'High'],
  ['Remove the sample data and create the leaders\' accounts before go-live', 'High'],
  ['Get the original crest file (the one supplied has a WPS watermark)', 'Normal'],
  ['Church to name its Information Officer and approve the privacy notice', 'Normal'],
  ['Pastor to provide content for the public website (stage 2)', 'Normal'],
];

/** M-Tech's real current work. Safe to run more than once: existing records (same name) are kept, not duplicated. */
function loadCurrentWork_() {
  const owner = String(prop_('OWNER_EMAIL') || '').toLowerCase();
  const ownerOk = owner && findUser_(owner) ? owner : '';
  const D = 'Dec 2026';

  const mtech = ensure_('clients', 'Name', { Name: 'M-Tech Business Solutions (internal)', Industry: 'Technology and business solutions', Status: 'Active', Owner: ownerOk,
    Website: 'https://mathonsimm.github.io/M-Tech-Business-Solutions/', Notes: 'Our own website and Operations Centre.' });
  const kcm = ensure_('clients', 'Name', { Name: 'KCM Travel & Tours', Industry: 'Travel and tourism', Address: 'Mbombela, Mpumalanga', Status: 'Active', Owner: ownerOk,
    Website: 'https://mathonsimm.github.io/KCMTravel-Tours/', Notes: 'Website, bookings and Operations Centre built by M-Tech.' });
  const wimva = ensure_('clients', 'Name', { Name: 'WIMVA Projects (Pty) Ltd', Industry: 'Construction and metalwork', ContactPerson: 'Wilfred', Email: 'enquiries@wimvaprojects.co.za',
    Phone: "'065 649 9256", Status: 'Active', Owner: ownerOk, Website: 'https://mathonsimm.github.io/WIMVA-PROJECTS-PTY-LTD/',
    Notes: 'Aluminium windows and doors, glass balustrades, furniture and cabinetry, welding, building and renovations, patio rooms.' });
  const church = ensure_('clients', 'Name', { Name: 'The Blood of Jesus Family Church', Industry: 'Church and non-profit', Status: 'Active', Owner: ownerOk,
    Website: 'https://mathonsimm.github.io/The-Blood-of-Jesus-Family-Church/', Notes: 'Church Operations Centre built by M-Tech as a tithe project (our 10%). Contact details to be confirmed with the church.' });

  const pKcm = ensure_('projects', 'Name', { Name: 'KCM Travel & Tours website and Operations Centre', ClientID: kcm, Service: 'Software & Business Systems', Model: 'Once-off',
    Stage: 'Launch', Health: 'On track', Progress: 90, Owner: ownerOk,
    Summary: 'Public website with tours, booking requests and partner registration; staff Operations Centre with tickets, quotations (PDF and email), payments, partners and payouts. Backend v1.7.0 on Google Apps Script is built and tested; it needs to be pasted into Apps Script and deployed.' });
  const pWimva = ensure_('projects', 'Name', { Name: 'WIMVA Projects website and shop', ClientID: wimva, Service: 'Website Development', Model: 'Once-off', Stage: 'Testing',
    Health: 'On track', Progress: 75, Owner: ownerOk,
    Summary: 'Static website on GitHub Pages: services, projects gallery, patio rooms, shop with cart, sort and filters, customer sign-in page, floating WhatsApp button, dark mode, installable app. Wilfred is reviewing on the Pages link.' });
  const pSite = ensure_('projects', 'Name', { Name: 'M-Tech website', ClientID: mtech, Service: 'Website Development', Model: 'Internal', Stage: 'Launch', Health: 'On track',
    Progress: 90, Owner: ownerOk, Summary: 'Public website: services and solutions inside pages, mega menus, portfolio, pricing (once-off, 24-month subscriptions, care plans), terms and policies, brochure PDF, installable app.' });
  const pOps = ensure_('projects', 'Name', { Name: 'M-Tech Operations Centre', ClientID: mtech, Service: 'Software & Business Systems', Model: 'Internal', Stage: 'Build', Health: 'On track',
    Progress: 40, Owner: ownerOk, Summary: 'Back office on Google Apps Script and Google Sheets: leads, clients, projects and tasks, systems, support, quotations, invoices, payments, subscriptions, reports, team and access.' });
  const pChurch = ensure_('projects', 'Name', { Name: 'The Blood of Jesus Family Church', ClientID: church, Service: 'Software & Business Systems', Model: 'Once-off',
    Stage: 'Testing', Health: 'On track', Progress: 60, Owner: ownerOk,
    Summary: 'Stage 1 built and live as a demo: online membership registration and review, central member records, ministry dashboards, events, documents, reports, users and roles; finance with bank slips (photo proof, amount typed twice, rejected notes to petty cash) and a balance per ministry. Waiting on church documentation, ministries and finance workflow details; then connect the church Google account. Stage 2: public website.' });

  const pLedger = ensure_('projects', 'Name', { Name: 'Life Ledger', ClientID: mtech, Service: 'Software & Business Systems', Model: 'Internal', Stage: 'Launch', Health: 'On track',
    Progress: 85, Owner: ownerOk, Summary: 'Our own personal finance and life-planning app, built from an Excel budget reconciler: statements imported from CSV into a private Google Sheet, payees mapped once, monthly expenses as the budget, red flags, a monthly money date, savings calculator, and goals with tasks by voice. Live with real data; shown to clients through its demo mode with sample data.' });
  const sKcm = ensure_('systems', 'Name', { Name: 'KCM Travel & Tours', ClientID: kcm, ProjectID: pKcm, Type: 'Website + business system', Status: 'Live', Version: '1.7.0',
    LiveUrl: 'https://mathonsimm.github.io/KCMTravel-Tours/', AdminUrl: 'https://mathonsimm.github.io/KCMTravel-Tours/admin/', RepoUrl: 'https://github.com/MATHONSIMM/KCMTravel-Tours',
    Backend: 'Google Apps Script + Google Sheet (v1.7.0)', Hosting: 'GitHub Pages (free)', Notes: 'Website is live. Backend 1.7.0 to be pasted and deployed in Apps Script; then set "Signed by" and remove demo data and the test admin.' });
  const sWimva = ensure_('systems', 'Name', { Name: 'WIMVA Projects website', ClientID: wimva, ProjectID: pWimva, Type: 'Website', Status: 'In progress',
    LiveUrl: 'https://mathonsimm.github.io/WIMVA-PROJECTS-PTY-LTD/', RepoUrl: 'https://github.com/MATHONSIMM/WIMVA-PROJECTS-PTY-LTD', Backend: 'Static site; contact form via Formspree (to set up)',
    Hosting: 'GitHub Pages (free)', Notes: 'Client review link. Shop prices are display prices until Wilfred confirms.' });
  const sSite = ensure_('systems', 'Name', { Name: 'M-Tech website', ClientID: mtech, ProjectID: pSite, Type: 'Website', Status: 'Live',
    LiveUrl: 'https://mathonsimm.github.io/M-Tech-Business-Solutions/', RepoUrl: 'https://github.com/MATHONSIMM/M-Tech-Business-Solutions', Backend: 'ASP.NET Core 8 MVC exported to static pages',
    Hosting: 'GitHub Pages (free)', LastDeploy: ymd_(new Date()) });
  const sOps = ensure_('systems', 'Name', { Name: 'M-Tech Operations Centre', ClientID: mtech, ProjectID: pOps, Type: 'Business system', Status: 'In progress', Version: APP.version,
    LiveUrl: 'https://mathonsimm.github.io/M-Tech-Business-Solutions/portal/', AdminUrl: 'https://mathonsimm.github.io/M-Tech-Business-Solutions/portal/',
    RepoUrl: 'https://github.com/MATHONSIMM/M-Tech-Business-Solutions', Backend: 'Google Apps Script + Google Sheet', Hosting: 'GitHub Pages (free)' });
  const sChurch = ensure_('systems', 'Name', { Name: 'Church Operations Centre', ClientID: church, ProjectID: pChurch, Type: 'Website + business system', Status: 'In progress', Version: '1.0.0',
    LiveUrl: 'https://mathonsimm.github.io/The-Blood-of-Jesus-Family-Church/', AdminUrl: 'https://mathonsimm.github.io/The-Blood-of-Jesus-Family-Church/portal/login/',
    RepoUrl: 'https://github.com/MATHONSIMM/The-Blood-of-Jesus-Family-Church', Backend: 'Google Apps Script + Google Sheet (to connect to the church Google account)', Hosting: 'GitHub Pages (free)',
    Notes: 'Runs as a demo with sample data until the church backend is deployed.' });

  const sLedger = ensure_('systems', 'Name', { Name: 'Life Ledger', ClientID: mtech, ProjectID: pLedger, Type: 'Web app', Status: 'Live', Version: '1.4.0',
    LiveUrl: 'https://mathonsimm.github.io/Life-Ledger/portal/login/?demo=1&go=1', AdminUrl: 'https://mathonsimm.github.io/Life-Ledger/portal/login/',
    RepoUrl: 'https://github.com/MATHONSIMM/Life-Ledger', Backend: 'Google Apps Script + private Google Sheet and Drive', Hosting: 'GitHub Pages (free)',
    Notes: 'Real data stays private. For showing clients use the demo link (sample data in the browser only).' });
  const task = (project, title, priority, status) => { if (!readTable_('Tasks').some(t => t.ProjectID === project && String(t.Title) === title)) seedRow_('tasks', { ProjectID: project, Title: title, Owner: ownerOk, Priority: priority || 'Normal', Status: status || 'To do', CreatedBy: 'setup' }); };
  task(pKcm, 'Paste backend v1.7.0 into Apps Script and deploy a new version', 'High');
  task(pKcm, 'Set "Signed by" on quotations', 'Normal');
  task(pKcm, 'Remove demo data and the test admin before go-live', 'High');
  task(pWimva, 'Confirm real prices with Wilfred', 'High');
  task(pWimva, 'Confirm the smoker contact number (067 003 0225 or 065 649 9256)', 'Normal');
  task(pWimva, 'Confirm the contact name Wilfred (taken from the company profile)', 'Normal');
  task(pWimva, 'Add the held-back photos', 'Low');
  task(pWimva, 'Set up Firebase for customer sign-in', 'Normal');
  task(pWimva, 'Set up the Formspree form ID for the contact form', 'Normal');
  task(pWimva, 'Build the WIMVA backend (orders and enquiries)', 'Normal');
  CHURCH_TASKS.forEach(t => task(pChurch, t[0], t[1]));
  LEDGER_TASKS.forEach(t => task(pLedger, t[0], t[1], t[2]));
  task(pSite, 'Replace the placeholder phone and WhatsApp numbers', 'High');
  task(pSite, 'Get higher-resolution photos', 'Normal');
  task(pSite, 'Confirm company registration name and number for the terms', 'Normal');
  task(pSite, 'Attorney review of the terms and conditions', 'Normal');
  task(pOps, 'Paste the backend into Apps Script, deploy, and set Site:ApiUrl', 'High');
  task(pOps, 'Create staff accounts and access profiles', 'Normal');
  task(pOps, 'Phase 2: quotation and invoice PDF and email', 'Normal');
  task(pOps, 'Phase 2: client portal (quotes, invoices, project progress)', 'Normal');
  void sChurch; void sLedger;
  loadSystemDocs_();
  log_(owner || 'setup', 'current_work_loaded', 'Seed', '4 clients, 6 projects, 6 systems, system documentation');
  return 'Loaded: 4 clients, 6 projects, 6 systems with their documentation and their open tasks (' + D + '). Records that already existed were kept.';
}

/** Sample records for trying things out. Everything is marked "(demo)" and Demo = yes. */
function loadDemo_() {
  if (readTable_('Clients').some(c => c.Demo === 'yes')) return 'Demo data is already loaded.';
  const owner = String(prop_('OWNER_EMAIL') || '').toLowerCase();
  const ownerOk = owner && findUser_(owner) ? owner : '';
  const d = n => ymd_(new Date(Date.now() + n * 86400000));
  const Y = 'yes';
  const c1 = seedRow_('clients', { Name: 'Sizwe Plumbing (demo)', Industry: 'Trades', ContactPerson: 'Sizwe M. (demo)', Email: 'sizwe@example.com', Status: 'Active', Owner: ownerOk, Demo: Y });
  const c2 = seedRow_('clients', { Name: 'Bloom Dental Studio (demo)', Industry: 'Healthcare', ContactPerson: 'Dr N. Khumalo (demo)', Email: 'reception@example.com', Status: 'Active', Owner: ownerOk, Demo: Y });
  const c3 = seedRow_('clients', { Name: 'Ubuntu Guesthouse (demo)', Industry: 'Hospitality', ContactPerson: 'Lerato (demo)', Email: 'stay@example.com', Status: 'Prospect', Owner: ownerOk, Demo: Y });
  seedRow_('leads', { Name: 'Thabo Nkosi (demo)', Company: 'Nkosi Logistics (demo)', Email: 'thabo@example.com', Service: 'Software & Business Systems', Source: 'Website', Stage: 'New', Value: 25000, Message: 'Need a system to track deliveries and drivers.', Demo: Y });
  seedRow_('leads', { Name: 'Ayesha Patel (demo)', Company: 'Patel Accounting (demo)', Email: 'ayesha@example.com', Service: 'Automation & AI', Source: 'Referral', Stage: 'Discovery call', Owner: ownerOk, Value: 8000, NextAction: 'Send discovery notes', NextDate: d(1), Demo: Y });
  seedRow_('leads', { Name: 'Lerato (demo)', Company: 'Ubuntu Guesthouse (demo)', Email: 'stay@example.com', Service: 'Website Development', Source: 'WhatsApp', Stage: 'Proposal sent', Owner: ownerOk, Value: 11500, ClientID: c3, NextAction: 'Follow up on proposal', NextDate: d(-1), Demo: Y });
  seedRow_('leads', { Name: 'Kabelo (demo)', Company: 'Kabelo Fitness (demo)', Email: 'kabelo@example.com', Service: 'Website Development', Source: 'Social media', Stage: 'Lost', Value: 6500, LostReason: 'Chose a cheaper option', Demo: Y });
  const p1 = seedRow_('projects', { Color: '#0891b2', Name: 'Sizwe Plumbing website (demo)', ClientID: c1, Service: 'Website Development', Model: 'Once-off', Package: 'M-Tech Professional', Stage: 'Build', Health: 'On track', Progress: 55, Owner: ownerOk, Start: d(-20), Due: d(10), Value: 11500, Demo: Y });
  const p2 = seedRow_('projects', { Color: '#db2777', Name: 'Bloom Dental booking system (demo)', ClientID: c2, Service: 'Software & Business Systems', Model: '24-month subscription', Package: 'M-Tech Growth', Stage: 'Design', Health: 'At risk', Progress: 25, Owner: ownerOk, Start: d(-10), Due: d(30), Demo: Y });
  seedRow_('tasks', { ProjectID: p1, Title: 'Gallery page with job photos (demo)', Owner: ownerOk, Due: d(3), Priority: 'Normal', Status: 'In progress', CreatedBy: 'setup', Demo: Y });
  seedRow_('tasks', { ProjectID: p1, Title: 'Client to send logo and service list (demo)', Owner: ownerOk, Due: d(-2), Priority: 'High', Status: 'Waiting', CreatedBy: 'setup', Demo: Y });
  seedRow_('tasks', { ProjectID: p2, Title: 'Booking flow wireframes (demo)', Owner: ownerOk, Due: d(5), Priority: 'High', Status: 'To do', CreatedBy: 'setup', Demo: Y });
  const lines1 = [{ d: 'M-Tech Professional website (demo)', q: 1, p: 11500 }];
  const q1 = seedRow_('quotes', { ClientID: c1, ProjectID: p1, Title: 'Professional website (demo)', Lines: JSON.stringify(lines1), Subtotal: 11500, VatRate: 0, Vat: 0, Total: 11500, Status: 'Accepted', ValidUntil: d(10), CreatedBy: 'setup', Demo: Y });
  seedRow_('quotes', { ClientID: c3, Title: 'Guesthouse website (demo)', Lines: JSON.stringify([{ d: 'M-Tech Professional website (demo)', q: 1, p: 11500 }, { d: 'Online booking integration (demo)', q: 1, p: 3500 }]), Subtotal: 15000, VatRate: 0, Vat: 0, Total: 15000, Status: 'Sent', ValidUntil: d(20), CreatedBy: 'setup', Demo: Y });
  const i1 = seedRow_('invoices', { ClientID: c1, ProjectID: p1, QuoteID: q1, Kind: 'Deposit', Lines: JSON.stringify([{ d: 'Deposit (50%) for ' + q1 + ' (demo)', q: 1, p: 5750 }]), Subtotal: 5750, VatRate: 0, Vat: 0, Total: 5750, Status: 'Sent', Issued: d(-18), Due: d(-11), CreatedBy: 'setup', Demo: Y });
  seedRow_('payments', { InvoiceID: i1, ClientID: c1, Amount: 5750, Date: d(-12), Method: 'EFT', Reference: 'SIZWE-DEP (demo)', Status: 'Verified', RecordedBy: 'setup', VerifiedBy: 'setup', Demo: Y });
  const s1 = seedRow_('subscriptions', { ClientID: c2, ProjectID: p2, Plan: 'M-Tech Growth', Kind: 'Lease-to-own (24 months)', Monthly: 2299, Onboarding: 4500, Start: ymd_(new Date(new Date().getFullYear(), new Date().getMonth() - 1, 1)), TermMonths: 24, BillingDay: 1, Status: 'Active', Demo: Y });
  seedRow_('invoices', { ClientID: c2, ProjectID: p2, SubscriptionID: s1, Kind: 'Onboarding', Lines: JSON.stringify([{ d: 'Onboarding fee: M-Tech Growth (demo)', q: 1, p: 4500 }]), Subtotal: 4500, VatRate: 0, Vat: 0, Total: 4500, Status: 'Sent', Issued: d(-35), Due: d(-28), CreatedBy: 'setup', Demo: Y });
  seedRow_('subscriptions', { ClientID: c1, ProjectID: p1, Plan: 'Basic Care', Kind: 'Care plan', Monthly: 349, Start: d(15), TermMonths: 0, BillingDay: 1, Status: 'Pending', Demo: Y });
  seedRow_('tickets', { ClientID: c1, Subject: 'Update phone number on contact page (demo)', Detail: 'New office number.', Priority: 'Normal', Status: 'Open', Owner: ownerOk, Demo: Y });
  log_(owner || 'setup', 'demo_loaded', 'Demo', 'sample records marked (demo)');
  return 'Demo data loaded. Every record is marked "(demo)". Remove it with M-Tech Admin → Remove demo data.';
}

function removeDemo_() {
  let n = 0;
  ['Payments', 'Invoices', 'Quotes', 'Subscriptions', 'Tickets', 'Tasks', 'Systems', 'Projects', 'Leads', 'Clients'].forEach(tab => {
    const col = TABS[tab].indexOf('Demo');
    withLock_(() => { const sh = sheet_(tab); const rows = sh.getDataRange().getValues(); for (let i = rows.length - 1; i >= 1; i--) if (rows[i][col] === 'yes') { sh.deleteRow(i + 1); n++; } });
  });
  log_(String(prop_('OWNER_EMAIL') || 'setup'), 'demo_removed', 'Demo', n + ' rows');
  return 'Removed ' + n + ' demo records.';
}
