# M-Tech Operations Centre: connect the Google backend

The Operations Centre (`/portal/`) runs on GitHub Pages. Its data lives in a **Google Sheet** that you own, behind a **Google Apps Script web app** (free, like KCM). Until you connect it, the portal runs a demo in the browser.

You need: the Google account that should own M-Tech's data (for example the M-Tech Gmail). It takes about 15 minutes.

## 1. Create the Sheet and paste the backend

1. Go to <https://sheets.google.com> and create a blank spreadsheet. Name it **M-Tech Operations**.
2. In the Sheet: **Extensions → Apps Script**.
3. Delete everything in `Code.gs`. Open `backend/apps-script/dist/MTech-Backend.gs` from this repository (on GitHub: open the file, click **Raw**, select all, copy) and paste it into `Code.gs`. Click **Save**.
4. In the Apps Script editor, open **Project settings** (gear icon) and set **Time zone** to *(GMT+02:00) Johannesburg*.

## 2. Run setup (once)

1. At the top of the editor choose the function **setup** and click **Run**.
2. Google asks for permission. Choose your account → **Advanced** → **Go to (project name)** → **Allow**. (It needs the Sheet, sending email for sign-in codes, and fetching your websites for the status check.)
3. When it finishes, the log says *Setup complete. Owner (super admin): your-email*. That Google account's email is now the **super admin**.
4. Go back to the Sheet and reload it. A menu **M-Tech Admin** appears. Click **M-Tech Admin → Load our current projects and systems**. This adds KCM Travel & Tours, WIMVA Projects and M-Tech's own website and Operations Centre, with their open tasks.

## 3. Deploy as a web app

1. In the Apps Script editor: **Deploy → New deployment**.
2. Click the gear next to *Select type* → **Web app**.
3. Description: `M-Tech Operations 1.0`. **Execute as: Me**. **Who has access: Anyone**. (Anyone can reach the address, but every action needs a signed-in staff session; sign-in is protected by passwords and an authenticator app.)
4. Click **Deploy** and copy the **Web app URL** (ends in `/exec`).

## 4. Connect the website

Send the `/exec` URL to Claude (or put it in `MTechBS/appsettings.json` → `Site:ApiUrl` yourself and push). After the GitHub Pages deploy:

- `/portal/` uses the real backend (the demo banner disappears).
- The website contact form sends enquiries straight into **Leads**, and the team gets an email.

## 5. First sign-in (super admin)

1. Open `https://mathonsimm.github.io/M-Tech-Business-Solutions/portal/`.
2. Click **Forgot or set password**, enter the owner email, and use the 6-digit code from your email to choose a password.
3. Set up an authenticator app (Google Authenticator or Microsoft Authenticator): scan the QR code, enter the code.
4. **Save the 8 recovery codes** somewhere safe (password manager). Each works once if you lose your phone.

## 6. Add your team

**Team and access → New staff account**: name, email, optional username, one or more access profiles (Administrator, Manager, Finance, Developer/Consultant, Sales, Read-only) and a temporary password. Give the temporary password to them privately. At first sign-in they choose their own password; if their profile can manage people, verify payments, change settings or delete records, they also set up an authenticator app.

## 7. Settings

**Settings** in the portal: company name, registration and VAT numbers, address, **bank details** (printed on invoices), payment terms (default 7 days), quotation validity (default 30 days) and whether you are VAT registered. These are stored in the private Sheet, never in the website code.

## Optional

- **Daily system check:** Sheet menu **M-Tech Admin → Turn on daily system check**. Every morning each live system's address is checked; you get an email if one doesn't respond.
- **Try with sample data:** **M-Tech Admin → Load demo data**. Every sample record is marked "(demo)". Remove it all with **Remove demo data**.

## Updating the backend later

When Claude sends a new version: paste the new `MTech-Backend.gs` over `Code.gs`, save, then **Deploy → Manage deployments → (your deployment) → Edit (pencil) → Version: New version → Deploy**. The `/exec` URL stays the same. If new columns were added, run **setup** once more (it only adds what is missing).

## Security notes

- No passwords, keys or bank details are in the code or on GitHub. Keys live in Apps Script *Script properties*; settings live in the Sheet.
- Passwords are hashed with Argon2id. Sessions use random tokens; only a hash is stored.
- Every action is checked against the person's permissions on the server.
- The **Activity** tab is an audit log of every change. Do not edit it by hand.
- Do not share the Sheet with people who should not see all the data. Staff use the portal, not the Sheet.

## For developers

```
python3 scripts/build_backend.py          # builds dist/MTech-Backend.gs, wwwroot/js/demo-backend.js, wwwroot/js/ops-app.js
node backend/dev/mock-server.js           # the backend on http://127.0.0.1:8787 with in-memory Google services
node backend/dev/test-api.js              # 61 API tests (start the mock with DOWN_URLS=https://down.example.com/)
Site__ApiUrl=http://127.0.0.1:8787 bash scripts/run_local.sh "…"   # the site against the mock backend
```
