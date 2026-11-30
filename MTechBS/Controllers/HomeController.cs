using MTechBS.Data;
using MTechBS.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.RateLimiting;

namespace MTechBS.Controllers;

public class HomeController : Controller
{
    private readonly ILeadStore _leads;
    public HomeController(ILeadStore leads) => _leads = leads;

    [HttpGet("/")]          public IActionResult Index()    => View();
    [HttpGet("/services")]  public IActionResult Services() => View();
    [HttpGet("/solutions")] public IActionResult Solutions() => View();
    [HttpGet("/portfolio")] public IActionResult Portfolio() => View();
    [HttpGet("/pricing")]   public IActionResult Pricing()  => View();
    [HttpGet("/insights")]  public IActionResult Insights() => View();
    [HttpGet("/about")]     public IActionResult About()    => View();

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

    [HttpGet("/terms")]
    public IActionResult Terms() => View();

    [HttpGet("/error/{code:int?}")]
    [ResponseCache(Duration = 0, Location = ResponseCacheLocation.None, NoStore = true)]
    public IActionResult Error(int? code)
    {
        Response.StatusCode = code ?? 500;
        return View(code ?? 500);
    }
}
