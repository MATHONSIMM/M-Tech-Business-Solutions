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
