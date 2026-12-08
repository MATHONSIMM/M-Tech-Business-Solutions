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
    /// <summary>Once-off website package. Price is the starting price in rand; From = shown as "From R…".</summary>
    public record Package(string Name, int Price, bool From, string For, string[] Features, string BestFor, string Icon, bool Popular = false);
    /// <summary>24-month managed lease-to-own plan. Onboarding null = custom.</summary>
    public record Plan(string Name, int Monthly, bool From, int? Onboarding, string For, string[] Features, string Icon, bool Popular = false)
    {
        public const int Term = 24;
        public int? TermFees => From ? null : Monthly * Term;
        public int? Total => From || Onboarding is null ? null : Monthly * Term + Onboarding;
    }
    public record CarePlan(string Name, int Monthly, bool From, string Summary, string[] Features);
    public record AddOn(string Name, int Min, int? Max, string Unit = "");
    public record Exclusion(string Item, string Treatment);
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
            "The system we run M-Tech on: website requests from M-Tech Assist, quotations clients accept online, projects that set themselves up, invoices, subscriptions and live reports. Try it with sample data for your industry.",
            "mtech-operations", null,
            new[] { "Website requests by email or WhatsApp", "Online quotation acceptance", "Automatic projects and invoices", "Sales funnel and revenue dashboard" },
            "/demo", "2026"),
    };

    // Pricing source: "M-Tech Business Solutions Pricing & Packages" (Dec 2026). Add-ons and hosting-only from the
    // Commercial & Pricing Framework. All prices are indicative starting prices in ZAR.
    public static readonly Package[] Packages =
    {
        new("M-Tech Starter", 6500, false, "Startups, sole proprietors and small businesses establishing a professional online presence.",
            new[] { "Up to 5 pages: Home, About, Services, Contact and one more", "Professional mobile-responsive design", "WhatsApp integration and contact/enquiry form",
                    "Google Maps and social media links", "Basic on-page SEO", "Basic performance and security checks", "Cross-device testing, launch assistance and handover" },
            "Businesses needing a credible online presence without complex functionality.", "monitor"),
        new("M-Tech Professional", 11500, false, "Growing businesses needing a stronger digital presence and more ways to generate enquiries.",
            new[] { "Up to 10 pages with customised design and user experience", "Services or product showcase", "Advanced enquiry and quote-request forms",
                    "Testimonials and portfolio sections", "WhatsApp, Google Maps and social media integration", "Google Analytics and Search Console set-up",
                    "Basic SEO and performance optimisation", "Security and cross-device testing, handover and documentation" },
            "Established small businesses and SMEs seeking more enquiries.", "rocket", true),
        new("M-Tech Premium", 18500, false, "Established businesses seeking a distinctive, polished digital experience.",
            new[] { "Up to 15 pages with premium custom UI/UX design", "Advanced service and product presentation", "Custom interactive website sections",
                    "Advanced enquiry and lead-capture forms", "Booking or quotation request interface", "Portfolio and case-study sections",
                    "Enhanced SEO and performance optimisation", "Analytics and Search Console set-up", "Enhanced security and deployment testing, handover and documentation" },
            "Established SMEs, professional firms and businesses investing in their brand.", "star"),
        new("M-Tech Custom Solutions", 25000, true, "Businesses requiring a website with specialised functionality or integrations.",
            new[] { "Custom-designed website and tailored user journeys", "Custom front-end components and interactive experiences", "Agreed external platform or service integrations",
                    "Complex enquiry or booking interfaces", "Technical architecture and deployment planning", "Testing, documentation and handover" },
            "Tailored projects. Full backend applications and business systems are assessed and quoted separately.", "layers"),
    };

    public static readonly Plan[] Plans =
    {
        new("M-Tech Launch", 699, false, 1500, "Startups and small businesses needing a professional website with managed basics.",
            new[] { "Up to 5 pages and responsive design", "WhatsApp, contact and enquiry forms", "Basic SEO", "Managed hosting and SSL as specified in the agreement",
                    "Backups and security monitoring", "Basic support", "Up to 30 minutes of minor content changes per month" }, "rocket"),
        new("M-Tech Business", 1299, false, 2500, "Growing SMEs needing a more capable website and structured enquiry handling.",
            new[] { "Everything in Launch", "Up to 10 pages and customised UI/UX", "Advanced enquiry and quote-request forms", "Basic lead and enquiry admin view",
                    "Analytics and Search Console set-up", "Email notifications", "Monthly maintenance and priority support", "Up to 1 hour of minor changes per month" }, "briefcase", true),
        new("M-Tech Growth", 2299, false, 4500, "Businesses needing a website plus a first layer of operational functionality.",
            new[] { "Everything in Business", "Up to 15 pages", "Custom admin portal within agreed scope", "Lead tracking", "One booking or quotation workflow",
                    "Admin and staff access", "Business activity dashboard", "Basic reporting and exports", "Enhanced backups and security", "Up to 2 hours of minor changes per month" }, "growth"),
        new("M-Tech Enterprise", 3999, true, null, "Larger or more complex requirements, confirmed in a tailored proposal.",
            new[] { "Custom website and backend application", "Job, ticket or project management workflows", "Staff roles and permissions", "Quotation and approval workflows",
                    "Finance and payment tracking", "Dashboards and automated reporting", "Third-party integrations", "Scoped AI assistant integration" }, "layers"),
    };

    /// <summary>Short comparison of the subscription plans (no totals are shown publicly, only the monthly fee).</summary>
    public static readonly Dictionary<string, (string Pages, string System, string Changes)> PlanGlance = new()
    {
        ["M-Tech Launch"] = ("Up to 5", "Website, forms and WhatsApp", "30 minutes"),
        ["M-Tech Business"] = ("Up to 10", "Website plus lead admin view", "1 hour"),
        ["M-Tech Growth"] = ("Up to 15", "Admin portal, dashboard, one workflow", "2 hours"),
        ["M-Tech Enterprise"] = ("Custom", "Full custom business system", "As agreed"),
    };

    public static readonly CarePlan[] CarePlans =
    {
        new("Basic Care", 349, false, "Essential upkeep for a simple website.",
            new[] { "Routine health checks", "Basic maintenance and security checks", "Backups where supported by hosting", "Up to 30 minutes of minor content changes monthly" }),
        new("Professional Care", 699, false, "More frequent care and faster help.",
            new[] { "Everything in Basic Care", "More frequent maintenance checks", "Up to 1 hour of minor changes monthly", "Basic performance monitoring", "Priority over Basic Care" }),
        new("Business Care", 1199, false, "Full care with a monthly health summary.",
            new[] { "Everything in Professional Care", "Up to 2 hours of minor changes monthly", "Comprehensive maintenance checks", "Priority assistance", "Monthly website health summary" }),
        new("Advanced Systems Care", 1999, true, "For separately developed backend applications.",
            new[] { "Agreed monitoring and maintenance", "Backup and recovery checks", "Technical support allocation", "Service levels agreed per system" }),
    };

    public static readonly AddOn[] AddOns =
    {
        new("Additional website page", 450, 750), new("Business email configuration", 500, 1000), new("Online booking integration", 2500, 6000),
        new("Payment gateway integration", 2500, 5000), new("Advanced quotation system", 4000, 8000), new("WhatsApp automation", 4000, 10000),
        new("Customer portal", 5000, 12000), new("AI chatbot integration", 5000, 12000), new("Advanced reporting dashboard", 6000, 15000),
        new("Managed hosting only (website you already own)", 249, null, "/month"),
    };

    public static readonly (string Name, string Detail, string Icon)[] BackendWork =
    {
        ("Customer management", "Customer profiles, enquiry records and customer history.", "users"),
        ("Booking management", "Live availability, reservations, scheduling and administration.", "calendar"),
        ("Operations Centre", "Jobs, tickets, staff assignments, task lists and operational tracking.", "grid"),
        ("Quotation workflows", "Quote creation, approval, revisions and tracking.", "file"),
        ("Finance workflows", "Payment verification, tracking and reconciliation features.", "money"),
        ("Reporting automation", "Dashboards, scheduled reports, PDF and email summaries, exports.", "chart"),
        ("User management", "Sign-in, roles, permissions and audit trails.", "lock"),
        ("AI and automation", "AI assistants, WhatsApp automation and external API integrations.", "cpu"),
    };

    public static readonly Exclusion[] Exclusions =
    {
        new("Domain registration", "Paid separately by the client, ideally registered in the client's name."),
        new("Hosting and servers", "Excluded from once-off packages. Managed subscriptions include only the hosting described in the agreement."),
        new("Business email", "Mailbox subscriptions and provider charges are separate."),
        new("Premium software and licences", "Plugins, themes, fonts, stock assets and other licences are charged separately where required."),
        new("Third-party API usage", "AI, maps, messaging, payment or other API usage charges are paid separately unless agreed otherwise."),
        new("Payment gateway fees", "Charged by the payment provider; not included in M-Tech development fees."),
        new("Content and brand services", "Professional photography, video, extensive copywriting, translation and logo or brand identity, unless quoted."),
        new("Advanced backend systems", "Assessed and quoted separately; not automatically included in website packages."),
        new("Ongoing maintenance", "Not included in once-off development unless a monthly care plan is selected."),
    };

    public static string Price(int amount, bool from) => (from ? "From " : "") + Rand(amount);

    public static readonly Extra[] Extras =
    {
        new("Business System", 20000, "Operations portal with roles, tickets or leads, quotations and invoices.", "code"),
        new("Data Dashboard", 12000, "KPI dashboard connected to your data, refreshed automatically.", "chart"),
        new("Automation Project", 8000, "One automation that removes a manual process end to end.", "cpu"),
        new("Strategy Blueprint", 4500, "A written technology roadmap with scope, costs and phases.", "compass"),
    };

    public static readonly Faq[] PricingFaq =
    {
        new("Once-off or monthly: which should I choose?", "Choose once-off if you have the budget upfront and want to own the website from handover. Choose a 24-month managed subscription if you prefer a small onboarding fee and a fixed monthly amount, with hosting, backups and support handled by us."),
        new("When do I own a subscription website?", "The website deliverables made for you transfer to you once all 24 monthly payments are made and the agreement is met. Our reusable components and third-party licences stay under their own terms."),
        new("Are these the final prices?", "They are starting prices. Your written proposal confirms the final scope, timeline, deliverables and price before any work starts. VAT, where applicable, is shown on the formal quotation."),
        new("How do once-off payments work?", "50% deposit to book and start, 30% at the agreed development milestone and 20% before final handover. Work starts once the deposit and your project information are received."),
        new("What isn't included?", "Domains, business email, paid plugins or licences, payment gateway fees, API usage, and photography or copywriting are separate unless your proposal includes them. Hosting is included only in managed subscriptions."),
        new("Do unused change hours roll over?", "No. Monthly change allowances are capped and do not accumulate. New features, redesigns, extra pages and integrations are quoted separately."),
        new("Can I cancel a subscription early?", "Yes, in writing. Early cancellation is settled as set out in our terms and your agreement, and in line with the Consumer Protection Act where it applies."),
        new("How long does a project take?", "A Starter website usually takes 2 to 3 weeks, Professional 3 to 5 weeks, and Premium or Growth 5 to 8 weeks, depending on how quickly content and feedback come in."),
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
