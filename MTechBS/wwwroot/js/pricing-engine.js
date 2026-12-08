/* M-Tech pricing engine (copied from backend/apps-script/Pricing.gs by scripts/build_backend.py, do not edit here). */
/**
 * M-Tech pricing engine: client specifications → recommended package, once-off price and monthly option.
 * Pure JavaScript with no Google services, so the same file runs in Apps Script (authoritative, used for
 * every quotation that is saved or emailed) and in the browser (instant answers in the website assistant
 * and the staff quote builder). scripts/build_backend.py copies it to wwwroot/js/pricing-engine.js.
 *
 * Prices come from "M-Tech Business Solutions Pricing & Packages" (Dec 2026); add-on ranges from the
 * Commercial & Pricing Framework. Estimates exclude VAT. The final price is always confirmed in a
 * written proposal. Change prices here, in PRICE_BOOK, and nowhere else.
 */

var PRICE_BOOK = {
  version: '2026-12',
  order: ['starter', 'professional', 'premium', 'custom'],
  tiers: {
    starter: { name: 'M-Tech Starter', price: 6500, from: false, pages: 5, plan: 'M-Tech Launch', monthly: 699, onboarding: 1500, care: 'Basic Care', careMonthly: 349,
      blurb: 'A professional website for a credible online presence: up to 5 pages, WhatsApp and contact form, basic SEO.' },
    professional: { name: 'M-Tech Professional', price: 11500, from: false, pages: 10, plan: 'M-Tech Business', monthly: 1299, onboarding: 2500, care: 'Professional Care', careMonthly: 699,
      blurb: 'A stronger website that brings in enquiries: up to 10 pages, custom design, quote-request forms, portfolio and analytics.' },
    premium: { name: 'M-Tech Premium', price: 18500, from: false, pages: 15, plan: 'M-Tech Growth', monthly: 2299, onboarding: 4500, care: 'Business Care', careMonthly: 1199,
      blurb: 'A distinctive, polished site: up to 15 pages, premium design, interactive sections and a booking or quotation request interface.' },
    custom: { name: 'M-Tech Custom Solutions', price: 25000, from: true, pages: 99, plan: 'M-Tech Enterprise', monthly: 3999, onboarding: null, care: 'Advanced Systems Care', careMonthly: 1999,
      blurb: 'A tailored website or business system with specialised features and integrations, scoped after a discovery call.' },
  },
  /** Once-off add-ons: [low, high] from the framework; estimates use the middle, rounded to R500. */
  addons: {
    booking: { name: 'Online booking integration', range: [2500, 6000] },
    payments: { name: 'Payment gateway integration (online payments)', range: [2500, 5000] },
    portal: { name: 'Customer portal (client sign-in)', range: [5000, 12000] },
    admin: { name: 'Admin portal with lead tracking and dashboard', range: [6000, 15000] },
    reporting: { name: 'Advanced reporting dashboard', range: [6000, 15000] },
    chatbot: { name: 'AI chatbot integration', range: [5000, 12000] },
    waAuto: { name: 'WhatsApp automation', range: [4000, 10000] },
    quoteSystem: { name: 'Advanced quotation system', range: [4000, 8000] },
    email: { name: 'Business email set-up', range: [500, 1000] },
  },
  /** Features a monthly plan already includes (no extra once-off charge on a subscription). */
  planIncludes: {
    'M-Tech Launch': [],
    'M-Tech Business': ['quoteForm'],
    'M-Tech Growth': ['quoteForm', 'admin', 'reporting', 'booking'],
    'M-Tech Enterprise': ['quoteForm', 'admin', 'reporting', 'booking', 'portal', 'integrations', 'payments', 'quoteSystem'],
  },
  termMonths: 24,
  schedule: [['Deposit to book and start', 50], ['At the agreed development milestone', 30], ['Before final handover', 20]],
};

/** What the questions and the free-text reader understand. Labels are shown to clients and staff. */
var SPEC_OPTIONS = {
  need: [['new', 'A new website'], ['redesign', 'Redo my current website'], ['web+system', 'Website and a business system'], ['system', 'A business system only'], ['unsure', 'Not sure yet']],
  pages: [[5, 'Up to 5 pages'], [10, '6 to 10 pages'], [15, '11 to 15 pages'], [20, 'More than 15 pages']],
  design: [['simple', 'Simple and clean'], ['custom', 'Custom, matched to my brand'], ['premium', 'Premium, stand-out design']],
  features: [['quoteForm', 'Quote or enquiry forms'], ['gallery', 'Gallery or portfolio'], ['booking', 'Online bookings'], ['shop', 'Sell online (shop and payments)'],
    ['portal', 'Customer sign-in area'], ['admin', 'Staff admin, lead tracking and dashboard'], ['reporting', 'Reports and dashboards'], ['chatbot', 'AI chatbot'],
    ['waAuto', 'WhatsApp automation'], ['quoteSystem', 'Quotation system for my staff'], ['integrations', 'Connect to other software'], ['email', 'Business email addresses'], ['blog', 'News or blog']],
  timeline: [['asap', 'As soon as possible'], ['1-2m', 'In the next 1 to 2 months'], ['flexible', 'Flexible']],
};

function round500_(n) { return Math.round(n / 500) * 500; }
function tierIndex_(t) { return PRICE_BOOK.order.indexOf(t); }
function maxTier_(a, b) { return tierIndex_(b) > tierIndex_(a) ? b : a; }
function pagesLabel_(n) { return labelOf_(SPEC_OPTIONS.pages, n) === String(n) ? n + (n === 1 ? ' page' : ' pages') : labelOf_(SPEC_OPTIONS.pages, n); }
function labelOf_(list, v) { for (var i = 0; i < list.length; i++) if (String(list[i][0]) === String(v)) return list[i][1]; return String(v || ''); }

/** Cleans a spec from any source (form, chat, AI) so only known values are used. */
function normaliseSpec_(s) {
  s = s || {};
  var pick = function (list, v, def) { for (var i = 0; i < list.length; i++) if (String(list[i][0]) === String(v)) return list[i][0]; return def; };
  var feats = (Array.isArray(s.features) ? s.features : String(s.features || '').split(',')).map(function (f) { return String(f).trim(); });
  var known = SPEC_OPTIONS.features.map(function (f) { return f[0]; });
  return {
    need: pick(SPEC_OPTIONS.need, s.need, 'new'),
    industry: String(s.industry || '').replace(/[<>=+@]/g, '').slice(0, 60),
    pages: Number(s.pages) > 0 ? Math.min(200, Math.round(Number(s.pages))) : 5,
    design: pick(SPEC_OPTIONS.design, s.design, 'custom'),
    features: known.filter(function (k) { return feats.indexOf(k) !== -1; }),
    timeline: pick(SPEC_OPTIONS.timeline, s.timeline, 'flexible'),
    notes: String(s.notes || '').replace(/[<>]/g, '').slice(0, 1500),
  };
}

/**
 * The quote. Returns the recommended package with the reasons, the once-off option (lines, total, payment
 * schedule, suggested care plan) and the 24-month subscription option (plan, monthly fee, upfront amount).
 */
function estimateQuote_(input) {
  var s = normaliseSpec_(input), P = PRICE_BOOK, has = function (f) { return s.features.indexOf(f) !== -1; };
  var tier = 'starter', why = [];
  var bump = function (t, reason) { if (tierIndex_(t) > tierIndex_(tier)) { tier = t; } why.push(reason); };
  if (s.pages > 15) bump('custom', 'more than 15 pages'); else if (s.pages > 10) bump('premium', 'up to 15 pages'); else if (s.pages > 5) bump('professional', 'up to 10 pages');
  if (s.design === 'premium') bump('premium', 'a premium, stand-out design'); else if (s.design === 'custom') bump('professional', 'a custom design matched to your brand');
  if (has('quoteForm') || has('gallery') || has('blog')) bump('professional', 'enquiry forms, portfolio or news sections');
  if (has('shop')) bump('premium', 'selling online');
  if (has('admin')) bump('premium', 'a staff admin area');
  if (s.need === 'web+system' || s.need === 'system' || has('integrations')) bump('custom', s.need === 'system' ? 'a business system' : has('integrations') ? 'connections to other software' : 'a website plus a business system');
  if (!why.length) why.push('a simple, professional presence');
  var T = P.tiers[tier];

  var addonLine = function (id) { var a = P.addons[id]; return { id: id, name: a.name, low: a.range[0], high: a.range[1], price: round500_((a.range[0] + a.range[1]) / 2) }; };
  var custom = tier === 'custom';
  var once = [];
  if (has('booking') && tierIndex_(tier) < tierIndex_('premium')) once.push(addonLine('booking'));
  if (has('shop')) once.push(addonLine('payments'));
  if (has('portal') && !custom) once.push(addonLine('portal'));
  if (has('admin') && !custom) once.push(addonLine('admin'));
  if (has('reporting') && !has('admin') && !custom) once.push(addonLine('reporting'));
  if (has('quoteSystem') && !custom) once.push(addonLine('quoteSystem'));
  if (has('chatbot')) once.push(addonLine('chatbot'));
  if (has('waAuto')) once.push(addonLine('waAuto'));
  if (has('email')) once.push(addonLine('email'));
  var addSum = once.reduce(function (t, a) { return t + a.price; }, 0);
  var total = T.price + addSum;

  // monthly plan: same level, but a staff admin area needs at least Growth; systems need Enterprise
  var planTier = tier;
  if (has('admin') && tierIndex_(planTier) < tierIndex_('premium')) planTier = 'premium';
  var PT = P.tiers[planTier];
  var incl = P.planIncludes[PT.plan] || [];
  var subAdd = [];
  ['booking', 'payments', 'portal', 'admin', 'reporting', 'quoteSystem', 'chatbot', 'waAuto', 'email'].forEach(function (id) {
    var feature = id === 'payments' ? 'shop' : id;
    if (!has(feature)) return;
    if (id === 'reporting' && has('admin')) return;
    if (incl.indexOf(id) !== -1 || (id === 'payments' && incl.indexOf('payments') !== -1)) return;
    if (id === 'booking' && tierIndex_(planTier) >= tierIndex_('premium')) return;
    subAdd.push(addonLine(id));
  });
  var subAddSum = subAdd.reduce(function (t, a) { return t + a.price; }, 0);

  var linesOnce = [{ d: T.name + (T.from ? ' (from)' : '') + ': ' + T.blurb, q: 1, p: T.price }].concat(once.map(function (a) { return { d: a.name, q: 1, p: a.price }; }));
  var linesSub = (PT.onboarding ? [{ d: 'Onboarding fee: ' + PT.plan + ' (once-off)', q: 1, p: PT.onboarding }] : []).concat(subAdd.map(function (a) { return { d: a.name + ' (once-off)', q: 1, p: a.price }; }));
  var careTier = P.tiers[tier];
  return {
    spec: s, priceBook: P.version, tier: tier, packageName: T.name, from: !!T.from, reasons: why, blurb: T.blurb,
    onceOff: { base: T.price, addons: once, total: total, from: !!T.from || custom, lines: linesOnce,
      schedule: P.schedule.map(function (x) { return { label: x[0] + ' (' + x[1] + '%)', pct: x[1], amount: Math.round(total * x[1]) / 100 }; }),
      care: { name: careTier.care, monthly: careTier.careMonthly, from: tier === 'custom' } },
    subscription: { plan: PT.plan, monthly: PT.monthly, monthlyFrom: planTier === 'custom', onboarding: PT.onboarding, addons: subAdd,
      upfront: PT.onboarding === null ? null : PT.onboarding + subAddSum, upfrontFrom: planTier === 'custom', termMonths: P.termMonths, lines: linesSub,
      includes: incl.map(function (f) { return labelOf_(SPEC_OPTIONS.features, f); }) },
    needsDiscovery: custom || s.need === 'unsure',
  };
}

/** Reads a typed description ("a 12 page site with bookings and a shop") into spec fields. Free, no AI needed. */
function parseSpecText_(text) {
  var t = ' ' + String(text || '').toLowerCase() + ' ', out = { features: [] };
  var f = function (id) { if (out.features.indexOf(id) === -1) out.features.push(id); };
  var m = /(\d{1,3})\s*(?:-|to)?\s*(?:\d{1,3}\s*)?(?:pages?|page site|page website)/.exec(t);
  if (m) out.pages = Number(m[1]);
  if (/redesign|revamp|redo|update my (current |existing )?(web)?site|existing (web)?site|new look/.test(t)) out.need = 'redesign';
  if (/(system|software|app\b|application|operations|crm|erp|back ?office|manage (my|our) (staff|jobs|clients|stock))/.test(t)) out.need = /(web)?site/.test(t) ? 'web+system' : 'system';
  if (/premium|luxury|high[- ]end|stand ?out|award|wow/.test(t)) out.design = 'premium'; else if (/simple|basic|clean|cheap|one page|landing page/.test(t)) out.design = 'simple'; else if (/brand|custom design|unique/.test(t)) out.design = 'custom';
  if (/quot(e|ation) (request|form)|enquir|inquir|contact form|request a quote/.test(t)) f('quoteForm');
  if (/gallery|portfolio|photos of (my|our) work|projects page/.test(t)) f('gallery');
  if (/book(ing)?s?\b|appointment|reservation|schedul/.test(t)) f('booking');
  if (/shop|e-?commerce|sell (online|products)|online store|cart|checkout|payments? online|accept payments/.test(t)) f('shop');
  if (/portal|log ?in|sign ?in|client area|customer account|members/.test(t)) f('portal');
  if (/admin|dashboard|lead tracking|track (leads|jobs|orders)|staff area|manage leads/.test(t)) f('admin');
  if (/report/.test(t)) f('reporting');
  if (/chat ?bot|\bai\b|artificial intelligence|virtual assistant/.test(t)) f('chatbot');
  if (/whatsapp (automation|bot|auto)|auto(matic)? (whatsapp|replies)/.test(t)) f('waAuto');
  if (/quotation system|generate quotes|quote builder/.test(t)) f('quoteSystem');
  if (/integrat|connect (to|with)|sync|api\b|xero|sage|quickbooks|pastel/.test(t)) f('integrations');
  if (/business email|email address|@ ?my domain|company email/.test(t)) f('email');
  if (/blog|news|articles/.test(t)) f('blog');
  var inds = [['construction', /construct|build(er|ing)|renovat|plumb|electric|roof|aluminium|weld/], ['travel', /travel|tour|safari|lodge|guest ?house|b&b|accommodation/],
    ['retail', /retail|shop|store|boutique|clothing/], ['hospitality', /restaurant|cafe|catering|hotel|events?\b/], ['professional services', /account|law|legal|consult|agency|insurance|finance/],
    ['healthcare', /clinic|doctor|dental|dentist|medical|health|pharmacy|physio/], ['beauty', /salon|beauty|spa|barber|nails/], ['education', /school|tutor|academy|training|college/]];
  for (var i = 0; i < inds.length; i++) if (inds[i][1].test(t)) { out.industry = inds[i][0]; break; }
  if (/asap|urgent|this week|next week|as soon as/.test(t)) out.timeline = 'asap';
  return out;
}

/** Plain-text summary used in WhatsApp messages and emails. */
function quoteSummaryText_(q, choice) {
  var R = function (n) { return 'R ' + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); };
  var o = q.onceOff, s = q.subscription, lines = [];
  lines.push('Recommended: ' + q.packageName);
  lines.push('Once-off: ' + (o.from ? 'from ' : '') + R(o.total) + ' (50% deposit ' + R(o.schedule[0].amount) + ')');
  lines.push('Monthly: ' + (s.monthlyFrom ? 'from ' : '') + R(s.monthly) + '/month for ' + s.termMonths + ' months' + (s.upfront !== null ? ' + ' + R(s.upfront) + ' once-off onboarding' : ' + onboarding confirmed after discovery'));
  if (choice) lines.push('Preferred option: ' + (choice === 'subscription' ? 'Monthly subscription' : 'Once-off'));
  return lines.join('\n');
}

if (typeof module !== 'undefined') module.exports = { PRICE_BOOK: PRICE_BOOK, SPEC_OPTIONS: SPEC_OPTIONS, estimateQuote_: estimateQuote_, parseSpecText_: parseSpecText_, normaliseSpec_: normaliseSpec_, quoteSummaryText_: quoteSummaryText_ };
