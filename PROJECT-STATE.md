# M-Tech Business Solutions — Project State

**Updated:** 2026-11-26  
**Phase:** 1 — Frontend shell complete, backend pending  
**Based on:** KCM Travel & Tours (MATHONSIMM/KCMTravel-Tours)

---

## Modules Done

### Public Site (Views/Home/)
| View | Status |
|------|--------|
| Index | ✅ Done |
| About | ✅ Done |
| Services | ✅ Done |
| Solutions | ✅ Done |
| Portfolio | ✅ Done |
| Pricing | ✅ Done |
| Insights | ✅ Done |
| Contact | ✅ Done |
| Careers | ✅ Done |
| Privacy | ✅ Done |
| Terms | ✅ Done |

### Staff Portal (Views/Portal/)
| View | Status |
|------|--------|
| Login | ✅ Done |
| Dashboard | ✅ Done — demo data shown when API_URL not set |
| Leads | ✅ Done |
| LeadDetail | ✅ Done |
| Clients | ✅ Done |
| ClientDetail | ✅ Done |
| Quotations | ✅ Done |
| QuotationDetail | ✅ Done — VAT 15% separated |
| Invoices | ✅ Done |
| InvoiceDetail | ✅ Done — finance-sensitive, banking details backend-only |
| Projects | ✅ Done |
| ProjectDetail | ✅ Done — progress bar, task table |
| Tasks | ✅ Done |
| Team | ✅ Done |
| Reports | ✅ Done — period selector, KPI row |
| Settings | ✅ Done — banking details note: backend-only |
| ClientLogin | ✅ Done |
| ClientPortal | ✅ Done — section-switching, client view |
| Account, Admin, Partners, Rate | ✅ Stub — "coming soon" |
| _PortalLayout | ✅ Done — injects MTECH_API_URL/DEMO flags |

### JavaScript
| File | Status |
|------|--------|
| site.js | ✅ Done — nav, header scroll, smooth scroll, alert dismiss, contact form guard |
| portal.js | ✅ Done — MtechApi, all module loaders, demo fallback, page routing |

### CSS
| File | Status |
|------|--------|
| site.css | ✅ Done — all portal classes added (toolbar, detail-grid, timeline, badges, etc.) |

---

## Open / Pending

### Phase 1 Remaining
- [ ] `dotnet build` on PC to confirm zero CS errors
- [ ] Copy project to `C:\Streamlit Apps\M-TECH BUSINESS SOLUTIONS` via device bridge

### Phase 2 — Backend (Google Apps Script)
- [ ] `scripts/build_backend.py` — concatenate modules into `dist/MTech-Backend.gs`
- [ ] Modules: `Security.gs` (auth, sessions, roles), `Leads.gs`, `Clients.gs`, `Quotations.gs`, `Invoices.gs`, `Projects.gs`, `Tasks.gs`, `Team.gs`, `Reports.gs`, `Settings.gs`, `Demo.gs`
- [ ] Google Sheet tabs: Leads, Clients, Quotations, QuoteLines, Invoices, InvoiceLines, Payments, Projects, Tasks, Team, AuditLog, OpsSettings
- [ ] Deploy script → get `/exec` URL → set `ApiUrl` in appsettings.json
- [ ] Mock server (`backend/dev/mock-server.js`) for local testing
- [ ] API test suite (`test-api.js`)

### Phase 3 — Deployment
- [ ] Create GitHub repo (suggested: `MTech-Business-Solutions` on MATHONSIMM account)
- [ ] `python3 scripts/export_static.py` — static export with CSP meta tags
- [ ] GitHub Pages workflow
- [ ] Confirm with Mphikeleli: business phone, WhatsApp, real email, final logo

---

## Security Constraints (must remain in all phases)
- No secrets in code or repo — Script Properties / appsettings (never committed) only
- Banking details stored backend-only
- Auth credentials never in Google Sheets
- Access controlled server-side, not by hiding nav items
- Finance routes restricted to Finance + Manager + Admin roles
- Demo data always labelled "(demo)", removable, never presented as real clients

---

## Key Config
- Brand palette: navy `#0f172a`, blue `#1d4ed8`, cyan `#06b6d4`, slate `#334155`
- Font: Inter (self-hosted via @font-face)
- Currency: ZAR `R12 345` (non-breaking space, never toLocaleString)
- VAT: 15% — shown as separate line in quotation/invoice
- Date format: `en-ZA` locale `{day:'numeric', month:'short', year:'numeric'}`
- Token: `sessionStorage.getItem('mtech_token')`
- API: `Content-Type: text/plain` to avoid CORS preflight
- Roles: Administrator, Manager, Developer/Consultant, Finance, Read-only

---

## Test Commands (once .NET installed on PC)
```bash
dotnet build
dotnet run   # → https://localhost:5001/portal/login
# demo mode: no API_URL set → shows DEMO data on dashboard
```

## Deploy Commands (Phase 3)
```bash
python3 scripts/export_static.py
git push origin main
# GitHub Actions publishes to GitHub Pages
```
