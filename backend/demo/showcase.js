/* Showcase workspaces for client demos (bundled only into wwwroot/js/demo-backend.js, never into the live backend).
   Each pack shows the Operations Centre running a different kind of business. Every record is sample data and is
   labelled "(demo)". Nothing here is a real person, company or amount. */

var SHOWCASE_PACKS = {
  construction: {
    label: 'Construction and trades', company: 'Ndlovu Builders', target: 450000,
    services: ['Renovations', 'New builds', 'Bathrooms and kitchens', 'Roofing', 'Paving and boundary walls', 'Maintenance contracts', 'Other'],
    clients: [['Mokoena family', 'Residential', 'Thabo Mokoena'], ['Greenstone Estate HOA', 'Property management', 'Sarah Botha'], ['Sunrise Primary School', 'Education', 'Mr P. Dlamini'], ['Khumalo Dental Rooms', 'Healthcare', 'Dr L. Khumalo'], ['Vusi Naidoo', 'Residential', 'Vusi Naidoo']],
    leads: [['Zanele Mthembu', '', 'Bathrooms and kitchens', 'Website', 'New', 85000, 'Full bathroom renovation, walk-in shower.'], ['Pieter van Wyk', 'Van Wyk Storage', 'New builds', 'Referral', 'Discovery call', 1200000, 'Warehouse extension, 600 m².'],
      ['Greenstone Estate HOA', 'Greenstone Estate HOA', 'Paving and boundary walls', 'Phone call', 'Proposal sent', 240000, 'Repave the main entrance and visitor parking.'], ['Lindiwe Zulu', '', 'Roofing', 'Social media', 'Lost', 38000, 'Roof leak repair.']],
    requests: [['Sipho Ntuli', 'Ntuli Guesthouse', 'Kitchen renovation', 'Once-off', 165000, 'WhatsApp', 'Wants a quote before the holidays.'], ['Ayanda Moyo', '', 'Boundary wall (30 m)', 'Once-off', 72000, 'Email', '']],
    projects: [['Mokoena kitchen and bathroom', 0, 'Bathrooms and kitchens', 'Build', 'On track', -25, 20, 186000, ['Site measure and design sign-off', 'Demolition and plumbing first fix', 'Tiling and waterproofing', 'Cabinets and fittings', 'Final inspection and handover']],
      ['Sunrise School classroom block', 2, 'New builds', 'Build', 'At risk', -60, 45, 980000, ['Foundations', 'Brickwork to roof height', 'Roof trusses and sheeting', 'Electrical and plumbing', 'Plaster, paint and floors', 'Occupation certificate']],
      ['Khumalo Dental reception refit', 3, 'Renovations', 'Design', 'On track', -5, 35, 145000, ['Concept layout', 'Client approval', 'Order joinery', 'Install']]],
    quotes: [[0, 'Kitchen and bathroom renovation', [['Demolition and rubble removal', 1, 14000], ['Plumbing and electrical', 1, 38000], ['Tiling (48 m²)', 48, 650], ['Kitchen cabinets and tops', 1, 72000], ['Bathroom fittings', 1, 30800]], 'Accepted'],
      [1, 'Entrance and visitor parking paving', [['Excavation and base layers', 1, 62000], ['Interlocking pavers (520 m²)', 520, 310], ['Kerbing and drainage', 1, 16800]], 'Sent'], [4, 'Roof re-sheeting', [['IBR sheeting and labour', 1, 54000]], 'Draft']],
    subs: [[1, 'Estate maintenance contract', 8500]], tickets: [[0, 'Grout cracking in shower', 'Normal'], [2, 'Gutter leaking at block B', 'High']],
    systemName: 'Ndlovu Builders website and quotation system',
  },
  salon: {
    label: 'Salon, beauty and wellness', company: 'Glow Studio', target: 120000,
    services: ['Hair', 'Nails', 'Skin and facials', 'Massage', 'Bridal packages', 'Memberships', 'Other'],
    clients: [['Nomsa Dube', 'Member', 'Nomsa Dube'], ['Kelly Adams', 'Member', 'Kelly Adams'], ['Bright Events', 'Corporate', 'Refilwe Sithole'], ['Amahle Cele', 'Bridal', 'Amahle Cele'], ['Fatima Ismail', 'Walk-in', 'Fatima Ismail']],
    leads: [['Lerato Mokoena', '', 'Bridal packages', 'Website', 'New', 9500, 'Bridal party of 6 in March.'], ['Bright Events', 'Bright Events', 'Memberships', 'Referral', 'Proposal sent', 24000, 'Staff wellness days, monthly.'],
      ['Thando Khoza', '', 'Skin and facials', 'Social media', 'Contacted', 1800, 'Asking about a facial course.'], ['Megan Smith', '', 'Nails', 'Walk-in', 'Won', 650, 'Gel set booked.']],
    requests: [['Amahle Cele', '', 'Bridal package for 6', 'Once-off', 9500, 'WhatsApp', 'Trial run in February.'], ['Zinhle Mabaso', '', 'Glow membership', 'Subscription', 899, 'Email', '']],
    projects: [['Amahle Cele wedding (bridal party of 6)', 3, 'Bridal packages', 'Design', 'On track', -10, 40, 9500, ['Consultation and look board', 'Trial hair and make-up', 'Confirm timings with planner', 'Wedding day']],
      ['Bright Events wellness day', 2, 'Massage', 'Build', 'On track', -3, 9, 12000, ['Confirm staff list', 'Pack mobile kit', 'Wellness day on site']],
      ['Glow Studio December promotion', -1, 'Other', 'Launch', 'At risk', -14, 3, 0, ['Design social posts', 'Schedule WhatsApp broadcast', 'Train front desk']]],
    quotes: [[3, 'Bridal package: bride and 5 bridesmaids', [['Bridal hair and make-up', 1, 2800], ['Bridesmaid hair and make-up', 5, 1100], ['Trial session', 1, 1200]], 'Accepted'],
      [2, 'Monthly staff wellness day', [['Chair massages (20 staff)', 20, 450], ['Mini manicures (20 staff)', 20, 150]], 'Sent'], [4, 'Skin treatment course', [['Facial course (6 sessions)', 1, 4200]], 'Draft']],
    subs: [[0, 'Glow membership', 899], [1, 'Glow membership', 899]], tickets: [[1, 'Reschedule Saturday booking', 'Normal']],
    systemName: 'Glow Studio booking website',
  },
  travel: {
    label: 'Travel and tours', company: 'Kruger Trails Tours', target: 300000,
    services: ['Safari tours', 'Day trips', 'Airport transfers', 'Corporate travel', 'Group packages', 'Other'],
    clients: [['Müller family (Germany)', 'International', 'Hans Müller'], ['Ubuntu Corporate', 'Corporate', 'Precious Nkuna'], ['St Mark\'s College', 'Education', 'Mrs J. Peters'], ['The Okafor party', 'International', 'Chidi Okafor'], ['Lowveld Weddings', 'Events', 'Anel Coetzee']],
    leads: [['Emma Wilson', '', 'Safari tours', 'Website', 'New', 68000, '4-day Kruger safari for 2 in April.'], ['Ubuntu Corporate', 'Ubuntu Corporate', 'Corporate travel', 'Referral', 'Discovery call', 145000, 'Team retreat for 30.'],
      ['St Mark\'s College', 'St Mark\'s College', 'Group packages', 'Email', 'Proposal sent', 96000, 'Grade 10 geography tour.'], ['Liam O\'Brien', '', 'Airport transfers', 'WhatsApp', 'Won', 3200, 'OR Tambo to Hazyview.']],
    requests: [['Emma Wilson', '', '4-day Kruger safari (2 guests)', 'Once-off', 68000, 'Email', 'Prefers a private vehicle.'], ['Chidi Okafor', 'The Okafor party', 'Panorama Route day trip (8)', 'Once-off', 19200, 'WhatsApp', '']],
    projects: [['Müller family 5-day safari', 0, 'Safari tours', 'Build', 'On track', -20, 12, 112000, ['Confirm lodges', 'Book park entry and permits', 'Assign guide and vehicle', 'Send itinerary', 'Airport pick-up']],
      ['Ubuntu Corporate retreat', 1, 'Corporate travel', 'Design', 'On track', -7, 50, 145000, ['Venue options', 'Activities plan', 'Transport for 30', 'Final rooming list']],
      ['St Mark\'s geography tour', 2, 'Group packages', 'Discovery', 'At risk', -2, 25, 96000, ['Risk assessment', 'Parent consent forms', 'Bus and guides', 'Accommodation']]],
    quotes: [[0, '5-day private safari for 4', [['Lodge (4 nights, 2 rooms)', 4, 18500], ['Private guide and vehicle', 5, 4200], ['Park fees', 4, 1450]], 'Accepted'],
      [2, 'Geography tour for 40 learners', [['Coach transport', 1, 32000], ['Accommodation (2 nights)', 80, 650], ['Guided activities', 40, 300]], 'Sent'], [3, 'Panorama Route day trip', [['Day trip per person', 8, 2400]], 'Draft']],
    subs: [[1, 'Corporate travel desk', 6500]], tickets: [[0, 'Change pick-up time', 'Normal']],
    systemName: 'Kruger Trails booking website',
  },
  retail: {
    label: 'Retail and online shop', company: 'Mzansi Threads', target: 250000,
    services: ['Online orders', 'Corporate uniforms', 'Wholesale', 'Custom printing', 'Returns', 'Other'],
    clients: [['Thabiso Mokoena', 'Online customer', 'Thabiso Mokoena'], ['Soweto FC Juniors', 'Sports club', 'Coach Bheki'], ['Fresh Market Group', 'Corporate', 'Nadia Pillay'], ['Kasi Kicks Store', 'Wholesale', 'Lwazi Ndaba'], ['Jessica Brown', 'Online customer', 'Jessica Brown']],
    leads: [['Fresh Market Group', 'Fresh Market Group', 'Corporate uniforms', 'Website', 'Proposal sent', 186000, 'Uniforms for 12 stores.'], ['Kasi Kicks Store', 'Kasi Kicks Store', 'Wholesale', 'Walk-in', 'Discovery call', 54000, 'Wholesale hoodies.'],
      ['Soweto FC Juniors', 'Soweto FC Juniors', 'Custom printing', 'WhatsApp', 'Won', 28000, 'Kits for 3 teams.'], ['Mpho Radebe', '', 'Online orders', 'Social media', 'New', 1200, 'Asking about bulk discount.']],
    requests: [['Nadia Pillay', 'Fresh Market Group', 'Corporate uniforms (12 stores)', 'Once-off', 186000, 'Email', 'Needs samples first.'], ['Bheki Mahlangu', 'Soweto FC Juniors', 'Team kits (45)', 'Once-off', 28000, 'WhatsApp', '']],
    projects: [['Soweto FC Juniors kits', 1, 'Custom printing', 'Build', 'On track', -12, 8, 28000, ['Artwork approval', 'Order blanks', 'Print and number', 'Delivery']],
      ['Fresh Market uniform roll-out', 2, 'Corporate uniforms', 'Design', 'On track', -6, 40, 186000, ['Samples', 'Size runs per store', 'Production', 'Deliver to 12 stores']],
      ['Summer collection launch', -1, 'Online orders', 'Testing', 'At risk', -30, 4, 0, ['Product photos', 'Upload to shop', 'Launch email', 'Instagram campaign']]],
    quotes: [[1, 'Team kits for 3 teams', [['Printed jerseys', 45, 380], ['Shorts', 45, 160], ['Numbers and names', 45, 80]], 'Accepted'],
      [2, 'Corporate uniforms: 12 stores', [['Golf shirts', 240, 420], ['Aprons', 240, 180], ['Embroidery', 480, 87.5]], 'Sent'], [3, 'Wholesale hoodies', [['Hoodies (bulk)', 180, 300]], 'Draft']],
    subs: [[3, 'Wholesale account', 0]], tickets: [[0, 'Order arrived in the wrong size', 'High'], [4, 'Track my order', 'Normal']],
    systemName: 'Mzansi Threads online shop',
  },
};

function loadShowcase_(key) {
  const P = SHOWCASE_PACKS[key];
  if (!P) return;
  const Y = 'yes', dm = s => s ? s + ' (demo)' : '';
  const owner = String(prop_('OWNER_EMAIL') || '').toLowerCase();
  const d = n => ymd_(new Date(Date.now() + n * 86400000));
  const iso = n => new Date(Date.now() + n * 86400000);
  // the business's own words in the menus
  SERVICES.length = 0; P.services.forEach(s => SERVICES.push(s));
  withLock_(() => {
    const sh = sheet_('Settings');
    [['company_name', dm(P.company)], ['company_email', 'hello@example.com'], ['company_phone', '000 000 0000'], ['monthly_target', String(P.target)], ['document_footer', 'Sample document for a demonstration. Not a real quotation or invoice.']]
      .forEach(x => sh.appendRow([x[0], x[1], new Date(), 'demo']));
  });
  SETTINGS_CACHE_ = null;
  const C = P.clients.map((c, i) => seedRow_('clients', { Name: dm(c[0]), Industry: c[1], ContactPerson: dm(c[2]), Email: 'client' + (i + 1) + '@example.com', Phone: "'0" + (71 + i) + ' 555 01' + (10 + i), Status: 'Active', Owner: owner, Demo: Y }));
  const L = P.leads.map((l, i) => seedRow_('leads', { Name: dm(l[0]), Company: dm(l[1]), Email: 'lead' + (i + 1) + '@example.com', Service: l[2], Source: l[3], Stage: l[4], Value: l[5], Message: l[6], Owner: owner,
    NextAction: l[4] === 'Won' || l[4] === 'Lost' ? '' : 'Follow up', NextDate: l[4] === 'Won' || l[4] === 'Lost' ? '' : d(i - 1), LostReason: l[4] === 'Lost' ? 'Went with another supplier' : '', Demo: Y }));
  const Pj = P.projects.map((p, i) => {
    const n0 = p[8].length, done0 = p[3] === 'Testing' || p[3] === 'Launch' ? n0 - 1 : p[3] === 'Build' ? Math.ceil(n0 / 2) : p[3] === 'Design' ? 1 : 0;
    const id = seedRow_('projects', { Color: ['#2563eb', '#db2777', '#0d9488', '#ea580c', '#7c3aed', '#65a30d'][i % 6], Progress: Math.round(done0 / n0 * 100), Name: dm(p[0]), ClientID: p[1] >= 0 ? C[p[1]] : '', Service: p[2], Model: 'Once-off', Package: p[2], Stage: p[3], Health: p[4], Start: d(p[5]), Due: d(p[6]), Value: p[7] || '', Owner: owner, Demo: Y });
    const n = p[8].length, done = p[3] === 'Testing' || p[3] === 'Launch' ? n - 1 : p[3] === 'Build' ? Math.ceil(n / 2) : p[3] === 'Design' ? 1 : 0;
    p[8].forEach((t, k) => seedRow_('tasks', { ProjectID: id, Title: t, Owner: owner, Due: d(p[5] + Math.round((p[6] - p[5]) * (k + 1) / n)), Priority: k === done ? 'High' : 'Normal', Status: k < done ? 'Done' : k === done ? 'In progress' : 'To do', Completed: k < done ? iso(p[5] + k * 3) : '', CreatedBy: 'demo', Demo: Y }));
    return id;
  });
  const Q = P.quotes.map((q, i) => {
    const lines = q[2].map(x => ({ d: x[0], q: x[1], p: x[2] }));
    const sub = lines.reduce((a, x) => a + x.q * x.p, 0);
    return seedRow_('quotes', { ClientID: C[q[0]], ProjectID: q[3] === 'Accepted' ? Pj[0] : '', Title: dm(q[1]), Lines: JSON.stringify(lines), Subtotal: sub, VatRate: 0, Vat: 0, Total: sub, Status: q[3], ValidUntil: d(20 - i * 5), Option: 'Once-off',
      AcceptedBy: q[3] === 'Accepted' ? dm(P.clients[q[0]][2]) : '', AcceptedAt: q[3] === 'Accepted' ? iso(-20) : '', CreatedBy: 'demo', Demo: Y });
  });
  // earlier website requests first, so the inbox shows the newest at the top
  [-5, -4, -3, -2, -1].forEach((m, k) => seedRow_('requests', { Channel: k % 2 ? 'WhatsApp' : 'Email', Name: 'Past enquiry ' + (k + 1) + ' (demo)', Package: P.services[k % (P.services.length - 1)], Option: 'Once-off',
    OnceOff: Math.round(P.requests[k % P.requests.length][4] * (0.6 + k * 0.15) / 50) * 50, Status: k % 3 ? 'Accepted' : 'Declined', Created: new Date(new Date().getFullYear(), new Date().getMonth() + m, 9), Demo: Y }));
  P.requests.forEach((r, i) => seedRow_('requests', { Channel: r[5], Name: dm(r[0]), Company: dm(r[1]), Email: r[5] === 'WhatsApp' ? '' : 'request' + (i + 1) + '@example.com', Phone: "'082 555 02" + (10 + i), Industry: P.label, Package: r[2], Option: r[3],
    OnceOff: r[3] === 'Once-off' ? r[4] : '', Monthly: r[3] === 'Subscription' ? r[4] : '', Message: r[6], Status: i ? 'New' : 'In discussion', Owner: i ? '' : owner, NextAction: 'Send the quotation', NextDate: d(i), Demo: Y }));
  // money: deposit paid on the accepted job, one invoice overdue, one subscription
  const acc = P.quotes.findIndex(q => q[3] === 'Accepted'), accTotal = P.quotes[acc][2].reduce((a, x) => a + x[1] * x[2], 0);
  const inv1 = seedRow_('invoices', { ClientID: C[P.quotes[acc][0]], ProjectID: Pj[0], QuoteID: Q[acc], Kind: 'Deposit', Lines: JSON.stringify([{ d: 'Deposit (50%) (demo)', q: 1, p: accTotal / 2 }]), Subtotal: accTotal / 2, VatRate: 0, Vat: 0, Total: accTotal / 2, Status: 'Sent', Issued: d(-20), Due: d(-13), CreatedBy: 'demo', Demo: Y });
  seedRow_('payments', { InvoiceID: inv1, ClientID: C[P.quotes[acc][0]], Amount: accTotal / 2, Date: d(-15), Method: 'EFT', Reference: 'DEP-001 (demo)', Status: 'Verified', RecordedBy: 'demo', VerifiedBy: 'demo', Demo: Y });
  const big = Math.round(P.target * 0.35);
  const inv2 = seedRow_('invoices', { ClientID: C[1], ProjectID: Pj[1] || '', Kind: 'Milestone', Lines: JSON.stringify([{ d: 'Progress payment (demo)', q: 1, p: big }]), Subtotal: big, VatRate: 0, Vat: 0, Total: big, Status: 'Sent', Issued: d(-4), Due: d(3), CreatedBy: 'demo', Demo: Y });
  seedRow_('payments', { InvoiceID: inv2, ClientID: C[1], Amount: Math.round(big * 0.6), Date: d(-1), Method: 'EFT', Reference: 'PRG-002 (demo)', Status: 'Recorded', RecordedBy: 'demo', Demo: Y });
  seedRow_('invoices', { ClientID: C[2], Kind: 'Once-off', Lines: JSON.stringify([{ d: 'Completed work (demo)', q: 1, p: Math.round(P.target * 0.08) }]), Subtotal: Math.round(P.target * 0.08), VatRate: 0, Vat: 0, Total: Math.round(P.target * 0.08), Status: 'Sent', Issued: d(-30), Due: d(-16), CreatedBy: 'demo', Demo: Y });
  // past months so the charts have a story
  [-5, -4, -3, -2, -1].forEach((m, k) => {
    const when = new Date(new Date().getFullYear(), new Date().getMonth() + m, 12), amt = Math.round(P.target * (0.55 + k * 0.09));
    const iv = seedRow_('invoices', { ClientID: C[k % C.length], Kind: 'Once-off', Lines: JSON.stringify([{ d: 'Monthly work (demo)', q: 1, p: amt }]), Subtotal: amt, VatRate: 0, Vat: 0, Total: amt, Status: 'Sent', Issued: ymd_(when), Due: ymd_(new Date(when.getTime() + 7 * 86400000)), CreatedBy: 'demo', Demo: Y });
    seedRow_('payments', { InvoiceID: iv, ClientID: C[k % C.length], Amount: amt, Date: ymd_(new Date(when.getTime() + 5 * 86400000)), Method: 'EFT', Reference: 'PAST-' + (k + 1) + ' (demo)', Status: 'Verified', RecordedBy: 'demo', VerifiedBy: 'demo', Demo: Y });
  });
  P.subs.forEach(s => { if (s[2]) seedRow_('subscriptions', { ClientID: C[s[0]], Plan: 'Custom', Kind: 'Hosting', Monthly: s[2], Start: ymd_(new Date(new Date().getFullYear(), new Date().getMonth() - 2, 1)), TermMonths: 0, BillingDay: 1, Status: 'Active', Notes: dm(s[1]), Demo: Y }); });
  P.tickets.forEach(t => seedRow_('tickets', { ClientID: C[t[0]], Subject: dm(t[1]), Detail: 'Logged by the client (sample).', Priority: t[2], Status: 'Open', Owner: owner, Demo: Y }));
  seedRow_('systems', { Name: dm(P.systemName), ClientID: '', Type: 'Website + business system', Status: 'Live', Version: '1.0', LiveUrl: 'https://example.com/', Hosting: 'Managed by M-Tech', Health: 'Up', LastChecked: new Date(), Demo: Y });
  log_('demo', 'showcase_loaded', key, P.label);
}

/* Extra sample activity for the M-Tech (agency) demo, so the dashboard and inbox have something to show. */
function loadAgencyExtras_() {
  const Y = 'yes', d = n => ymd_(new Date(Date.now() + n * 86400000));
  const owner = String(prop_('OWNER_EMAIL') || '').toLowerCase();
  withLock_(() => sheet_('Settings').appendRow(['monthly_target', '60000', new Date(), 'demo']));
  SETTINGS_CACHE_ = null;
  const clients = readTable_('Clients').filter(c => c.Demo === 'yes');
  [-5, -4, -3, -2, -1].forEach((m, k) => {
    const when = new Date(new Date().getFullYear(), new Date().getMonth() + m, 10), amt = [11500, 6500, 18500, 14800, 23000][k];
    seedRow_('requests', { Channel: k % 2 ? 'WhatsApp' : 'Email', Name: 'Past enquiry ' + (k + 1) + ' (demo)', Package: ['M-Tech Professional', 'M-Tech Starter', 'M-Tech Premium', 'M-Tech Professional', 'M-Tech Custom Solutions'][k], Option: k % 2 ? 'Subscription' : 'Once-off', OnceOff: amt, Monthly: k % 2 ? 1299 : '', Status: k % 3 ? 'Accepted' : 'Declined', Created: when, Demo: Y });
    const c = clients[k % clients.length];
    if (!c) return;
    const iv = seedRow_('invoices', { ClientID: c.ClientID, Kind: 'Deposit', Lines: JSON.stringify([{ d: 'Deposit (50%) (demo)', q: 1, p: amt / 2 }]), Subtotal: amt / 2, VatRate: 0, Vat: 0, Total: amt / 2, Status: 'Sent', Issued: ymd_(when), Due: ymd_(new Date(when.getTime() + 7 * 86400000)), CreatedBy: 'demo', Demo: Y });
    seedRow_('payments', { InvoiceID: iv, ClientID: c.ClientID, Amount: amt / 2, Date: ymd_(new Date(when.getTime() + 4 * 86400000)), Method: 'EFT', Reference: 'DEP-' + (k + 1) + ' (demo)', Status: 'Verified', RecordedBy: 'demo', VerifiedBy: 'demo', Demo: Y });
  });
  seedRow_('requests', { Channel: 'WhatsApp', Name: 'Sipho Ntuli (demo)', Company: 'Ntuli Guesthouse (demo)', Phone: "'082 555 0301", Industry: 'travel', Package: 'M-Tech Professional', Option: 'Subscription', OnceOff: 16000, Monthly: 1299, Upfront: 7000,
    Spec: JSON.stringify({ need: 'new', industry: 'travel', pages: 8, design: 'custom', features: ['booking', 'gallery'], timeline: 'flexible', notes: '' }), Status: 'In discussion', Owner: owner, NextAction: 'Send revised quote', NextDate: d(0), Demo: Y });
  seedRow_('requests', { Channel: 'Email', Name: 'Ayanda Khumalo (demo)', Company: 'Khumalo Plumbing (demo)', Email: 'ayanda@example.com', Industry: 'construction', Package: 'M-Tech Starter', Option: 'Once-off', OnceOff: 6500, Monthly: 699, Upfront: 1500,
    Spec: JSON.stringify({ need: 'new', industry: 'construction', pages: 5, design: 'simple', features: ['quoteForm'], timeline: 'asap', notes: 'Wants to go live this month.' }), Message: 'Wants to go live this month.', Status: 'New', NextAction: 'Confirm the quotation with the client', NextDate: d(1), Demo: Y });
  if (clients[0]) { const iv = seedRow_('invoices', { ClientID: clients[0].ClientID, Kind: 'Milestone', Lines: JSON.stringify([{ d: 'Milestone (30%) (demo)', q: 1, p: 3450 }]), Subtotal: 3450, VatRate: 0, Vat: 0, Total: 3450, Status: 'Sent', Issued: d(-6), Due: d(1), CreatedBy: 'demo', Demo: Y });
    seedRow_('payments', { InvoiceID: iv, ClientID: clients[0].ClientID, Amount: 3450, Date: d(-2), Method: 'EFT', Reference: 'MS-30 (demo)', Status: 'Verified', RecordedBy: 'demo', VerifiedBy: 'demo', Demo: Y }); }
}
