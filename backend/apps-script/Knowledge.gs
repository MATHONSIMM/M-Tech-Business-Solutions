/* Knowledge base: documentation of every system M-Tech has built (loaded by loadCurrentWork_; safe to run again). */
const SYSTEM_DOCS = [
 {
  "Title": "Church Operations Centre (The Blood of Jesus Family Church)",
  "System": "Church Operations Centre",
  "Industry": "Church and non-profit",
  "Version": "1.0.0 (December 2026)",
  "Summary": "A complete church management system: online membership registration, one central member record shared by every ministry, ministry workspaces and dashboards, events and tasks, documents, finances with bank slips (photo proof) and a balance per ministry, reports as charts, an alerts bell and a guided tour per role.\n\nBuilt by M-Tech as a tithe project (our 10%) for The Blood of Jesus Family Church. Stage 1 (the Operations Centre) is live as a demo with invented sample data; stage 2 is the public website once the pastor supplies content.\n\n- Live: https://mathonsimm.github.io/The-Blood-of-Jesus-Family-Church/\n- Sign in: https://mathonsimm.github.io/The-Blood-of-Jesus-Family-Church/portal/login/ (demo role buttons)\n- Code: https://github.com/MATHONSIMM/The-Blood-of-Jesus-Family-Church\n- PC folder: C:\\M-Tech Business Solutions Projects\\The Blood of Jesus Family Church",
  "Modules": "## Membership\n- Public registration form (/register): 5 steps, children added with the parent, ministries and support interests, POPIA consent, honeypot and rate limit.\n- Review queue: duplicate check (name, date of birth, phone, email), then approve (creates the member, child records and family links, adds to ministries), link to an existing member, or decline with a reason.\n- One member record per person; family links; age and age group worked out from date of birth (age groups configurable in Settings, never stored).\n\n## Ministries\n- Workspace per ministry with dashboard: active members, gender, age groups, employment, education, support needed, joining and leaving, leaders, upcoming events.\n- Tap any bar to drill down to exactly those members.\n- Ministry money: balance, money in/out and recent slips (for the chairperson and ministry treasurer).\n\n## Events and tasks\n- Services, conferences and programmes with budgets, tasks, calendar and board views. No attendance (by request).\n\n## Finance\n- Bank slips & funds: every deposit and payment recorded by the person who made it, with the slip photo (mandatory), amount typed twice, full name of who deposited, fund (general church or a ministry), type, reference; notes rejected by the machine go to petty cash. Treasurer verifies against the bank statement, asks a question, or reverses. Duplicate slips are caught.\n- Balance per fund (church and each ministry) from the slips.\n- Expenses and claims: Draft, Submitted, Under review, Approved/Rejected, Paid; nobody approves their own request; optional second approval above a set amount.\n- Collections register, deposit batches with reconciliation, double-entry journal (never edited, only reversed), adjustments, budgets, chart of accounts, trial balance.\n\n## Records, reports and administration\n- Documents in private Google Drive folders, with versions and confidential documents.\n- Reports under Overview, each shown as a chart by default (columns, stacked, line, bars, pie) with a table view and CSV: membership, growth, demographics, ministries, events, money per fund, slips by month, income by category and month, income vs expenses, expenses by category, budget vs actual, trial balance.\n- Users and access, settings, activity log.\n- Bell (bottom left): rings and counts new items per role, each linking to the record.\n- Guided tour per role on first sign-in.",
  "Roles": "- System Administrator (owner): users, settings, membership, ministries, documents. Does NOT see finances; may hand out finance roles (logged and emailed to the finance team).\n- Senior Pastor: everything church-wide including finance overview and approvals.\n- Church Leadership: members, ministries, events, reports; approves expenses; finance read-only.\n- Treasurer: all finance, verifies slips, approves and pays expenses, reconciles, adjustments.\n- Finance Officer: captures income, deposits and slips; pays; cannot approve.\n- Ministry Leader / Chairperson: their own ministries only (members, events, money); requests expenses.\n- Ministry Treasurer: records slips and sees the money of their own ministries.\n- Offering Counter / Deposit Recorder: records the slips they deposit; sees only their own slips.\n- Ministry Assistant, Registration Administrator, Read-only.\n\nRules: everything is enforced on the server. Out-of-scope records answer \"That record no longer exists\" (no IDOR). Finance, sensitive member details and administration require an authenticator app. Children's contact details and pastoral notes are restricted.",
  "Workflows": "## Offering to bank\n1. Offering counted after the service.\n2. Someone deposits it and gets the slip.\n3. They open Bank slips, Record a deposit: date, whose money (church or ministry), type, full name, reference, amount twice, rejected notes if any, photo of the slip.\n4. The slip is saved in Drive under Finance / Bank slips / Money in / yyyy-mm, named date, type, fund, amount, TX number; the books get a balanced entry (rejected notes to petty cash).\n5. The treasurer's bell rings; they check it against the bank statement (Verified) or ask a question (the recorder is emailed and answers, with a new photo if needed).\n\n## Ministry money\nMinistry fundraising is recorded with the ministry as the fund; the chairperson and ministry treasurer see the balance and slips; claims go through Expenses with the ministry selected.\n\n## Membership\nRegistration, review (duplicates), approve/link/decline; the ministry leaders see the new members in their ministries.",
  "DataModel": "Google Sheet, one tab per table:\nUsers, AccessProfiles, Applications, Members, FamilyLinks, Ministries, MinistryMembers, Income, Deposits, BankTransactions, Expenses, Journal, Accounts, Budgets, Events, Tasks, Documents, Settings, Counters, Activity, Sessions, Codes.\n\nIDs: REG-, M-, MIN-, TX-, DEP-, INC-, EXP-, JE-, EV-, T-, DOC-. Sample rows carry Demo = yes and can be removed from the Church Admin menu.",
  "TechStack": "- Front end: ASP.NET Core 8 MVC (ChurchOps/), exported to static pages for GitHub Pages; Operations Centre is one JavaScript app (frontend/ops-app.src.js built to wwwroot/js/ops-app.js).\n- Backend: Google Apps Script web app + Google Sheet + private Google Drive folders. Files: Vendor, Security, Core, Church, Banking, Alerts, Seed, Files (.gs), built into one paste file dist/Church-Backend.gs.\n- Demo mode: with no ApiUrl the same backend runs in the browser (demo-backend.js, localStorage).\n- Design: red #b91c1c / #7f1d1d and gold #d4a017 / #f4be46 from the crest; light and dark mode; installable app; charts are hand-drawn SVG with a colour-blind-checked palette.",
  "Security": "- Passwords hashed with Argon2id + pepper; sessions stored hashed; throttling; authenticator app (TOTP) with recovery codes for privileged roles.\n- Server-side permission matrix and per-record scope; no mass assignment; finance records never deleted (reversals only); approver must differ from requester; slip checker must differ from recorder.\n- Uploads: type allow-list, magic-byte check, 10 MB limit, private Drive folders, views logged.\n- POPIA: consent on registration, privacy notice (draft for the church to approve), sensitive fields restricted, activity log.\n- No secrets in code; Script Properties only.",
  "Deployment": "1. Church Google account: create the Sheet, Extensions > Apps Script, paste dist/Church-Backend.gs, Save.\n2. Run setup, then setupFolders; reload the Sheet for the Church Admin menu.\n3. Deploy > New deployment > Web app, execute as Me, access Anyone; copy the /exec URL.\n4. Put it in appsettings.json Site:ApiUrl; push to main; GitHub Pages workflow publishes.\n5. Later updates: paste, Save, Deploy > Manage deployments > pencil > New version (never a new deployment).\nFull steps: backend/SETUP.md.",
  "Testing": "- API suite (backend/dev/test-api.js against the mock server that runs the real .gs files): 130 checks, 0 failed (12 Dec 2026): roles and scope, registration, duplicates, finance rules, bank slips, funds, reversals, alerts per role, documents, reports.\n- Browser (Playwright): role walk-through 77, workflow click-through 15, bell and tour 8, all passed.\n- Not tested: the real Google runtime (quotas, real Drive and Gmail).",
  "Handover": "Waiting on the church: official documentation; list of ministries and sub-structures with chairpersons and treasurers and which have their own money; access per ministry; the offering workflow (who counts, deposits, how slips reach the treasurer); bank accounts and slip references; original crest file (supplied one has a WPS watermark); Information Officer; content for the public website.\nBefore go-live: connect the Google account, remove sample data, create leaders' accounts.",
  "Reuse": "Good starting point for any church, mosque, NGO, school society or club with members, sub-groups and shared money:\n- Rename ministries to departments, branches, chapters or societies; keep the member record, scope rules and dashboards.\n- Bank slips & funds suits any organisation that collects cash and needs proof per deposit and a balance per sub-group.\n- Effort to adapt: about 2 to 4 weeks (branding, lists, roles, reports), mostly configuration.\n- Repo to copy from: MATHONSIMM/The-Blood-of-Jesus-Family-Church (itself copied from the M-Tech Operations Centre engine).",
  "Effort": "Built over 10 to 12 December 2026 on top of the M-Tech Operations Centre engine. Comparable commercial value: once-off business system (see the pricing catalogue); delivered as a tithe project.",
  "Lessons": "- Ask early how money physically moves (counting, depositing, slips, rejected notes): it shaped the whole finance module.\n- Keep the System Administrator out of the money; it builds trust with finance teams.\n- A demo with clearly marked sample data and role buttons sells the system to a committee better than slides."
 },
 {
  "Title": "KCM Travel & Tours: website, bookings and Operations Centre",
  "System": "KCM Travel & Tours",
  "Industry": "Travel and tourism",
  "Version": "1.7.0",
  "Summary": "Travel website for KCM Travel Tours (Pty) Ltd, Mbombela: tours and destinations, a 5-step booking form with live price in rand, the Kaycee chat assistant, a partner programme (vehicle owners, accommodation, guides, operators) and the KCM Operations Centre for staff.\n\n- Live: https://mathonsimm.github.io/KCMTravel-Tours/\n- Admin: https://mathonsimm.github.io/KCMTravel-Tours/admin/\n- Code: https://github.com/MATHONSIMM/KCMTravel-Tours",
  "Modules": "- Public site: home slideshow, tours with filters, tour detail, destinations, about, contact, privacy (POPIA), booking terms, sitemap.\n- Booking: 5 steps, live price, server recalculates the price, reference number (KCM-2026-000001).\n- Kaycee chat assistant: guided questions, suggests 3 trips with a price estimate, hands over to booking or WhatsApp.\n- Partner programme: registration with photos and ownership documents, review (approve, needs info, reject), partner account page.\n- Operations Centre: workspace, incoming enquiries, tickets with a full lifecycle, tasks and follow-ups, quotations with versions and approval (PDF and email), bookings, payments verified by Finance, completed orders, payouts, ratings, website requests, messages, users and access, activity log.",
  "Roles": "Seven roles enforced on the server: Super Admin, Admin, Management, Finance, Operations, Partner, Customer. Super Admin, Admin, Management and Finance use an authenticator app. Payments are recorded unverified and verified by a different finance person; refunds need a second approver.",
  "Workflows": "Enquiry or booking becomes a ticket; operational, payment and customer-response statuses are separate; assignment and handover notes; quotation versions approved and sent; payment verified; booking confirmed; payout to partner.",
  "DataModel": "Google Sheet \"KCM Travel & Tours – Pilot Database\" with tabs for users, partners, applications, tickets, tasks, quotations, payments, bookings, payouts, ratings, messages, activity.",
  "TechStack": "ASP.NET Core 8 MVC exported to static pages on GitHub Pages; Google Apps Script + Google Sheet + Drive backend (v1.7.0); Pricing.gs generated from the site catalogue; one paste file built by scripts/build_backend.py.",
  "Security": "Argon2id + pepper, hashed sessions, throttling, TOTP for privileged roles, permission matrix, no IDOR, optimistic Version column, formula-injection guard, upload magic-byte checks, audit log. Details in docs/SECURITY-AUDIT.md.",
  "Deployment": "Website live on GitHub Pages. Backend 1.7.0 to be pasted and deployed in Apps Script; then set \"Signed by\" on quotations and remove demo data and the test admin.",
  "Testing": "API and Playwright suites in the repo; user guide PDF with screenshots in docs/KCM-User-Guide.pdf.",
  "Handover": "Open: deploy backend 1.7.0, set \"Signed by\", remove demo data and test admin, rebrand the Operations Centre.",
  "Reuse": "The reference build for any booking or service business (tour operators, transport, events, salons): booking form with server pricing, chat assistant, partner portal and ticket-based back office. This is the base the M-Tech business-system-builder method comes from.",
  "Effort": "Several weeks across November and December 2026.",
  "Lessons": "Keep three separate statuses on a ticket (operations, payment, customer); recalculate prices on the server; Apps Script deployments must be updated with New version, never a new deployment."
 },
 {
  "Title": "WIMVA Projects: website and online shop",
  "System": "WIMVA Projects website",
  "Industry": "Construction and metalwork",
  "Version": "Client review",
  "Summary": "Company website and made-to-order shop for WIMVA Projects (Pty) Ltd, Gauteng: aluminium windows and doors, glass balustrades, furniture and cabinetry, welding, building and renovations, patio rooms.\n\n- Live (client review): https://mathonsimm.github.io/WIMVA-PROJECTS-PTY-LTD/\n- Code: https://github.com/MATHONSIMM/WIMVA-PROJECTS-PTY-LTD",
  "Modules": "- Services menu with service pages, project gallery with filters, patio rooms, about, contact.\n- Shop: search, filters and sorting, cart with running total, \"from\" prices for sized products, checkout to WhatsApp with order numbers, customer sign-in page.\n- Floating WhatsApp button, dark mode, installable app.",
  "Roles": "Public visitors and customers (sign-in page prepared; Firebase to be set up). No staff back office yet.",
  "Workflows": "Customer browses, adds to cart, sends the order request to WhatsApp with an order number; WIMVA confirms price and measurements.",
  "DataModel": "Static site; products and prices in the site data. Orders go to WhatsApp until a backend is built.",
  "TechStack": "ASP.NET Core 8 (WimvaWeb) / static HTML on GitHub Pages; contact form via Formspree (to set up); Firebase for customer sign-in (to set up).",
  "Security": "Static hosting; no personal data stored on the site yet.",
  "Deployment": "GitHub Pages from the repo; client reviews on the Pages link.",
  "Testing": "Visual review on desktop and mobile; client review in progress.",
  "Handover": "Open: confirm real prices with Wilfred, confirm contact numbers and name, add held-back photos, set up Firebase and Formspree, build the backend for orders and enquiries.",
  "Reuse": "Template for trade and manufacturing businesses that sell made-to-measure products: gallery plus quote-style shop with WhatsApp checkout.",
  "Effort": "About two weeks (November to December 2026).",
  "Lessons": "Display \"from\" prices until the client confirms; WhatsApp checkout gets a small business selling before payments are integrated."
 },
 {
  "Title": "M-Tech Business Solutions website",
  "System": "M-Tech website",
  "Industry": "Technology and business solutions",
  "Version": "Live",
  "Summary": "Our own public website: services and solutions with inside pages and mega menus, portfolio, pricing (once-off, 24-month subscriptions, care plans), insights, terms and policies, brochure PDF, M-Tech Assist website request flow, \"Proudly trusted by\" client logos, installable app.\n\n- Live: https://mathonsimm.github.io/M-Tech-Business-Solutions/\n- Code: https://github.com/MATHONSIMM/M-Tech-Business-Solutions",
  "Modules": "Home, services, industries, solutions, portfolio (KCM, WIMVA, church, M-Tech Operations Centre), pricing engine, insights articles, contact with POPIA consent, careers, online quotation acceptance page, client portal link.",
  "Roles": "Public visitors; staff go to the Operations Centre.",
  "Workflows": "Visitor requests a website or quote (M-Tech Assist), the request lands in the Operations Centre, becomes a lead, quotation, accepted online, project and invoice.",
  "DataModel": "Content in MTechBS/Data/Content.cs (services, industries, portfolio, pricing, articles); image sizes in Data/PhotoInfo.cs.",
  "TechStack": "ASP.NET Core 8 MVC exported to static pages (scripts/export_static.py), GitHub Pages workflow, CSP headers, self-hosted fonts, WebP images.",
  "Security": "No secrets in code, CSP, anti-forgery, honeypot, rate limits, POPIA consent.",
  "Deployment": "Push to main; the Pages workflow builds, exports and deploys in about a minute.",
  "Testing": "Playwright screen checks; site audit (SEO, performance, accessibility).",
  "Handover": "Open: real phone and WhatsApp numbers, higher-resolution photos, registration name and number in the terms, attorney review of the terms.",
  "Reuse": "The structure (services, industries, portfolio, pricing engine, request flow) suits any agency or consultancy site.",
  "Effort": "Ongoing since November 2026.",
  "Lessons": "Show real work in the portfolio as soon as it exists; client logos and live links build trust faster than copy."
 },
 {
  "Title": "M-Tech Operations Centre",
  "System": "M-Tech Operations Centre",
  "Industry": "Technology and business solutions",
  "Version": "2.1.0",
  "Summary": "The back office we run M-Tech on: website requests, leads, clients, projects and tasks, systems with live status checks, support tickets, quotations accepted online, invoices, payments, 24-month subscriptions and care plans, reports, team and access, client portal, project files in Google Drive, and this knowledge base of system documentation.\n\n- Live: https://mathonsimm.github.io/M-Tech-Business-Solutions/portal/",
  "Modules": "Dashboard; requests (M-Tech Assist); leads with funnel; clients with colours; projects with stages, timeline and calendar; tasks with board; systems with status checks and deployments; System docs (knowledge base); support; quotations with builder and online acceptance; invoices and payments; subscriptions; client portal (projects, files, quotes, invoices, support) shared by link; project files and image previews in Drive; reports; team and access profiles; activity log; settings.",
  "Roles": "Access profiles (roles) with a server-side permission catalogue; a person can hold several; MFA for privileged access.",
  "Workflows": "Request, lead, quotation, online acceptance, project set up automatically (Drive folder, tasks), invoice, payment, system recorded and monitored, support; every finished system is documented in System docs for reuse.",
  "DataModel": "Google Sheet 16jvNrt0y9DktxTyltYN8sIH_VsEwqnyk3j2mNteJHcU: Requests, Leads, Clients, Projects, Tasks, Systems, SystemDocs, Tickets, Quotes, Invoices, Payments, Subscriptions, Files, Users, AccessProfiles, Settings, Counters, Activity, Sessions, Codes.",
  "TechStack": "Google Apps Script + Sheet + Drive; front end in the M-Tech site (frontend/ops-app.src.js); one paste file dist/MTech-Backend.gs; browser demo backend.",
  "Security": "Argon2id, hashed sessions, TOTP, permission catalogue, scoped records, encrypted secrets, client portal links that expire and can be switched off.",
  "Deployment": "Paste MTech-Backend.gs, Save, run setup (adds new tabs such as SystemDocs), Deploy > Manage deployments > pencil > New version. Live exec URL ends in sjn_r.",
  "Testing": "API suite 158 checks plus screen tests (files, calendar, portal, colours, boards, requests, acceptance, profiles).",
  "Handover": "Internal system. Open: Monday summary email (waiting on hosting and own email address), staff accounts.",
  "Reuse": "The engine behind the church system and future client back offices: entities, permissions, boards, calendar, files, portal and demo mode are generic.",
  "Effort": "Ongoing since December 2026.",
  "Lessons": "Build each client system from this engine; document every system here when it ships so the next quote and build start from what we already have."
 }
];

function loadSystemDocs_() {
  const owner = String(prop_('OWNER_EMAIL') || '').toLowerCase();
  let n = 0;
  SYSTEM_DOCS.forEach(d => {
    if (findByName_('SystemDocs', 'Title', d.Title)) return;
    const sys = findByName_('Systems', 'Name', d.System);
    const data = Object.assign({}, d, { SystemID: sys ? sys.SystemID : '', UpdatedBy: owner || 'setup' }); delete data.System;
    seedRow_('systemDocs', data); n++;
  });
  return n;
}
