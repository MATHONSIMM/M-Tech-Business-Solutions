using Microsoft.AspNetCore.Mvc;

namespace MTechBS.Controllers;

/// <summary>
/// M-Tech Operations Centre. One shell page (/portal/) runs the whole staff app in the browser (wwwroot/js/ops-app.js)
/// against the Google Apps Script backend, so it also works on GitHub Pages. Security is enforced by the backend:
/// every call needs a valid session token and the right permission.
/// </summary>
public class PortalController : Controller
{
    [HttpGet("/portal")]
    public IActionResult Index() => View("App");

    [HttpGet("/portal/login")]
    public IActionResult Login() => View();

    /// <summary>Old page addresses (before the single-page app) open the matching screen.</summary>
    [HttpGet("/portal/{section:regex(^(dashboard|leads|clients|quotations|invoices|projects|tasks|team|reports|settings)$)}/{id?}")]
    public IActionResult Legacy(string section, string? id)
    {
        var map = section == "quotations" ? "quotes" : section;
        return Redirect("/portal/#/" + map + (string.IsNullOrEmpty(id) ? "" : "/" + id));
    }

    // Client-facing portal (phase 2: still sample data)
    [HttpGet("/client")]
    public IActionResult ClientPortal() => View();

    [HttpGet("/client/login")]
    public IActionResult ClientLogin() => View();
}
