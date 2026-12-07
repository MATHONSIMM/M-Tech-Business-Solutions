# M-Tech Business Solutions: website and Operations Centre

ASP.NET Core 8 MVC application.

- **Public website**: Home, About, Services, Solutions, Portfolio, Pricing, Insights (with article pages), Contact, Careers, Privacy, Terms.
- **Operations Centre** (`/portal/login`): dashboard with charts, leads, clients, quotations, invoices, projects, tasks, team, reports, settings.
- **Client portal** (`/client/login`).

## Run it

1. Open `MTechBS.sln` in Visual Studio 2022 (17.8+) and press F5, or run `dotnet run --project MTechBS`.
2. Open the URL it prints. Staff sign-in is at `/portal/login`.

Until the Google Apps Script backend is connected (`Site:ApiUrl` in `appsettings.json`), the Operations Centre runs in **demo mode**: signing in opens the workspace with sample records marked "(demo)". They are not real clients or money.

## Where to change things

| What | Where |
|---|---|
| Company name, email, phone, WhatsApp, hours, social links, backend URL | `MTechBS/appsettings.json` → `Site` |
| Services, industries, portfolio, prices, FAQs, articles | `MTechBS/Data/Content.cs` |
| Colours, fonts, layout | `MTechBS/wwwroot/css/site.css` (public) and `portal.css` (Operations Centre) |
| Demo data in the Operations Centre | `MTechBS/wwwroot/js/portal.js` → `DEMO` |
| Photos and logo | `scripts/prepare_assets.py` builds `wwwroot/images/photos` and `wwwroot/images/brand` from the photo pack and the logo |

The phone number and WhatsApp are hidden on the site while they are still the `000 000 0000` placeholder.

## Security notes

- Security headers and a Content-Security-Policy are set in `Program.cs`; no inline scripts are used.
- The contact form has anti-forgery protection, a honeypot field, rate limiting and a POPIA consent box. Enquiries are saved to `App_Data/enquiries.json` locally (not committed).
- No secrets live in the code. The backend URL is public by design; the backend checks every request.

## Operations Centre (staff back office)

`/portal/` is M-Tech's Operations Centre: leads, clients, projects and tasks, systems (with live links and status checks), support tickets, quotations, invoices, payments, 24-month subscriptions and care plans with monthly billing, reports, team and access profiles, and an activity log.

- **Backend:** Google Apps Script + Google Sheet (`backend/apps-script/`). Paste `backend/apps-script/dist/MTech-Backend.gs`; steps in [`backend/SETUP.md`](backend/SETUP.md).
- **Front end:** `frontend/ops-app.src.js` → `MTechBS/wwwroot/js/ops-app.js` (built by `scripts/build_backend.py`), sign-in in `wwwroot/js/ops-login.js`, API connector in `wwwroot/js/ops-api.js`.
- **Demo mode:** while `Site:ApiUrl` is empty, the same backend code runs in the browser (`wwwroot/js/demo-backend.js`, data in localStorage) with M-Tech's real projects and systems plus sample records marked "(demo)". Demo sign-in: `demo@mtech.test` / `Demo-pass-2026` (only exists in the browser demo).
- **Tests:** `node backend/dev/mock-server.js` then `node backend/dev/test-api.js` (61 API tests); browser tests with Playwright.
