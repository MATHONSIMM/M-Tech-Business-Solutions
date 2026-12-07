// Renders the pricing brochure and the terms page to PDF (needs the site running locally).
// Usage: node scripts/make_pdfs.js http://127.0.0.1:5300 MTechBS/wwwroot/files
const { chromium } = require('playwright-core');
const [base, out] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const p = await b.newPage();
  await p.goto(base + '/brochure', { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  await p.pdf({ path: out + '/M-Tech-Pricing-Brochure.pdf', preferCSSPageSize: true, printBackground: true });
  await p.goto(base + '/terms', { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  await p.pdf({
    path: out + '/M-Tech-Terms-and-Policies.pdf', format: 'A4', printBackground: true, preferCSSPageSize: true,
    displayHeaderFooter: true, headerTemplate: '<div></div>',
    footerTemplate: '<div style="width:100%;font-size:7.5pt;color:#64748b;padding:0 15mm;display:flex;justify-content:space-between;font-family:Arial"><span>M-Tech Business Solutions &middot; Terms, Policies and Agreements &middot; v1.0, 7 December 2026</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>'
  });
  await b.close(); console.log('pdfs written');
})();
