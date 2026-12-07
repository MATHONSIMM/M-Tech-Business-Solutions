namespace MTechBS.Data;

/// <summary>
/// Public website content in one place: services, industries, portfolio, pricing and insights.
/// Edit the text here; the views only lay it out.
/// </summary>
public static class Content
{
    public record Service(string Slug, string Name, string Short, string Intro, string Image, string Icon, string[] Includes, string Outcome);
    public record Industry(string Slug, string Name, string Image, string Problem, string[] Solutions, string? CaseStudy = null);
    public record Project(string Slug, string Name, string Client, string Category, string Summary, string ImageDesktop, string? ImageMobile, string[] Features, string Link, string Year);
    public record Package(string Name, int Price, string For, string[] Features, bool Popular = false);
    public record Extra(string Name, int Price, string Summary, string Icon);
    public record Insight(string Slug, string Title, string Category, string Image, DateTime Date, int Minutes, string Excerpt, string[] Body);
    public record Faq(string Q, string A);

    public static readonly Service[] Services =
    {
        new("websites", "Website Development", "Fast, modern and search-ready websites.",
            "Websites that load quickly on South African mobile data, show up on Google and turn visitors into enquiries.",
            "web-development", "monitor",
            new[] { "Company and brochure websites", "Online shops with cart and checkout", "Booking and enquiry forms", "Search engine basics built in", "Installable on phones", "Hosting and domain set-up" },
            "A site you're proud to send people to, that brings in enquiries."),
        new("systems", "Software & Business Systems", "Custom systems that run your operations.",
            "Staff dashboards, client portals and back-office systems built around how your team actually works.",
            "datacenter", "code",
            new[] { "Enquiry and lead tracking", "Quotations and invoices as PDF", "Staff roles and approvals", "Client and partner portals", "Payments and balances", "Audit trail of every change" },
            "Less admin, fewer spreadsheets, and one place for every job."),
        new("data", "Data & Business Intelligence", "Dashboards that show what's working.",
            "We connect your figures into clear dashboards so you can see sales, workload and cash flow at a glance.",
            "growth-analytics", "chart",
            new[] { "KPI dashboards", "Monthly management reports", "Sales and pipeline analysis", "Data cleaning and modelling", "Excel and Google Sheets automation", "Forecasting" },
            "Decisions based on numbers you trust, not guesswork."),
        new("automation", "Automation & AI", "Streamline processes and save hours.",
            "We find the repetitive work in your business and automate it, from document generation to customer follow-ups.",
            "ai-automation", "cpu",
            new[] { "Automatic quotes, invoices and reminders", "WhatsApp and email notifications", "Chat assistants for websites", "Document and report generation", "Workflow approvals", "Integration between your tools" },
            "Your team spends its time on customers, not copy-and-paste."),
        new("strategy", "Business Strategy & Blueprints", "Turn ideas into a clear plan.",
            "Before anything is built, we map your processes and write a practical technology blueprint with costs and phases.",
            "consulting-meeting", "compass",
            new[] { "Process mapping", "Technology roadmap", "System requirements and scope", "Budget and phasing", "Supplier and tool selection", "Launch and training plan" },
            "A plan everyone understands, with a budget you can approve."),
    };

    public static readonly Industry[] Industries =
    {
        new("construction", "Construction", "construction",
            "Quotes, site photos and job progress scattered across WhatsApp groups.",
            new[] { "Company website with project gallery", "Online shop for made-to-order products", "Quote requests sent straight to WhatsApp", "Job and installation tracking" }, "wimva"),
        new("travel", "Travel & Tourism", "travel",
            "Enquiries arrive on WhatsApp, email and phone, and nobody can see who is handling what.",
            new[] { "Tour catalogue and online booking", "Chat assistant that suggests trips", "Staff Operations Centre with tickets", "Quotation PDFs and partner payouts" }, "kcm"),
        new("retail", "Retail", "retail",
            "Stock, orders and customers kept in separate places.",
            new[] { "Online store with cart and checkout", "Stock and order tracking", "Customer accounts and order history", "Sales dashboards" }),
        new("hospitality", "Hospitality", "hospitality",
            "Bookings and guest requests handled by phone and paper.",
            new[] { "Booking and reservation forms", "Menus and specials that are easy to update", "Guest feedback and ratings", "Staff rosters and tasks" }),
        new("professional", "Professional Services", "partnership",
            "Client work tracked in email threads and spreadsheets.",
            new[] { "Client portal for documents and progress", "Time, quotes and invoices", "Lead and proposal pipeline", "Automated reminders" }),
        new("small-business", "Small Businesses", "corporate-architecture",
            "Too many manual steps for a small team.",
            new[] { "A professional website that wins trust", "Simple enquiry and quote tracking", "Automated follow-ups", "Monthly performance report" }),
        new("healthcare", "Healthcare", "healthcare",
            "Appointments and patient communication still manual.",
            new[] { "Appointment request forms", "Practice information website", "Reminder messages", "POPIA-aware data handling" }),
    };

    public static readonly Project[] Projects =
    {
        new("kcm-travel", "KCM Travel & Tours", "KCM Travel Tours (Pty) Ltd, Mbombela", "Systems",
            "A travel website with online booking, a trip-planning chat assistant, a partner programme and a full staff Operations Centre with tickets, quotation PDFs, payments and approvals.",
            "kcm-operations", null,
            new[] { "Online booking with live prices", "Operations Centre with 20-step ticket lifecycle", "Quotation PDF and email", "Staff roles, approvals and two-step sign-in" },
            "https://mathonsimm.github.io/KCMTravel-Tours/", "2026"),
        new("kcm-booking", "KCM online booking", "KCM Travel Tours (Pty) Ltd", "Websites",
            "A five-step booking form that recalculates the price in rand as the traveller chooses dates, guests and extras.",
            "kcm-booking", null,
            new[] { "Five-step booking", "Live price in rand", "Reference number on confirmation", "WhatsApp hand-over to a consultant" },
            "https://mathonsimm.github.io/KCMTravel-Tours/", "2026"),
        new("wimva-website", "WIMVA Projects website", "WIMVA Projects (Pty) Ltd, Gauteng", "Websites",
            "A rebuilt company website for an aluminium, glass, steel and construction business: sharp project photography, service pages, dark mode and an installable app.",
            "wimva-home", "wimva-mobile",
            new[] { "Services menu with eight service pages", "Project gallery with filters", "Dark mode and offline app", "Animated WhatsApp contact button" },
            "https://mathonsimm.github.io/wimva-projects-pty-ltd/", "2026"),
        new("wimva-shop", "WIMVA online shop", "WIMVA Projects (Pty) Ltd", "Systems",
            "A made-to-order shop with search, filters, a cart, 'from' prices for sized products and checkout to WhatsApp with order numbers.",
            "wimva-shop", null,
            new[] { "Search, filters and sorting", "Cart with running total", "Order requests with order numbers", "Customer accounts" },
            "https://mathonsimm.github.io/wimva-projects-pty-ltd/shop.html", "2026"),
        new("mtech-operations", "M-Tech Operations Centre", "M-Tech Business Solutions (our own system)", "Dashboards",
            "Our own operations system: leads, clients, quotations, invoices, projects and tasks in one dashboard with live charts.",
            "mtech-operations", null,
            new[] { "Lead pipeline", "Quotes and invoices", "Project progress", "Team workload" },
            "/portal/login", "2026"),
    };

    public static readonly Package[] Packages =
    {
        new("Starter Website", 7500, "New businesses that need a professional presence",
            new[] { "Modern design", "Mobile responsive", "Up to 5 pages", "Contact form to WhatsApp or email", "Basic search engine set-up", "1 month support" }),
        new("Professional Website", 15000, "Growing businesses that want leads from Google",
            new[] { "Everything in Starter", "Up to 12 pages", "Blog or news section", "Project or product gallery", "Analytics and full SEO set-up", "3 months support" }, true),
        new("E-commerce Website", 25000, "Businesses selling online",
            new[] { "Online store and cart", "Product and stock management", "Customer accounts", "Order management", "Payment gateway set-up", "Priority support" }),
    };

    public static readonly Extra[] Extras =
    {
        new("Business System", 20000, "Operations portal with roles, tickets or leads, quotations and invoices.", "code"),
        new("Data Dashboard", 12000, "KPI dashboard connected to your data, refreshed automatically.", "chart"),
        new("Automation Project", 8000, "One automation that removes a manual process end to end.", "cpu"),
        new("Strategy Blueprint", 4500, "A written technology roadmap with scope, costs and phases.", "compass"),
    };

    public static readonly Faq[] PricingFaq =
    {
        new("Are these prices fixed?", "They're starting prices for a typical project. You get a written quote once we understand what you need; some projects cost less, some more."),
        new("How do payments work?", "Work starts after a deposit. The rest is split over agreed milestones, so you only pay as you see progress."),
        new("What does support include?", "Fixes, small content updates and help with questions. New features are quoted separately."),
        new("Do you work outside Johannesburg?", "Yes. We work with clients across South Africa, mostly by video call, with site visits in Gauteng."),
        new("How long does a project take?", "A starter website usually takes 2 to 3 weeks, a professional site 3 to 5 weeks, and a business system 6 to 12 weeks."),
    };

    public static readonly Insight[] Insights =
    {
        new("power-of-business-automation", "The power of business automation", "Automation", "ai-automation", new DateTime(2026, 12, 6), 5,
            "Most small businesses lose hours a week to copy-and-paste. Here's how to find those hours and get them back.",
            new[] {
                "Every business has jobs that follow the same steps every time: typing a quote, sending a reminder, updating a spreadsheet after a payment. Each one only takes a few minutes, but together they eat days every month.",
                "Start by listing the tasks your team repeats each week. For each one, note how often it happens, how long it takes, and what goes wrong when it's rushed. The best first automation is frequent, boring and easy to get wrong.",
                "Common wins for South African small businesses are quotations generated from a form, invoice reminders sent on a schedule, and enquiries from the website landing in one list instead of three inboxes.",
                "Automation doesn't have to be expensive. Many of these jobs can run on tools you already pay for, such as Google Workspace, with a small amount of custom code.",
                "Measure before and after. If a quote took 25 minutes and now takes 3, that's the business case, and it tells you which process to automate next."
            }),
        new("why-every-business-needs-a-website", "Why every business needs a website", "Websites", "web-development", new DateTime(2026, 12, 6), 4,
            "Social media pages come and go. A website is the one place online that you own and control.",
            new[] {
                "Customers check you online before they call. If all they find is a Facebook page with old posts, many will move on to a competitor who looks more established.",
                "A website works for you around the clock: it answers the common questions, shows your work, and collects enquiries while you're on site or asleep.",
                "It also helps you show up on Google when people search for what you do in your area. Social media posts rarely do that.",
                "A good small-business website doesn't need dozens of pages. It needs clear services, real photos of your work, prices or 'from' prices where possible, and an easy way to get in touch, including WhatsApp.",
                "Most importantly, you own it. Platforms change their rules; your website stays yours."
            }),
        new("building-a-digital-strategy-for-growth", "Building a digital strategy for growth", "Strategy", "global-network", new DateTime(2026, 12, 6), 6,
            "Buying software is easy. Choosing the right systems in the right order is where growth comes from.",
            new[] {
                "A digital strategy is simply a plan for which systems you'll use, why, and in what order. Without one, businesses end up paying for tools that don't talk to each other.",
                "Begin with your goals for the next 12 months: more leads, faster quoting, better cash flow, less admin. Each goal points to a different first project.",
                "Then map how work flows today, from the first enquiry to the final payment. The handovers, where information is retyped or lost, are where systems help most.",
                "Phase the work. A website and enquiry tracking might come first, quotations and invoices second, and reporting third. Each phase should pay for itself before the next begins.",
                "Finally, decide who owns each system inside your business. Technology only works when someone is responsible for keeping it used and up to date."
            }),
        new("dashboards-that-drive-decisions", "Dashboards that drive decisions", "Data", "growth-analytics", new DateTime(2026, 12, 6), 5,
            "A dashboard should answer a question in five seconds. If it doesn't, it's decoration.",
            new[] {
                "Owners often ask for 'a dashboard' when what they need is three numbers they can trust: money in, work in progress and what needs attention today.",
                "Start with the decisions you make every week, then choose the figures that inform them. Everything else can live in a monthly report.",
                "Data quality matters more than design. A beautiful chart built on inconsistent spreadsheets will mislead you.",
                "Keep the dashboard close to where work happens. When staff update records in the system, the dashboard updates itself and nobody has to compile a report."
            }),
    };

    public static Insight? FindInsight(string slug) => Insights.FirstOrDefault(i => i.Slug == slug);
    public static Service? FindService(string slug) => Services.FirstOrDefault(s => s.Slug == slug);
    public static Industry? FindIndustry(string slug) => Industries.FirstOrDefault(i => i.Slug == slug);

    /// <summary>Portfolio projects that show each service in practice.</summary>
    public static readonly Dictionary<string, string[]> ServiceWork = new()
    {
        ["websites"] = new[] { "wimva-website", "kcm-booking" },
        ["systems"] = new[] { "kcm-travel", "wimva-shop" },
        ["data"] = new[] { "mtech-operations", "kcm-travel" },
        ["automation"] = new[] { "kcm-travel", "wimva-shop" },
        ["strategy"] = new[] { "kcm-travel", "mtech-operations" },
    };

    /// <summary>Services that usually make up the solution for each industry.</summary>
    public static readonly Dictionary<string, string[]> IndustryServices = new()
    {
        ["construction"] = new[] { "websites", "systems", "automation" },
        ["travel"] = new[] { "systems", "automation", "websites" },
        ["retail"] = new[] { "websites", "data", "systems" },
        ["hospitality"] = new[] { "websites", "automation", "data" },
        ["professional"] = new[] { "systems", "automation", "data" },
        ["small-business"] = new[] { "websites", "strategy", "automation" },
        ["healthcare"] = new[] { "websites", "automation", "strategy" },
    };
    public static Project? FindProject(string slug) => Projects.FirstOrDefault(p => p.Slug == slug);
    public static string Rand(int amount) => "R" + amount.ToString("#,0", System.Globalization.CultureInfo.InvariantCulture).Replace(",", "\u00a0");
}
