using Microsoft.AspNetCore.Mvc;

namespace MTechBS.Controllers;

/// <summary>
/// M-Tech staff portal pages. All data is fetched from the Google Apps Script backend
/// by browser-side JavaScript, so these are thin shell pages that work on GitHub Pages too.
/// Security is enforced by the backend: a valid session token is required for every API call.
/// </summary>
public class PortalController : Controller
{
    // ── Authentication ──────────────────────────────────────────────────────────
    [HttpGet("/portal")]
    public IActionResult Index() => RedirectToAction(nameof(Login));

    [HttpGet("/portal/login")]
    public IActionResult Login() => View();

    // ── Dashboard ───────────────────────────────────────────────────────────────
    [HttpGet("/portal/dashboard")]
    public IActionResult Dashboard() => View();

    // ── Leads ───────────────────────────────────────────────────────────────────
    [HttpGet("/portal/leads")]
    public IActionResult Leads() => View();

    [HttpGet("/portal/leads/{id}")]
    public IActionResult LeadDetail(string id) { ViewData["LeadId"] = id; return View(); }

    // ── Clients ─────────────────────────────────────────────────────────────────
    [HttpGet("/portal/clients")]
    public IActionResult Clients() => View();

    [HttpGet("/portal/clients/{id}")]
    public IActionResult ClientDetail(string id) { ViewData["ClientId"] = id; return View(); }

    // ── Quotations ──────────────────────────────────────────────────────────────
    [HttpGet("/portal/quotations")]
    public IActionResult Quotations() => View();

    [HttpGet("/portal/quotations/{id}")]
    public IActionResult QuotationDetail(string id) { ViewData["QuoteId"] = id; return View(); }

    // ── Invoices ────────────────────────────────────────────────────────────────
    [HttpGet("/portal/invoices")]
    public IActionResult Invoices() => View();

    [HttpGet("/portal/invoices/{id}")]
    public IActionResult InvoiceDetail(string id) { ViewData["InvoiceId"] = id; return View(); }

    // ── Projects ────────────────────────────────────────────────────────────────
    [HttpGet("/portal/projects")]
    public IActionResult Projects() => View();

    [HttpGet("/portal/projects/{id}")]
    public IActionResult ProjectDetail(string id) { ViewData["ProjectId"] = id; return View(); }

    // ── Tasks ───────────────────────────────────────────────────────────────────
    [HttpGet("/portal/tasks")]
    public IActionResult Tasks() => View();

    // ── Team ────────────────────────────────────────────────────────────────────
    [HttpGet("/portal/team")]
    public IActionResult Team() => View();

    // ── Reports ─────────────────────────────────────────────────────────────────
    [HttpGet("/portal/reports")]
    public IActionResult Reports() => View();

    // ── Settings / Admin ────────────────────────────────────────────────────────
    [HttpGet("/portal/settings")]
    public IActionResult Settings() => View();

    // ── Client-facing portal ────────────────────────────────────────────────────
    [HttpGet("/client")]
    public IActionResult ClientPortal() => View();

    [HttpGet("/client/login")]
    public IActionResult ClientLogin() => View();
}
