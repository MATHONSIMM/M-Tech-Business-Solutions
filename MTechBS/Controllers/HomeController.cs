using MTechBS.Data;
using MTechBS.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.RateLimiting;
using Microsoft.Extensions.Options;

namespace MTechBS.Controllers;

public class HomeController : Controller
{
    private readonly ILeadStore _leads;
    private readonly SiteSettings _site;
    public HomeController(ILeadStore leads, IOptions<SiteSettings> site) { _leads = leads; _site = site.Value; }

    [HttpGet("/")]          public IActionResult Index()    => View();
    [HttpGet("/services")]  public IActionResult Services() => View();
    [HttpGet("/solutions")] public IActionResult Solutions() => View();

    [HttpGet("/services/{slug}")]
    public IActionResult Service(string slug)
    {
        var s = MTechBS.Data.Content.FindService(slug);
        return s is null ? NotFound() : View(s);
    }

    /// <summary>Print layout of the pricing brochure (rendered to PDF by scripts/make_pdfs.sh; not in the sitemap).</summary>
    [HttpGet("/brochure")] public IActionResult Brochure() => View();

    [HttpGet("/solutions/{slug}")]
    public IActionResult Industry(string slug)
    {
        var i = MTechBS.Data.Content.FindIndustry(slug);
        return i is null ? NotFound() : View(i);
    }
    [HttpGet("/portfolio")] public IActionResult Portfolio() => View();
    [HttpGet("/pricing")]   public IActionResult Pricing()  => View();
    [HttpGet("/insights")]  public IActionResult Insights() => View();
    [HttpGet("/about")]     public IActionResult About()    => View();
    [HttpGet("/careers")]   public IActionResult Careers()  => View();

    [HttpGet("/insights/{slug}")]
    public IActionResult Insight(string slug)
    {
        var post = MTechBS.Data.Content.FindInsight(slug);
        return post is null ? NotFound() : View(post);
    }

    [HttpGet("/insights/guides/{slug}")]
    public IActionResult Guide(string slug)
    {
        var g = MTechBS.Data.Content.FindGuide(slug);
        return g is null ? NotFound() : View(g);
    }

    [HttpGet("/insights/tools/{slug}")]
    public IActionResult Tool(string slug)
    {
        var t = MTechBS.Data.Content.FindTool(slug);
        return t is null ? NotFound() : View(t);
    }

    [HttpGet("/contact")]
    public IActionResult Contact() => View(new ContactEnquiry());

    [HttpPost("/contact"), ValidateAntiForgeryToken, EnableRateLimiting("forms")]
    public async Task<IActionResult> Contact(ContactEnquiry model)
    {
        // Honeypot
        if (!string.IsNullOrEmpty(model.Website)) return RedirectToAction(nameof(Contact));
        if (!ModelState.IsValid) return View(model);
        await _leads.SaveEnquiryAsync(model);
        TempData["EnquirySent"] = model.Name.Split(' ')[0];
        return RedirectToAction(nameof(Contact));
    }

    [HttpGet("/privacy")]
    public IActionResult Privacy() => View();

    /// <summary>Private page where a client reads and accepts a quotation (link from the quotation email; not in the sitemap).</summary>
    [HttpGet("/accept")] public IActionResult Accept() => View();

    /// <summary>Live demo of the M-Tech business system: pick an industry and explore it with sample data.</summary>
    [HttpGet("/demo")] public IActionResult Demo() => View();

    [HttpGet("/terms")]
    public IActionResult Terms() => View();

    [HttpGet("/sitemap.xml")]
    public IActionResult Sitemap()
    {
        var b = _site.BaseUrl.TrimEnd('/');
        var paths = new[] { "/", "/about", "/services", "/solutions", "/portfolio", "/pricing", "/demo", "/insights", "/contact", "/careers", "/privacy", "/terms" }
            .Concat(MTechBS.Data.Content.Services.Select(s => "/services/" + s.Slug))
            .Concat(MTechBS.Data.Content.Industries.Select(i => "/solutions/" + i.Slug))
            .Concat(MTechBS.Data.Content.Insights.Select(i => "/insights/" + i.Slug))
            .Concat(MTechBS.Data.Content.Guides.Select(g => "/insights/guides/" + g.Slug))
            .Concat(MTechBS.Data.Content.Tools.Select(t => "/insights/tools/" + t.Slug));
        var xml = "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\">"
            + string.Concat(paths.Select(p => $"<url><loc>{b}{p}</loc></url>")) + "</urlset>\n";
        return Content(xml, "application/xml");
    }

    [HttpGet("/robots.txt")]
    public IActionResult Robots() => Content($"User-agent: *\nDisallow: /portal\nDisallow: /client\nSitemap: {_site.BaseUrl.TrimEnd('/')}/sitemap.xml\n", "text/plain");

    [HttpGet("/error/{code:int?}")]
    [ResponseCache(Duration = 0, Location = ResponseCacheLocation.None, NoStore = true)]
    public IActionResult Error(int? code)
    {
        Response.StatusCode = code ?? 500;
        return View(code ?? 500);
    }
}
