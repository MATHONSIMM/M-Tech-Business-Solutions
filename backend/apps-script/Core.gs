/**
 * M-Tech Business Solutions — Operations Centre backend (Google Apps Script + Google Sheets)
 * ------------------------------------------------------------------------------------------
 * The Google Sheet this script is attached to is the database (one tab per table, created by setup()).
 * Deploy as a Web app (Execute as: Me · Who has access: Anyone) and put the /exec URL in the website
 * setting Site:ApiUrl. Full steps: backend/SETUP.md.
 *
 * Files (paste dist/MTech-Backend.gs, which combines them in this order):
 *   Vendor.gs (audited crypto library) · Security.gs · Core.gs (this) · Ops.gs (business modules) · Seed.gs
 *
 * Security
 *  - No secrets in these files. Keys, pepper and settings live in Script Properties / the Settings tab.
 *  - Passwords: Argon2id. Accounts that can manage users, verify payments, change settings or delete
 *    records must use an authenticator app (TOTP). Sessions: random token, only its SHA-256 hash is stored.
 *  - Every protected action checks a permission on the server (PERM_CATALOG in Security.gs).
 *  - Sheet text is sanitised against formula injection (safe_).
 */

const APP = {
  name: 'M-Tech Business Solutions',
  short: 'M-Tech',
  version: '2.2.0',
  sessionDays: 7,
  privilegedSessionHours: 12,
  codeMinutes: 15,
};

/** Every tab and its columns. Columns may be appended in later versions, never reordered. */
const TABS = {
  Users: ['Email', 'Name', 'Role', 'Status', 'Provider', 'Picture', 'Created', 'LastLogin', 'InvitedBy', 'PasswordHash', 'PasswordSalt', 'MfaSecret', 'MfaEnabledAt', 'RecoveryCodes',
    'Username', 'JobTitle', 'Profiles', 'MustChangePassword', 'ClientID'],
  AccessProfiles: ['ProfileID', 'Name', 'Description', 'Permissions', 'Updated', 'UpdatedBy'],
  Clients: ['ClientID', 'Created', 'Name', 'Industry', 'ContactPerson', 'Email', 'Phone', 'VatNumber', 'Address', 'Website', 'Status', 'Owner', 'Notes', 'Updated', 'Demo', 'Color', 'PortalToken', 'PortalUntil'],
  Leads: ['LeadID', 'Created', 'Name', 'Company', 'Email', 'Phone', 'Service', 'Budget', 'Message', 'Source', 'Stage', 'Owner', 'Value', 'NextAction', 'NextDate',
    'ClientID', 'ProjectID', 'LostReason', 'Updated', 'Demo'],
  Projects: ['ProjectID', 'Created', 'Name', 'ClientID', 'Service', 'Model', 'Package', 'Stage', 'Health', 'Progress', 'Owner', 'Start', 'Due', 'Value',
    'Summary', 'Updated', 'Demo', 'Color', 'FolderID'],
  Tasks: ['TaskID', 'Created', 'ProjectID', 'Title', 'Owner', 'Due', 'Priority', 'Status', 'Notes', 'Completed', 'CreatedBy', 'Demo'],
  Systems: ['SystemID', 'Created', 'Name', 'ClientID', 'ProjectID', 'Type', 'Status', 'Version', 'LiveUrl', 'AdminUrl', 'RepoUrl', 'Backend', 'Hosting', 'Domain',
    'LastDeploy', 'Health', 'HealthCode', 'LastChecked', 'Notes', 'Updated', 'Demo', 'Color'],
  SystemDocs: ['DocID', 'Created', 'SystemID', 'Title', 'Industry', 'Version', 'Summary', 'Modules', 'Roles', 'Workflows', 'DataModel', 'TechStack', 'Security', 'Deployment', 'Testing', 'Handover', 'Reuse', 'Effort', 'Lessons', 'Updated', 'UpdatedBy', 'Demo'],
  Requests: ['RequestID', 'Created', 'Channel', 'Name', 'Company', 'Email', 'Phone', 'Industry', 'Package', 'Option', 'OnceOff', 'Monthly', 'Upfront', 'Spec', 'Message',
    'QuoteID', 'LeadID', 'ClientID', 'Status', 'Owner', 'NextAction', 'NextDate', 'Updated', 'Demo'],
  Tickets: ['TicketID', 'Created', 'ClientID', 'SystemID', 'Subject', 'Detail', 'Priority', 'Status', 'Owner', 'Minutes', 'Resolved', 'Updated', 'Demo'],
  Quotes: ['QuoteID', 'Created', 'ClientID', 'LeadID', 'ProjectID', 'Title', 'Lines', 'Subtotal', 'VatRate', 'Vat', 'Total', 'Status', 'ValidUntil', 'Notes',
    'CreatedBy', 'Updated', 'Demo', 'Option', 'Monthly', 'Spec', 'AcceptToken', 'AcceptedBy', 'AcceptedAt'],
  Invoices: ['InvoiceID', 'Created', 'ClientID', 'ProjectID', 'QuoteID', 'SubscriptionID', 'Kind', 'Period', 'Lines', 'Subtotal', 'VatRate', 'Vat', 'Total',
    'Status', 'Issued', 'Due', 'Notes', 'CreatedBy', 'Updated', 'Demo'],
  Payments: ['PaymentID', 'Created', 'InvoiceID', 'ClientID', 'Amount', 'Date', 'Method', 'Reference', 'Status', 'RecordedBy', 'VerifiedBy', 'VerifiedAt', 'Notes', 'Demo'],
  Subscriptions: ['SubscriptionID', 'Created', 'ClientID', 'ProjectID', 'SystemID', 'Plan', 'Kind', 'Monthly', 'Onboarding', 'Start', 'TermMonths', 'BillingDay',
    'Status', 'Notes', 'Updated', 'Demo'],
  Settings: ['Key', 'Value', 'Updated', 'UpdatedBy'],
  Counters: ['Prefix', 'Next'],
  Activity: ['Time', 'Actor', 'Action', 'Target', 'Details'],
  Sessions: ['TokenHash', 'Email', 'Created', 'Expires', 'MFA'],
  Passkeys: ['CredID', 'Email', 'PublicKey', 'SignCount', 'Name', 'Created', 'LastUsed'],
  Codes: ['Email', 'CodeHash', 'Expires', 'Attempts'],
};

/* =====================================================================
 * Web entry points
 * ===================================================================== */

function doGet() {
  return json_({ ok: true, data: { name: APP.name, version: APP.version } });
}

function doPost(e) {
  let body = {};
  try {
    body = JSON.parse((e && e.postData && e.postData.contents) || '{}');
  } catch (err) {
    return json_({ ok: false, error: 'Bad request' });
  }
  return json_(handle_(body));
}

/** Runs one action. Also used directly by the local test server and the browser demo. */
function handle_(body) {
  const action = String(body.action || '');
  const handler = ACTIONS[action];
  if (!handler) return { ok: false, error: 'Unknown action' };
  try {
    PROFILE_CACHE_ = null; TABLE_CACHE_ = {}; TV_ = null; TOUCHED_ = {}; NAMES_ = null; COLORS_ = null; if (typeof SETTINGS_CACHE_ !== "undefined") SETTINGS_CACHE_ = null;
    return { ok: true, data: handler(body) };
  } catch (err) {
    const msg = err && err.userMessage ? err.userMessage : 'Something went wrong. Please try again.';
    if (!(err && err.userMessage)) console.error(action, err && err.stack || err);
    return { ok: false, error: msg, code: err && err.code || 'error' };
  }
}

const ACTIONS = {
  // public
  ping: () => ({ name: APP.name, version: APP.version, demo: typeof BROWSER_DEMO_ !== 'undefined' && !!BROWSER_DEMO_ }),
  signIn: signIn_,
  requestCode: requestCode_,
  resetPassword: resetPassword_,
  setFirstPassword: setFirstPassword_,
  mfaVerify: mfaVerify_,
  mfaSetupConfirm: mfaSetupConfirm_,
  submitEnquiry: b => submitEnquiry_(b),
  // signed in
  me: b => meSummary_(requireUser_(b.token)),
  // one call when the app opens: who I am, the settings and the dashboard (saves two round trips)
  boot: b => ({ me: meSummary_(requireUser_(b.token)), settings: getSettings_(b), dashboard: dashboard_(b), version: APP.version }),
  signOut: signOut_,
  changeMyPassword: changeMyPassword_,
  // team & access
  listUsers: listUsers_,
  saveUser: saveUser_,
  listProfiles: listProfiles_,
  saveProfile: saveProfile_,
  deleteProfile: deleteProfile_,
  resetUserMfa: resetUserMfa_,
  activity: activity_,
};

/** What the signed-in person may see: who they are, their permissions, and the names of staff (for owner pickers). */
function meSummary_(u) {
  const staff = readTable_('Users').filter(x => isStaff_(x) && x.Status !== 'disabled').map(x => ({ email: x.Email, name: x.Name || x.Email }));
  return Object.assign(publicUser_(u), { staff });
}

/** What the browser may know about a user. Never includes hashes, secrets or recovery codes. */
function publicUser_(u) {
  return { email: u.Email, name: u.Name || '', username: u.Username || '', jobTitle: u.JobTitle || '', role: roleOf_(u), isStaff: isStaff_(u),
    permissions: permissionsOf_(u), profiles: isStaff_(u) ? profileIdsOf_(u) : [], mfaRequired: needsMfa_(u), mfaEnabled: !!u.MfaSecret };
}

/** Who may open a session. */
function accessGate_(user) {
  if (user.Status === 'disabled') throw userError_('This account has been disabled. Please contact your administrator.');
  if (!isStaff_(user) && roleOf_(user) !== 'CLIENT') throw userError_('This account cannot sign in.');
}

/** Creates the account row if needed (owner = super admin) and records the sign-in time. Never creates staff accounts for strangers. */
function upsertUser_(email, opts) {
  opts = opts || {};
  const owner = String(prop_('OWNER_EMAIL') || '').toLowerCase();
  let result = null;
  withLock_(() => {
    const sh = sheet_('Users');
    const rows = sh.getDataRange().getValues();
    const idx = rows.findIndex((r, i) => i > 0 && r[0] === email);
    const now = new Date();
    if (idx === -1) {
      if (email !== owner && !opts.allowCreate) throw userError_('There is no account for this email. Ask your administrator.');
      const row = TABS.Users.map(() => '');
      Object.assign(row, { 0: email, 1: safe_(opts.name || ''), 2: email === owner ? 'SUPER_ADMIN' : (opts.role || 'CLIENT'), 3: 'active', 4: opts.provider || '', 6: now, 7: now });
      sh.appendRow(row);
      result = rowToObj_(TABS.Users, row);
    } else {
      const r = rows[idx];
      if (email === owner && roleOf_({ Role: r[2] }) !== 'SUPER_ADMIN') { r[2] = 'SUPER_ADMIN'; sh.getRange(idx + 1, 3).setValue('SUPER_ADMIN'); }
      sh.getRange(idx + 1, 8).setValue(now);
      if (opts.provider && !r[4]) sh.getRange(idx + 1, 5).setValue(opts.provider);
      result = rowToObj_(TABS.Users, r);
    }
  });
  TABLE_CACHE_ = {};
  return result;
}

function sendMail_(to, subject, html, opts) {
  if (typeof BROWSER_DEMO_ !== 'undefined' && BROWSER_DEMO_) return true;
  opts = opts || {};
  try {
    const company = setting_('company_name') || APP.name;
    MailApp.sendEmail(Object.assign({
      to, subject, name: company,
      htmlBody: `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.6;color:#0f172a;max-width:560px">${html}
        ${opts.raw ? '' : `<hr style="border:0;border-top:1px solid #e2e8f0;margin:24px 0"><p style="font-size:12px;color:#64748b">${esc_(company)}${setting_('company_email') ? ' · ' + esc_(setting_('company_email')) : ''}</p>`}</div>`,
    }, opts.attachments ? { attachments: opts.attachments } : {}, opts.replyTo ? { replyTo: opts.replyTo } : {}));
    return true;
  } catch (e) { console.error('Mail failed', to, e); return false; }
}

function siteUrl_(path) { return String(prop_('SITE_URL') || 'https://mathonsimm.github.io/M-Tech-Business-Solutions').replace(/\/$/, '') + (path || ''); }
function siteLink_(path, label) {
  return `<p><a href="${siteUrl_(path)}" style="display:inline-block;background:#1d4ed8;color:#fff;padding:12px 20px;border-radius:999px;text-decoration:none;font-weight:700">${label}</a></p>`;
}
function day_(d) { if (!d) return 0; const t = new Date(d).getTime(); return isNaN(t) ? 0 : t; }
function ymd_(d) { const t = d ? new Date(d) : null; if (!t || isNaN(t.getTime())) return ''; return t.getFullYear() + '-' + ('0' + (t.getMonth() + 1)).slice(-2) + '-' + ('0' + t.getDate()).slice(-2); }

/** Users.MustChangePassword and other per-field updates. */
function setUserFields_(email, fields) {
  withLock_(() => {
    const sh = sheet_('Users');
    const rows = sh.getDataRange().getValues();
    const idx = rows.findIndex((r, i) => i > 0 && r[0] === email);
    if (idx < 1) return;
    Object.keys(fields).forEach(k => { const c = TABS.Users.indexOf(k); if (c !== -1) sh.getRange(idx + 1, c + 1).setValue(fields[k]); });
  });
  TABLE_CACHE_ = {};
}

function requestCode_(b) {
  const email = cleanEmail_(b.email);
  const cache = CacheService.getScriptCache();
  const key = 'code-rate:' + email;
  const count = Number(cache.get(key) || 0);
  if (count >= 5) throw userError_('Too many codes requested. Please wait 15 minutes and try again.');
  cache.put(key, String(count + 1), 15 * 60);

  const code = String(100000 + randomInt_(900000));
  withLock_(() => {
    const sh = sheet_('Codes');
    deleteRowsWhere_(sh, r => r[0] === email);
    sh.appendRow([email, hash_(code + ':' + email), new Date(Date.now() + APP.codeMinutes * 60000), 0]);
  });
  sendMail_(email, `Your ${APP.name} sign-in code: ${code}`,
    `<p>Hi,</p><p>Your sign-in code is:</p><p style="font-size:28px;font-weight:700;letter-spacing:4px">${code}</p>
     <p>It expires in ${APP.codeMinutes} minutes. If you didn't ask for this code, you can ignore this email.</p>`);
  return { sent: true };
}

function verifyCodeOnly_(email, rawCode) {
  const code = String(rawCode || '').replace(/\D/g, '');
  let ok = false;
  withLock_(() => {
    const sh = sheet_('Codes');
    const rows = sh.getDataRange().getValues();
    for (let i = rows.length - 1; i >= 1; i--) {
      if (rows[i][0] !== email) continue;
      const expired = new Date(rows[i][2]).getTime() < Date.now();
      const attempts = Number(rows[i][3] || 0);
      if (expired || attempts >= 5) { sh.deleteRow(i + 1); break; }
      if (rows[i][1] === hash_(code + ':' + email)) { ok = true; sh.deleteRow(i + 1); }
      else sh.getRange(i + 1, 4).setValue(attempts + 1);
      break;
    }
  });
  if (!ok) throw userError_('That code is wrong or has expired. Please request a new one.');
}

/* ---------- passwords (hashing lives in Security.gs) ---------- */
function pepper_() {
  const props = PropertiesService.getScriptProperties();
  let p = props.getProperty('PASSWORD_PEPPER');
  if (!p) { p = randomToken_(); props.setProperty('PASSWORD_PEPPER', p); }
  return p;
}

function checkPassword_(password) {
  const pw = String(password || '');
  if (pw.length < 10 || pw.length > 128) throw userError_('Your password must be at least 10 characters.');
  if (!/[A-Za-z]/.test(pw) || !/[0-9]/.test(pw)) throw userError_('Use letters and at least one number in your password.');
  if (/^(password|kcm|admin|qwerty|123456)/i.test(pw)) throw userError_('Please choose a less common password.');
  return pw;
}

function setPassword_(email, password) {
  const h = newPasswordHash_(password);
  setUserFields_(email, { PasswordHash: h.hash, PasswordSalt: h.scheme });
}

function loginRateLimit_(email) {
  const cache = CacheService.getScriptCache();
  const key = 'login-rate:' + email;
  const n = Number(cache.get(key) || 0);
  if (n >= 8) throw userError_('Too many sign-in attempts. Please wait 15 minutes, or reset your password.');
  cache.put(key, String(n + 1), 15 * 60);
  // global brake against password spraying across many accounts (Apps Script cannot see client IPs)
  const g = 'login-global:' + Math.floor(Date.now() / 60000);
  const gn = Number(cache.get(g) || 0);
  if (gn >= 60) throw userError_('Sign-in is busy. Please try again in a minute.');
  cache.put(g, String(gn + 1), 120);
}

/** Turns what the person typed (email or username) into the account email, or '' if there is no such account. */
function loginEmail_(id) {
  const v = String(id || '').trim().toLowerCase().slice(0, 254);
  if (!v) return '';
  if (v.indexOf('@') !== -1) return cleanEmail_(v);
  const u = readTable_('Users').find(x => String(x.Username || '').toLowerCase() === v);
  return u ? u.Email : '';
}

function tempPasswordExpired_(u) { const t = day_(u.MustChangePassword); return !!t && t < Date.now(); }

/** Email-or-username + password sign-in. */
function signIn_(b) {
  const typed = String(b.email || b.login || '').trim().toLowerCase();
  if (!typed) throw userError_('Enter your email or username.');
  loginRateLimit_(typed);
  const email = loginEmail_(typed);
  const user = email ? findUser_(email) : null;
  const wrong = userError_('That email, username or password is incorrect. First time signing in? Use the temporary password your manager gave you, or "Forgot or set password".');
  const password = String(b.password || '').slice(0, 128);
  if (!user || !user.PasswordHash) { if (!user) argonHash_(password, randomBytes_(16), false); throw wrong; } // same work either way (timing)
  if (!verifyPassword_(user, password)) { log_(email, 'sign_in_failed', email, ''); throw wrong; }
  CacheService.getScriptCache().remove('login-rate:' + typed);
  if (String(user.PasswordHash).indexOf('$argon2id$') !== 0) { setPassword_(email, password); log_(email, 'password_rehashed', email, 'argon2id'); }
  if (user.MustChangePassword) {
    if (user.Status === 'disabled') accessGate_(user);
    if (tempPasswordExpired_(user)) throw userError_('Your temporary password has expired. Ask your manager to set a new one.');
    const challenge = randomToken_();
    CacheService.getScriptCache().put('pwchg:' + hash_(challenge), JSON.stringify({ email, attempts: 0 }), 600);
    return { mustChangePassword: true, challenge, name: String(user.Name || '').split(' ')[0] };
  }
  return finishLogin_(email, { provider: 'password' });
}

/** First sign-in with a temporary password: the person chooses their own password, then continues (authenticator if required). */
function setFirstPassword_(b) {
  const key = 'pwchg:' + hash_(String(b.challenge || ''));
  const raw = CacheService.getScriptCache().get(key);
  if (!raw) throw userError_('This step has expired. Please sign in again with your temporary password.', 'auth');
  const st = JSON.parse(raw);
  const password = checkPassword_(b.password);
  const user = findUser_(st.email);
  if (!user || !user.MustChangePassword) throw userError_('Please sign in again.', 'auth');
  if (verifyPassword_(user, password)) throw userError_('Choose a new password, not the temporary one.');
  CacheService.getScriptCache().remove(key);
  setPassword_(st.email, password);
  setUserFields_(st.email, { MustChangePassword: '' });
  log_(st.email, 'password_changed', st.email, 'first sign-in');
  return finishLogin_(st.email, { provider: 'password' });
}

/** Signed in: change my own password. Needs the current one; other devices are signed out. */
function changeMyPassword_(b) {
  const user = requireUser_(b.token);
  if (!user.PasswordHash || !verifyPassword_(user, String(b.current || '').slice(0, 128))) {
    log_(user.Email, 'password_change_failed', user.Email, '');
    throw userError_('Your current password is not right.');
  }
  const password = checkPassword_(b.password);
  if (password === String(b.current)) throw userError_('Your new password must be different from the current one.');
  setPassword_(user.Email, password);
  setUserFields_(user.Email, { MustChangePassword: '' });
  const keep = hash_(String(b.token));
  withLock_(() => {
    const sh = sheet_('Sessions');
    const rows = sh.getDataRange().getValues();
    for (let i = rows.length - 1; i >= 1; i--) if (rows[i][1] === user.Email && rows[i][0] !== keep) { CacheService.getScriptCache().remove('sess:' + rows[i][0]); sh.deleteRow(i + 1); }
  });
  log_(user.Email, 'password_changed', user.Email, 'self-service');
  return { changed: true };
}

/** Forgot / first-time password: verify the emailed code, then save the new password and sign in. */
function resetPassword_(b) {
  const email = cleanEmail_(b.email);
  const password = checkPassword_(b.password);
  verifyCodeOnly_(email, b.code);
  if (!findUser_(email)) throw userError_('We couldn\'t find an account for that email. Ask your administrator to create one.');
  setPassword_(email, password);
  setUserFields_(email, { MustChangePassword: '' });
  revokeSessions_(email); // a password reset signs out every other device
  log_(email, 'password_set', email, '');
  return finishLogin_(email, { provider: 'password' });
}

/** Only called after every required factor has been checked (finishLogin_ in Security.gs, or registration). */
function startSession_(email, opts) {
  const user = findUser_(email) || upsertUser_(email, opts);
  const token = randomToken_();
  const ms = needsMfa_(user) ? APP.privilegedSessionHours * 3600000 : APP.sessionDays * 86400000;
  withLock_(() => {
    const sh = sheet_('Sessions');
    deleteRowsWhere_(sh, r => new Date(r[3]).getTime() < Date.now()); // tidy expired sessions
    sh.appendRow([hash_(token), email, new Date(), new Date(Date.now() + ms), opts.mfa ? 'yes' : '']);
  });
  log_(email, 'sign_in', email, (opts.provider || '') + (opts.mfa ? ' + MFA' : ''));
  return { token, user: publicUser_(user) };
}

function signOut_(b) {
  const h = hash_(String(b.token || ''));
  withLock_(() => deleteRowsWhere_(sheet_('Sessions'), r => r[0] === h));
  CacheService.getScriptCache().remove('sess:' + h);
  return { signedOut: true };
}

/** Signed-in user for a session token (throws if missing or expired). */
function requireUser_(token, allowPending) {
  if (!token) throw userError_('Please sign in.', 'auth');
  const h = hash_(String(token));
  const cache = CacheService.getScriptCache();
  let sess = cache.get('sess:' + h);
  if (!sess) {
    const rows = sheet_('Sessions').getDataRange().getValues();
    const row = rows.find((r, i) => i > 0 && r[0] === h && new Date(r[3]).getTime() > Date.now());
    if (!row) throw userError_('Your session has expired. Please sign in again.', 'auth');
    sess = row[1] + '|' + (row[4] === 'yes' ? 'mfa' : '') + '|' + new Date(row[3]).getTime();
    cache.put('sess:' + h, sess, 300);
  }
  const [email, mfa, expires] = sess.split('|');
  if (Number(expires) < Date.now()) throw userError_('Your session has expired. Please sign in again.', 'auth');
  const user = findUser_(email);
  if (!user || user.Status === 'disabled') throw userError_('Please sign in.', 'auth');
  // a session opened before the user became privileged (or without MFA) cannot use a privileged role
  if (needsMfa_(user) && mfa !== 'mfa') throw userError_('Please sign in again with your authenticator app.', 'auth');
  if (user.Status === 'pending' && !allowPending) accessGate_(user);
  return user;
}

function findUser_(email) {
  return readTable_('Users').find(u => u.Email === email) || null;
}

function listUsers_(b) {
  requirePerm_(b.token, 'users.view');
  return readTable_('Users').map(u => ({ email: u.Email, name: u.Name, username: u.Username || '', jobTitle: u.JobTitle || '', role: roleOf_(u), status: u.Status,
    provider: u.Provider, created: iso_(u.Created), lastLogin: iso_(u.LastLogin), invitedBy: u.InvitedBy, mfa: !!u.MfaSecret, mfaRequired: needsMfa_(u),
    profiles: isStaff_(u) ? profileIdsOf_(u) : [], mustChangePassword: !!u.MustChangePassword, tempExpired: tempPasswordExpired_(u) }));
}

const USERNAME_RE = /^[a-z0-9][a-z0-9._-]{2,29}$/;

/**
 * Create a staff account or change one. Admins and managers (users.manage) have the same powers here, except:
 * nobody changes their own access, the super admin can't be created or changed, and nobody can give a profile
 * that allows more than they are allowed themselves (no privilege escalation).
 * A temporary password works once: at first sign-in the employee must choose their own (expires after 7 days).
 * Client accounts can only be enabled or disabled here.
 */
function saveUser_(b) {
  const actor = requirePerm_(b.token, 'users.manage');
  const email = cleanEmail_(b.email);
  const status = String(b.status || 'active');
  if (['active', 'disabled'].indexOf(status) === -1) throw userError_('Invalid status.');
  if (email === actor.Email) throw userError_('You cannot change your own access. Ask another administrator or manager.');
  if (String(b.role || '').toUpperCase() === 'SUPER_ADMIN') throw userError_('The super admin role cannot be assigned here.');
  const target = findUser_(email);
  if (target && roleOf_(target) === 'SUPER_ADMIN') throw userError_('The super admin account cannot be changed.');

  // client accounts: status only
  if (target && !isStaff_(target) || String(b.role || '').toUpperCase() === 'CLIENT') {
    if (!target) throw userError_('Client accounts are created from the client record.');
    setUserFields_(email, { Status: status });
    if (status === 'disabled') revokeSessions_(email);
    log_(actor.Email, 'user_updated', email, roleOf_(target) + ' / ' + status);
    return { saved: true };
  }

  // which profiles: explicit list, or (older callers) the default profile for a role
  let ids = Array.isArray(b.profiles) ? b.profiles.map(String) : null;
  if (!ids && b.role) { const d = ROLE_DEFAULT_PROFILE[LEGACY_ROLES[String(b.role)] || String(b.role).toUpperCase()]; if (!d) throw userError_('Invalid role.'); ids = [d]; }
  if (!ids && target) ids = profileIdsOf_(target);
  const known = profiles_().map(p => p.id);
  ids = ids.filter((x, i) => known.indexOf(x) !== -1 && ids.indexOf(x) === i);
  if (!ids.length) throw userError_('Give at least one access profile.');
  const perms = permsOfProfiles_(ids);
  const mine = permissionsOf_(actor);
  const over = perms.filter(p => mine.indexOf(p) === -1);
  if (over.length) throw userError_('You cannot give access you do not have yourself (' + over.map(x => (PERM_CATALOG.find(c => c.id === x) || {}).label || x).join(', ') + ').', 'forbidden');
  if (target && roleOf_(target) === 'ADMIN' && mine.indexOf('data.erase') === -1) throw userError_('Only an administrator can change an administrator.', 'forbidden');

  const name = safe_(String(b.name || (target && target.Name) || '').replace(/\s+/g, ' ').trim(), 80);
  if (!target && name.split(' ').filter(Boolean).length < 2 && Array.isArray(b.profiles)) throw userError_('Enter the employee\'s name and surname.');
  let username = String(b.username !== undefined ? b.username : (target && target.Username) || '').trim().toLowerCase();
  if (username) {
    if (!USERNAME_RE.test(username)) throw userError_('Usernames are 3 to 30 characters: letters, numbers, dots, dashes or underscores.');
    if (readTable_('Users').some(u => u.Email !== email && String(u.Username || '').toLowerCase() === username)) throw userError_('That username is taken. Try another.');
  }
  const jobTitle = safe_(String(b.jobTitle !== undefined ? b.jobTitle : (target && target.JobTitle) || '').trim(), 60);
  const temp = b.tempPassword ? checkPassword_(b.tempPassword) : '';
  if (!target && Array.isArray(b.profiles) && !temp) throw userError_('Set a temporary password for the new employee.');
  const tier = tierFor_(perms);

  withLock_(() => {
    const sh = sheet_('Users');
    const rows = sh.getDataRange().getValues();
    const idx = rows.findIndex((r, i) => i > 0 && r[0] === email);
    if (idx === -1) {
      const row = TABS.Users.map(() => '');
      Object.assign(row, { 0: email, 1: name, 2: tier, 3: status, 4: 'invited', 6: new Date(), 8: actor.Email });
      sh.appendRow(row);
    }
  });
  const fields = { Name: name, Role: tier, Status: status, Username: username, JobTitle: jobTitle, Profiles: ids.join(',') };
  setUserFields_(email, fields);
  if (temp) { setPassword_(email, temp); setUserFields_(email, { MustChangePassword: new Date(Date.now() + 7 * 86400000).toISOString() }); }
  const before = target ? profileIdsOf_(target).join(',') : '';
  if (target && (before !== ids.join(',') || status === 'disabled' || temp)) revokeSessions_(email); // changes apply immediately
  log_(actor.Email, target ? 'user_updated' : 'user_created', email, (target ? before + ' → ' : '') + ids.join(',') + ' / ' + status + (temp ? ' / temporary password set' : ''));
  if (!target) {
    const how = temp ? `Your manager will give you a <strong>temporary password</strong>. Sign in with ${username ? `your username <strong>${esc_(username)}</strong> or ` : ''}this email address, then choose your own password.`
      : `Open the Operations Centre sign-in page, then choose <strong>Forgot or set password</strong> to create your password with this email address (${esc_(email)}).`;
    sendMail_(email, `Your ${APP.name} staff account`,
      `<p>Hi${name ? ' ' + esc_(name.split(' ')[0]) : ''},</p><p>${esc_(actor.Name || actor.Email)} has created your staff account for the ${APP.name} Operations Centre${jobTitle ? ' (' + esc_(jobTitle) + ')' : ''}.</p>
       <p>${how}${needsMfa_({ Role: tier, Profiles: ids.join(',') }) ? ' You\'ll also be asked to set up an authenticator app (such as Google Authenticator or Microsoft Authenticator) on your phone.' : ''}</p>${siteLink_('/portal/', 'Open the Operations Centre')}`);
  }
  return { saved: true };
}

/* ---------- access profiles ---------- */

function listProfiles_(b) {
  requirePerm_(b.token, 'users.view');
  const users = readTable_('Users').filter(u => isStaff_(u) && roleOf_(u) !== 'SUPER_ADMIN');
  return { catalog: PERM_CATALOG, profiles: profiles_().map(p => Object.assign({}, p, { users: users.filter(u => profileIdsOf_(u).indexOf(p.id) !== -1 && u.Status !== 'disabled').length })) };
}

function saveProfile_(b) {
  const actor = requirePerm_(b.token, 'profiles.manage');
  const d = b.profile || {};
  const name = safe_(String(d.name || '').trim(), 50);
  if (name.length < 3) throw userError_('Give the profile a name.');
  const perms = cleanPerms_(d.permissions);
  if (!perms.length) throw userError_('Tick at least one tab or action.');
  const mine = permissionsOf_(actor);
  const over = perms.filter(p => mine.indexOf(p) === -1);
  if (over.length) throw userError_('You cannot build a profile with access you do not have yourself.', 'forbidden');
  let id = String(d.id || '').trim();
  const existing = id ? profiles_().find(p => p.id === id) : null;
  if (id && !existing) throw userError_('Profile not found.', 'notfound');
  if (existing && existing.locked) throw userError_('The Administrator profile cannot be changed.');
  if (profiles_().some(p => p.id !== id && p.name.toLowerCase() === name.toLowerCase())) throw userError_('There is already a profile with that name.');
  if (!id) id = 'p-' + name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 30) + '-' + randomCode_(4).toLowerCase();
  const row = { ProfileID: id, Name: name, Description: safe_(d.description || '', 200), Permissions: perms.join(','), Updated: new Date(), UpdatedBy: actor.Email };
  withLock_(() => {
    const sh = sheet_('AccessProfiles');
    const rows = sh.getDataRange().getValues();
    const idx = rows.findIndex((r, i) => i > 0 && r[0] === id);
    const vals = TABS.AccessProfiles.map(h => row[h]);
    if (idx > 0) sh.getRange(idx + 1, 1, 1, vals.length).setValues([vals]); else sh.appendRow(vals);
  });
  PROFILE_CACHE_ = null;
  log_(actor.Email, existing ? 'profile_updated' : 'profile_created', id, name + ': ' + perms.join(', '));
  return { id };
}

function deleteProfile_(b) {
  const actor = requirePerm_(b.token, 'profiles.manage');
  const id = String(b.id || '');
  const p = profiles_().find(x => x.id === id);
  if (!p) throw userError_('Profile not found.', 'notfound');
  if (p.builtIn) throw userError_('Built-in profiles cannot be deleted. You can edit them instead.');
  const inUse = readTable_('Users').filter(u => isStaff_(u) && profileIdsOf_(u).indexOf(id) !== -1);
  if (inUse.length) throw userError_('Remove this profile from ' + inUse.length + ' person(s) first.');
  withLock_(() => deleteRowsWhere_(sheet_('AccessProfiles'), r => r[0] === id));
  PROFILE_CACHE_ = null;
  log_(actor.Email, 'profile_deleted', id, p.name);
  return { deleted: true };
}

function activity_(b) {
  requirePerm_(b.token, 'audit.view');
  return readTable_('Activity').slice(-300).reverse().map(a => ({ time: iso_(a.Time), actor: a.Actor, action: a.Action, target: a.Target, details: a.Details }));
}

function publicRateLimit_() {
  if (typeof DEMO_MODE_ !== 'undefined' && DEMO_MODE_) return;
  const cache = CacheService.getScriptCache();
  const key = 'public-rate:' + Math.floor(Date.now() / 60000);
  const n = Number(cache.get(key) || 0);
  if (n >= 30) throw userError_('We are receiving a lot of requests. Please try again in a minute.');
  cache.put(key, String(n + 1), 120);
}

let SS_ = null, SHEETS_ = {};
function sheet_(name) {
  if (LOCK_DEPTH > 0) TOUCHED_[name] = 1; // anything used inside a write lock counts as changed
  if (SHEETS_[name]) return SHEETS_[name];
  const ss = SS_ || (SS_ = SpreadsheetApp.getActiveSpreadsheet());
  let sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    sh.getRange(1, 1, 1, TABS[name].length).setValues([TABS[name]]).setFontWeight('bold');
    sh.setFrozenRows(1);
  } else if (TABS[name] && !headersChecked_(name)) {
    // columns added in a later version: write the missing header cells once (existing rows keep their data)
    const have = sh.getLastColumn();
    if (have < TABS[name].length) sh.getRange(1, have + 1, 1, TABS[name].length - have).setValues([TABS[name].slice(have)]).setFontWeight('bold');
    markHeadersChecked_(name);
  }
  return (SHEETS_[name] = sh);
}

/* Header check once per backend version (remembered for 6 hours), instead of on every request. */
let HDR_OK_ = null;
function headersChecked_(name) {
  if (HDR_OK_ === null) { try { HDR_OK_ = JSON.parse(CacheService.getScriptCache().get('hdr:' + APP.version) || '{}'); } catch (e) { HDR_OK_ = {}; } }
  return !!HDR_OK_[name];
}
function markHeadersChecked_(name) {
  HDR_OK_[name] = 1;
  try { CacheService.getScriptCache().put('hdr:' + APP.version, JSON.stringify(HDR_OK_), 21600); } catch (e) { /* cache is optional */ }
}

/* Shared table cache between requests (Google's script cache). Any write bumps the data version, so a
   request never mixes old and new data from different versions. Sign-in tables are never cached. */
const NO_SHARED_CACHE_ = { Users: 1, Sessions: 1, Codes: 1, Activity: 1, Counters: 1 };
let TV_ = null, TOUCHED_ = {};
/** Version of each table in the shared cache (one cache call per request). */
function tableVersion_(name) {
  if (!TV_) { try { TV_ = CacheService.getScriptCache().getAll(Object.keys(TABS).map(t => 'tv:' + t)); } catch (e) { TV_ = {}; } }
  return TV_['tv:' + name] || '0';
}
/** Someone edited the Google Sheet by hand: that tab's cached copy is dropped straight away (simple trigger). */
function onEdit(e) {
  try { const name = e && e.range && e.range.getSheet().getName(); if (name && TABS[name]) CacheService.getScriptCache().put('tv:' + name, String(Date.now()), 21600); } catch (x) { /* cache is optional */ }
}
/** Called when a write lock is released: the tables touched get a new version, so old copies are ignored. */
function dataChanged_() {
  const names = Object.keys(TOUCHED_); TOUCHED_ = {};
  if (!names.length) return;
  const v = String(Date.now()) + Math.floor(Math.random() * 1000), put = {};
  names.forEach(n => { put['tv:' + n] = v; if (TV_) TV_['tv:' + n] = v; });
  try { CacheService.getScriptCache().putAll(put, 21600); } catch (e) { /* cache is optional */ }
}
const DATE_TAG_ = '\u0000d';
function sharedGet_(name) {
  if (NO_SHARED_CACHE_[name] || (typeof BROWSER_DEMO_ !== 'undefined' && BROWSER_DEMO_)) return null;
  try {
    const c = CacheService.getScriptCache(), base = 'tb:' + name + ':' + tableVersion_(name), n = Number(c.get(base));
    if (!n) return null;
    const keys = []; for (let i = 0; i < n; i++) keys.push(base + ':' + i);
    const got = c.getAll(keys); if (Object.keys(got).length !== n) return null;
    return JSON.parse(keys.map(k => got[k]).join(''), (k, v) => (typeof v === 'string' && v.indexOf(DATE_TAG_) === 0 ? new Date(Number(v.slice(DATE_TAG_.length))) : v));
  } catch (e) { return null; }
}
function sharedPut_(name, values) {
  if (NO_SHARED_CACHE_[name] || (typeof BROWSER_DEMO_ !== 'undefined' && BROWSER_DEMO_)) return;
  try {
    const json = JSON.stringify(values, function (k, v) { const raw = this[k]; return raw instanceof Date ? DATE_TAG_ + raw.getTime() : v; });
    if (json.length > 900000) return; // very large tables are read directly
    const c = CacheService.getScriptCache(), base = 'tb:' + name + ':' + tableVersion_(name), size = 90000, put = {};
    let n = 0; for (let i = 0; i < json.length; i += size) put[base + ':' + n++] = json.slice(i, i + size);
    put[base] = String(n);
    c.putAll(put, 1800); // 30 minutes at most, as a safety net for changes made outside the app
  } catch (e) { /* cache is optional */ }
}

let TABLE_CACHE_ = {};
function readTable_(name) {
  if (TABLE_CACHE_[name]) return TABLE_CACHE_[name];
  let values = sharedGet_(name);
  if (!values) { values = sheet_(name).getDataRange().getValues(); sharedPut_(name, values); }
  const headers = TABS[name];
  return (TABLE_CACHE_[name] = values.slice(1).filter(r => r[0] !== '').map(r => rowToObj_(headers, r)));
}

function rowToObj_(headers, row) {
  const o = {};
  headers.forEach((h, i) => { o[h] = row[i] === undefined ? '' : row[i]; });
  return o;
}

function deleteRowsWhere_(sh, pred) {
  const rows = sh.getDataRange().getValues();
  for (let i = rows.length - 1; i >= 1; i--) if (pred(rows[i])) sh.deleteRow(i + 1);
}

/** One script-wide lock serialises every write (Sheets has no transactions). Re-entrant within one request. */
let LOCK_DEPTH = 0;

function withLock_(fn) {
  if (LOCK_DEPTH > 0) { LOCK_DEPTH++; try { return fn(); } finally { LOCK_DEPTH--; } }
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  LOCK_DEPTH = 1;
  try { return fn(); } finally { LOCK_DEPTH = 0; lock.releaseLock(); TABLE_CACHE_ = {}; dataChanged_(); }
}

/** Append-only audit trail. There is no API to edit or delete Activity rows. */
function log_(actor, action, target, details) {
  try { sheet_('Activity').appendRow([new Date(), safe_(actor), action, safe_(target), safe_(details, 2000)]); } catch (e) { console.error(e); }
  delete TABLE_CACHE_.Activity;
}

/** The last n rows of a table (the activity log grows forever; the dashboard only needs the latest). */
function readTail_(name, n) {
  const sh = sheet_(name), last = sh.getLastRow();
  if (last < 2) return [];
  const from = Math.max(2, last - n + 1);
  return sh.getRange(from, 1, last - from + 1, TABS[name].length).getValues().filter(r => r[0] !== '').map(r => rowToObj_(TABS[name], r));
}

function prop_(key) { return PropertiesService.getScriptProperties().getProperty(key); }

function json_(obj) { return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON); }

function hash_(s) { return Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, s).map(b => ('0' + (b & 255).toString(16)).slice(-2)).join(''); }

function randomCode_(n) { const c = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; let s = ''; for (let i = 0; i < n; i++) s += c[randomInt_(c.length)]; return s; }

function iso_(v) { if (!v) return ''; const d = v instanceof Date ? v : new Date(v); return isNaN(d.getTime()) ? '' : d.toISOString(); }

function num_(v) { const n = Number(v); return isFinite(n) ? n : 0; }

function esc_(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }

function userError_(message, code) { const e = new Error(message); e.userMessage = message; e.code = code || 'user'; return e; }

function cleanEmail_(v) {
  const email = String(v || '').trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 120) throw userError_('Please enter a valid email address.');
  return email;
}

/** Cleans text for the sheet: trims, limits length and stops spreadsheet formula injection. */
/** 12 345 or 6 727.50 (no currency sign): one format for emails, alerts and messages. */
function zar_(n) {
  const v = Math.round((Number(n) || 0) * 100) / 100, parts = Math.abs(v).toFixed(2).split('.');
  return (v < 0 ? '-' : '') + parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + (parts[1] !== '00' ? '.' + parts[1] : '');
}

function safe_(v, max) {
  let s = String(v == null ? '' : v).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, max || 200);
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return s;
}
