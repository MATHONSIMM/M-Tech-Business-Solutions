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
    /// <summary>An article. Body blocks: "## heading", "- bullet", "1. step", "> tip", otherwise a paragraph.</summary>
    public record Insight(string Slug, string Title, string Category, string Image, DateTime Date, int Minutes, string Excerpt, string[] Body, string[]? Takeaways = null);
    /// <summary>A printable checklist with tick boxes (progress saved in the visitor's browser).</summary>
    public record Guide(string Slug, string Title, string Icon, string Summary, string Intro, (string Heading, string[] Items)[] Sections, string Related);
    /// <summary>A free interactive tool.</summary>
    public record Tool(string Slug, string Title, string Icon, string Summary);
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

    /// <summary>Organisations we have built for, shown in the "Proudly trusted by" strip on the home page.</summary>
    public record ClientLogo(string Name, string Image, string Url, int W, int H, bool Filled);
    public static readonly ClientLogo[] TrustedBy =
    {
        new("KCM Travel & Tours", "/images/clients/kcm-travel.svg", "https://mathonsimm.github.io/KCMTravel-Tours/", 528, 400, false),
        new("WIMVA Projects (Pty) Ltd", "/images/clients/wimva-projects.webp", "https://mathonsimm.github.io/WIMVA-PROJECTS-PTY-LTD/", 415, 222, true),
        new("The Blood of Jesus Family Church", "/images/clients/blood-of-jesus-family-church.png", "https://mathonsimm.github.io/The-Blood-of-Jesus-Family-Church/", 160, 160, false),
    };

    public static readonly Project[] Projects =
    {
        new("kcm-travel", "KCM Travel & Tours", "KCM Travel Tours (Pty) Ltd, Mbombela", "Systems",
            "A travel website with online booking, a trip-planning chat assistant, a partner programme and a full staff Operations Centre with tickets, quotation PDFs, payments and approvals.",
            "kcm-operations", null,
            new[] { "Online booking with live prices", "Operations Centre with 20-step ticket lifecycle", "Quotation PDF and email", "Staff roles, approvals and two-step sign-in" },
            "https://mathonsimm.github.io/KCMTravel-Tours/", "2026"),
        new("church-operations", "Church Operations Centre", "The Blood of Jesus Family Church", "Systems",
            "A church management system: online membership registration with review, one member record shared by every ministry, ministry dashboards, events, documents, and finances where every bank deposit and payment is recorded with a photo of its slip, so each ministry sees its own balance.",
            "church-operations", "church-mobile",
            new[] { "Online membership registration and review", "Ministry dashboards with drill-down", "Bank slips with photo proof and a balance per ministry", "Role-based access: finance kept separate" },
            "https://mathonsimm.github.io/The-Blood-of-Jesus-Family-Church/portal/login/", "2026"),
        new("life-ledger", "Life Ledger", "Personal finance hub (our own product)", "Dashboards",
            "A personal finance and life-planning app. Bank statements are imported from CSV into a private Google Sheet, payees are mapped once, the monthly bills you expect become the budget, and red flags show overspending and payments worth automating. A monthly money date, a savings calculator, and goals with tasks you can speak into your phone. Try the demo: it uses sample data only.",
            "life-ledger", "life-ledger-mobile",
            new[] { "Statement import and payee mapping", "Monthly expenses, budget and red flags", "Money date routine and savings calculator", "Goals and tasks by voice, Google Calendar" },
            "https://mathonsimm.github.io/Life-Ledger/portal/login/?demo=1&go=1", "2026"),
        new("kcm-booking", "KCM online booking", "KCM Travel Tours (Pty) Ltd", "Websites",
            "A five-step booking form that recalculates the price in rand as the traveller chooses dates, guests and extras.",
            "kcm-booking", null,
            new[] { "Five-step booking", "Live price in rand", "Reference number on confirmation", "WhatsApp hand-over to a consultant" },
            "https://mathonsimm.github.io/KCMTravel-Tours/", "2026"),
        new("wimva-website", "WIMVA Projects website", "WIMVA Projects (Pty) Ltd, Gauteng", "Websites",
            "A rebuilt company website for an aluminium, glass, steel and construction business: sharp project photography, service pages, dark mode and an installable app.",
            "wimva-home", "wimva-mobile",
            new[] { "Services menu with eight service pages", "Project gallery with filters", "Dark mode and offline app", "Animated WhatsApp contact button" },
            "https://mathonsimm.github.io/WIMVA-PROJECTS-PTY-LTD/", "2026"),
        new("wimva-shop", "WIMVA online shop", "WIMVA Projects (Pty) Ltd", "Systems",
            "A made-to-order shop with search, filters, a cart, 'from' prices for sized products and checkout to WhatsApp with order numbers.",
            "wimva-shop", null,
            new[] { "Search, filters and sorting", "Cart with running total", "Order requests with order numbers", "Customer accounts" },
            "https://mathonsimm.github.io/WIMVA-PROJECTS-PTY-LTD/shop.html", "2026"),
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
        new("website-cost-south-africa-2026", "How much does a website cost in South Africa?", "Websites", "web-development", new DateTime(2026, 12, 8), 7,
            "From a R6 500 starter site to a full business system: what drives the price, and what you should get for your money.",
            new[] {
                "It's the first question almost every business owner asks, and the honest answer is \"it depends\". This guide shows what it depends on, so you can budget with confidence and compare quotes fairly.",
                "## What actually drives the price",
                "- **Number of pages.** Each page needs planning, writing, design and testing. Five pages is a very different job from twenty.",
                "- **Design.** A clean template-based layout costs less than a custom design built around your brand.",
                "- **Features.** Bookings, online payments, a client sign-in area or an admin dashboard each add real development work.",
                "- **Content.** If you supply your own wording and photos the job is quicker. Copywriting and photography add cost but often pay for themselves.",
                "- **Integrations.** Connecting to accounting software, payment gateways or WhatsApp automation needs careful set-up and testing.",
                "## Typical price ranges",
                "As a guide, here is how our own packages are priced (excluding VAT):",
                "- **Starter: R6 500.** Up to 5 pages, WhatsApp and contact form, basic SEO. Ideal for a new business that needs to look credible.",
                "- **Professional: R11 500.** Up to 10 pages, custom design, quote-request forms, portfolio and analytics.",
                "- **Premium: R18 500.** Up to 15 pages, premium design, interactive sections and a booking or quotation interface.",
                "- **Custom: from R25 000.** Business systems, portals and integrations, scoped after a discovery call.",
                "> Not sure where you fit? M-Tech Assist on our website asks a few questions and gives you a price for both payment options in about a minute.",
                "## The costs people forget",
                "- **Domain name:** usually a small yearly fee for a .co.za address.",
                "- **Hosting and email:** monthly, unless they are included in a care plan or subscription.",
                "- **Updates and support:** websites need security updates and the odd change. Budget for it or choose a plan that includes it.",
                "## How to compare quotes",
                "1. Check that each quote lists the same number of pages and features.",
                "2. Ask who writes the content and who supplies the photos.",
                "3. Ask what happens after launch: who hosts it, who fixes problems, and what changes cost.",
                "4. Make sure you will own your domain and your content.",
                "A cheap quote that leaves out hosting, support and content can end up costing more than a complete one. Compare the whole picture, not just the headline number."
            },
            new[] { "Pages, design and features drive most of the cost.", "Budget for domain, hosting and support, not just the build.", "Compare quotes like for like and confirm you'll own the site." }),

        new("once-off-or-monthly-website", "Once-off or monthly: which way should you pay for your website?", "Money", "growth-analytics", new DateTime(2026, 12, 5), 5,
            "Paying upfront and paying monthly both work. The right choice depends on your cash flow, not just the price tag.",
            new[] {
                "More South African agencies now offer websites on a monthly plan as well as a once-off price. Neither is \"better\": they suit different stages of a business.",
                "## Paying once-off",
                "You pay for the build in stages, typically a deposit to start, a payment at a milestone and the balance at handover. The website is yours from day one.",
                "- **Good for:** established businesses with the cash available who want the lowest overall cost.",
                "- **Remember:** hosting, updates and support are separate, so add a care plan to your budget.",
                "## Paying monthly",
                "You pay a smaller once-off onboarding fee and then a fixed monthly amount. Hosting, support and an agreed number of changes are usually included.",
                "- **Good for:** new or growing businesses that would rather keep cash in the business for stock, staff or marketing.",
                "- **Remember:** check the term, what's included each month, and when ownership passes to you.",
                "> With our subscriptions, the website made for you becomes yours once the 24-month term is paid. Always read the agreement for the details.",
                "## Three questions to decide",
                "1. Would paying the full amount now put pressure on your cash flow?",
                "2. Do you have someone to look after hosting, security and updates?",
                "3. Do you expect to need regular changes, new pages or features in the next two years?",
                "If you answered yes to the first or third question, a monthly plan is worth a serious look. If you have the cash and a simple site that rarely changes, once-off usually works out best."
            },
            new[] { "Once-off suits businesses with cash available and a stable site.", "Monthly protects cash flow and bundles support.", "Always check what's included and when you own the site." }),

        new("whatsapp-for-business-enquiries", "WhatsApp for business: turn chats into paying customers", "Growth", "africa-connectivity", new DateTime(2026, 12, 3), 6,
            "Your customers already live on WhatsApp. Here's how to handle enquiries there without losing track of them.",
            new[] {
                "For many South African customers, WhatsApp is the first choice for contacting a business. It's quick, personal and feels low-pressure. The challenge for the business is keeping track.",
                "## Make it easy to start a chat",
                "- Put a WhatsApp button on every page of your website, not just the contact page.",
                "- Use a link that opens a chat with a helpful first message already typed, such as \"Hi, I'd like a quote for…\".",
                "- Add the number to your Google Business Profile and social media pages.",
                "## Set up WhatsApp Business properly",
                "The free WhatsApp Business app gives you a business profile, opening hours, a short catalogue, quick replies and labels. Five minutes of set-up makes you look far more professional.",
                "- **Quick replies** for your most common answers: prices, hours, directions.",
                "- **Labels** such as New, Quoted, Paid and Follow up, so nothing gets forgotten.",
                "- **An away message** that says when you'll reply, so nobody is left wondering.",
                "## Don't let chats become a black hole",
                "The biggest risk with WhatsApp is that enquiries live only on one person's phone. When that person is busy, sick or leaves, the history goes with them.",
                "> Make sure every serious enquiry also lands in your business system with a reference number. Our website assistant does this automatically: the client can choose WhatsApp, and the request is still recorded for the team.",
                "## Follow up within the hour",
                "Speed wins work. A quick, friendly reply with a clear next step (a quotation, a call, a booking link) beats a perfect reply the next day.",
                "Treat WhatsApp as a front door, not a filing cabinet. Welcome people there, then move the details into a system where your whole team can see them."
            },
            new[] { "Add a WhatsApp button with a pre-filled message to every page.", "Use labels and quick replies in WhatsApp Business.", "Record serious enquiries in a system, not just on one phone." }),

        new("popia-website-checklist", "POPIA and your website: what small businesses need to know", "Compliance", "datacenter", new DateTime(2026, 11, 30), 7,
            "If your website collects names, emails or phone numbers, the Protection of Personal Information Act applies to you. Here are the basics in plain language.",
            new[] {
                "The Protection of Personal Information Act (POPIA) sets the rules for how South African organisations collect, use, store and share personal information. A contact form that asks for a name and email address is enough for it to apply.",
                "> This article is general information, not legal advice. For your specific situation, speak to a legal professional.",
                "## Only collect what you need",
                "Ask for the information you actually use. If you never call people, don't make the phone number compulsory. Less data means less risk.",
                "## Be open about why you collect it",
                "- Have a clear privacy notice on your website explaining what you collect, why, who you share it with and how long you keep it.",
                "- Tell people how to ask for their information to be corrected or deleted.",
                "- Link the privacy notice from every form.",
                "## Get proper consent for marketing",
                "Answering someone's enquiry is one thing; adding them to a newsletter is another. Use an unticked checkbox for marketing and keep a record of when consent was given.",
                "## Keep it secure",
                "- Use HTTPS on your whole website.",
                "- Limit who in your business can see customer data, and remove access when staff leave.",
                "- Don't keep enquiries in personal email inboxes or WhatsApp chats forever.",
                "- Choose systems that log who did what.",
                "## Appoint an Information Officer",
                "Under POPIA, the head of the business is the Information Officer by default, and the role must be registered with the Information Regulator. Make sure someone owns privacy in your business.",
                "## Plan for a breach",
                "If personal information is accessed without permission, POPIA requires you to notify the Information Regulator and the people affected. Know in advance who would handle that.",
                "Good privacy practice isn't only about avoiding fines. Customers trust businesses that clearly look after their information."
            },
            new[] { "A simple contact form brings your website under POPIA.", "Collect less, explain why, and secure what you keep.", "Register your Information Officer and plan for a breach." }),

        new("local-seo-google-business-profile", "Get found on Google: local SEO for South African businesses", "Marketing", "city-network", new DateTime(2026, 11, 27), 6,
            "When someone searches \"plumber near me\", the businesses on the map get the calls. Here's how to be one of them.",
            new[] {
                "Local search is the closest thing to free advertising. People searching for a service in their area are ready to buy. The aim is to appear when they look.",
                "## Claim and complete your Google Business Profile",
                "This free listing powers the map results and the business panel on Google. Fill in everything:",
                "- The right category and a short, clear description of what you do.",
                "- Your service areas or address, phone number, WhatsApp link and website.",
                "- Opening hours, including public holidays.",
                "- Real photos of your work, team and premises. Add new ones regularly.",
                "## Ask for reviews, and answer them",
                "Reviews influence both Google and customers. Ask happy clients for an honest review shortly after the job, and reply to every review, positive or negative, politely and helpfully.",
                "> Never buy reviews or write them yourself. It breaks Google's rules and customers can usually tell.",
                "## Make your website match",
                "- Use the same business name, address and phone number everywhere online.",
                "- Create a page for each main service, and mention the areas you serve in natural language.",
                "- Make sure the site loads quickly on a phone with mobile data. Most local searches happen on phones.",
                "## Keep it fresh",
                "Post updates, offers or recent projects to your profile every couple of weeks. Active profiles look trustworthy to people and to Google.",
                "Local SEO is a habit, not a one-off job. Thirty minutes a month keeps you visible where your customers are looking."
            },
            new[] { "A complete Google Business Profile is your most valuable free listing.", "Ask for genuine reviews and reply to all of them.", "Keep your details identical everywhere and your site fast on mobile." }),

        new("signs-you-have-outgrown-spreadsheets", "7 signs your business has outgrown spreadsheets", "Systems", "tech-workspace", new DateTime(2026, 11, 24), 5,
            "Spreadsheets are a brilliant start. These are the signs it's time for a system built around how you work.",
            new[] {
                "Almost every business runs on spreadsheets at first, and that's fine. They're flexible, cheap and familiar. But there comes a point where the spreadsheet starts running the business instead of the other way round.",
                "## 1. Nobody knows which version is right",
                "\"Quotes FINAL v3 (2).xlsx\" is a warning sign. When several copies exist, someone is always working from the wrong one.",
                "## 2. Information gets typed more than once",
                "If an enquiry is typed into one sheet, then a quote, then an invoice, then a job list, you're paying for the same work four times and inviting mistakes.",
                "## 3. Only one person really understands it",
                "When the business depends on one person's formulas, holidays become a risk.",
                "## 4. You can't see the big picture quickly",
                "If answering \"how much are we owed?\" or \"which jobs are late?\" takes an afternoon, you're flying blind between reports.",
                "## 5. Follow-ups slip through the cracks",
                "Spreadsheets don't remind anyone. Quotes go unanswered and invoices go unpaid because nobody noticed.",
                "## 6. Staff need different access",
                "Your sales person shouldn't see payroll, and a contractor shouldn't be able to delete your client list. Spreadsheets aren't built for permissions.",
                "## 7. Customers expect more",
                "Online quotes, payment links, status updates and WhatsApp replies are hard to deliver from a spreadsheet.",
                "> You don't have to replace everything at once. Start with the process that hurts most, often enquiries and quotations, and build from there.",
                "If three or more of these sound familiar, it's worth a conversation about a simple system built around your workflow."
            },
            new[] { "Duplicate versions and retyping are the first warning signs.", "Systems add reminders, permissions and instant answers.", "Replace one painful process at a time." }),

        new("get-paid-faster", "Get paid faster: quotes, deposits and reminders that work", "Money", "partnership", new DateTime(2026, 11, 20), 6,
            "Cash flow problems often start long before an invoice is late. Small changes to how you quote and bill make a big difference.",
            new[] {
                "Many profitable small businesses still struggle with cash flow. The work is done, but the money arrives weeks later. Most of the fix is in the process, not the chasing.",
                "## Send quotes the same day",
                "The longer a client waits for a quote, the cooler they get. Use templates or a quote builder so a professional quotation goes out while the conversation is fresh.",
                "## Make accepting easy",
                "A quote that needs printing, signing and scanning slows everything down. Let clients accept online with one click, and record who accepted and when.",
                "## Take a deposit before you start",
                "- A deposit confirms commitment and covers your early costs.",
                "- Split larger jobs into milestones: for example 50% to start, 30% at an agreed milestone and 20% before handover.",
                "- Put the payment terms on the quotation, not just the invoice.",
                "## Invoice immediately, and clearly",
                "- Send the invoice the day the milestone is reached.",
                "- Include your banking details, a clear reference and the due date.",
                "- Offer easy ways to pay, such as EFT and a card payment link.",
                "## Remind politely and consistently",
                "1. A friendly reminder a few days before the due date.",
                "2. A note on the due date.",
                "3. A firmer follow-up a week later, with a phone call.",
                "> Automated reminders feel less personal to send and are more consistent than remembering to do it yourself.",
                "## Know who owes you",
                "Keep a simple view of outstanding invoices by age: current, 30 days, 60 days and older. What gets measured gets collected."
            },
            new[] { "Quote fast and let clients accept online.", "Always take a deposit and agree milestones upfront.", "Invoice on the day and remind on a fixed schedule." }),

        new("mobile-first-websites-south-africa", "Built for phones and data costs: why mobile-first matters", "Websites", "abstract-blue", new DateTime(2026, 11, 16), 5,
            "Most of your visitors are on a phone, often on prepaid data. A heavy, slow website quietly sends them to your competitors.",
            new[] {
                "In South Africa, many people browse mainly on their phones, and data still isn't cheap for everyone. A website designed on a big office screen can feel very different on a mid-range phone over mobile data.",
                "## Speed is a feature",
                "- Compress and resize images. A photo straight from a camera can be many times larger than it needs to be.",
                "- Use modern image formats such as WebP.",
                "- Avoid heavy sliders, auto-playing videos and unnecessary plugins.",
                "## Design for thumbs",
                "- Big, clear buttons spaced far enough apart to tap.",
                "- Phone numbers and WhatsApp links that open the right app with one tap.",
                "- Short forms. Every extra field loses people.",
                "## Make the important things obvious",
                "On a small screen, visitors want three things fast: what you do, proof you're good at it, and how to contact you. Put them at the top.",
                "> Test your site on a real, inexpensive phone on mobile data, not just on Wi-Fi in the office. It's the quickest way to see what customers see.",
                "## Install it like an app",
                "Modern websites can be installed on a phone's home screen and keep working offline for key pages. It's a simple way to stay one tap away from your customers.",
                "A fast, simple mobile site isn't a nice-to-have. It's the version of your business most customers will meet first."
            },
            new[] { "Most visitors meet your business on a phone.", "Light pages and compressed images save them data and time.", "Test on a real phone over mobile data." }),

        new("power-of-business-automation", "The power of business automation", "Automation", "ai-automation", new DateTime(2026, 11, 12), 5,
            "Most small businesses lose hours a week to copy-and-paste. Here's how to find those hours and get them back.",
            new[] {
                "Every business has jobs that follow the same steps every time: typing a quote, sending a reminder, updating a spreadsheet after a payment. Each one only takes a few minutes, but together they eat days every month.",
                "## Find the right first job to automate",
                "List the tasks your team repeats each week. For each one, note how often it happens, how long it takes, and what goes wrong when it's rushed. The best first automation is frequent, boring and easy to get wrong.",
                "## Common wins",
                "- Quotations generated from a form instead of typed from scratch.",
                "- Invoice reminders sent on a schedule.",
                "- Website and WhatsApp enquiries landing in one list instead of three inboxes.",
                "- A project and task list created automatically when a client accepts a quote.",
                "> Try our free admin time calculator in Insights & Resources to estimate what your repetitive tasks cost each month.",
                "## It doesn't have to be expensive",
                "Many of these jobs can run on tools you already pay for, such as Google Workspace, with a small amount of custom work.",
                "## Measure before and after",
                "If a quote took 25 minutes and now takes 3, that's the business case, and it tells you which process to automate next."
            },
            new[] { "Automate frequent, boring, error-prone tasks first.", "Many wins run on tools you already have.", "Measure time saved to choose the next step." }),

        new("why-every-business-needs-a-website", "Why every business needs a website", "Websites", "company-building", new DateTime(2026, 11, 8), 4,
            "Social media pages come and go. A website is the one place online that you own and control.",
            new[] {
                "Customers check you online before they call. If all they find is a social media page with old posts, many will move on to a competitor who looks more established.",
                "## It works while you don't",
                "A website answers common questions, shows your work and collects enquiries while you're on site or asleep.",
                "## It helps people find you",
                "A good website helps you show up on Google when people search for what you do in your area. Social media posts rarely do that.",
                "## What a good small-business site needs",
                "- Clear services and the areas you cover.",
                "- Real photos of your work.",
                "- Prices or \"from\" prices where possible.",
                "- An easy way to get in touch, including WhatsApp.",
                "> Platforms change their rules and reach. Your website and your domain stay yours."
            },
            new[] { "Customers look you up before they call.", "A website collects enquiries around the clock.", "You own it, unlike a social media page." }),

        new("building-a-digital-strategy-for-growth", "Building a digital strategy for growth", "Strategy", "global-network", new DateTime(2026, 11, 4), 6,
            "Buying software is easy. Choosing the right systems in the right order is where growth comes from.",
            new[] {
                "A digital strategy is simply a plan for which systems you'll use, why, and in what order. Without one, businesses end up paying for tools that don't talk to each other.",
                "## Start with goals, not tools",
                "Write down your goals for the next 12 months: more leads, faster quoting, better cash flow, less admin. Each goal points to a different first project.",
                "## Map how work flows today",
                "Follow a job from the first enquiry to the final payment. The handovers, where information is retyped or lost, are where systems help most.",
                "## Phase the work",
                "1. A website and one place for enquiries.",
                "2. Quotations and invoices.",
                "3. Projects, tasks and reporting.",
                "Each phase should pay for itself before the next begins.",
                "> Decide who owns each system inside your business. Technology only works when someone is responsible for keeping it used and up to date."
            },
            new[] { "Goals first, then tools.", "Fix the handovers where information gets lost.", "Phase the work so each step pays for the next." }),

        new("dashboards-that-drive-decisions", "Dashboards that drive decisions", "Data", "corporate-architecture", new DateTime(2026, 10, 30), 5,
            "A dashboard should answer a question in five seconds. If it doesn't, it's decoration.",
            new[] {
                "Owners often ask for \"a dashboard\" when what they need is three numbers they can trust: money in, work in progress and what needs attention today.",
                "## Start from decisions",
                "List the decisions you make every week, then choose the figures that inform them. Everything else can live in a monthly report.",
                "## Good dashboard figures for a small business",
                "- Cash collected this month against target.",
                "- Quotes sent and accepted (your win rate).",
                "- Jobs that are late or at risk.",
                "- Who owes you money, and for how long.",
                "> Data quality matters more than design. A beautiful chart built on inconsistent spreadsheets will mislead you.",
                "## Keep it close to the work",
                "When staff update records in the system, the dashboard updates itself and nobody has to compile a report. See it in action in our live demo."
            },
            new[] { "Pick numbers that drive weekly decisions.", "Trustworthy data beats pretty charts.", "Let the dashboard update from daily work." }),
    };

    public static readonly Guide[] Guides =
    {
        new("website-content-checklist", "Website content checklist", "file", "Everything to gather before your website build starts, so it launches on time.",
            "Most website delays come from waiting for content. Work through this list before your kick-off and your project will move much faster.",
            new[] {
                ("Brand", new[] { "Logo in high resolution (SVG or large PNG)", "Brand colours and fonts, if you have them", "A short description of your business in one or two sentences", "Your tagline or slogan" }),
                ("Pages and wording", new[] { "A list of the pages you want", "About us: your story, values and team", "Each service: what it is, who it's for, typical price or 'from' price", "Answers to the questions customers ask most (FAQ)" }),
                ("Proof", new[] { "Photos of your work, team and premises (real photos, not stock)", "Before-and-after photos where relevant", "Client logos or case studies you have permission to share", "Genuine reviews or testimonials, with permission" }),
                ("Contact and legal", new[] { "Phone, WhatsApp number and email to display", "Physical address or service areas", "Opening hours", "Company registration and VAT numbers, if you want them shown", "Privacy notice wording (we can help)" }),
                ("Access", new[] { "Your domain name details (or let us register one)", "Access to Google Business Profile and social media pages", "Any existing website login" }),
            }, "website-cost-south-africa-2026"),
        new("website-launch-checklist", "Website launch checklist", "rocket", "The final checks before a website goes live, from forms to Google.",
            "Use this list in the week before launch. Every item is quick to check and expensive to miss.",
            new[] {
                ("Content", new[] { "Spelling and grammar checked on every page", "Phone numbers, email and WhatsApp links tested", "No placeholder text or images left", "Prices and service details are current" }),
                ("Function", new[] { "Every form sends to the right inbox and shows a thank-you message", "All links work, including footer and social links", "Bookings or payments tested end to end", "Website works on a phone, tablet and computer" }),
                ("Speed and security", new[] { "HTTPS working on every page", "Images compressed and sized correctly", "Pages load quickly on mobile data", "Admin passwords strong and unique; two-step sign-in on where available" }),
                ("Google and analytics", new[] { "Page titles and descriptions written for each page", "Sitemap submitted to Google Search Console", "Google Business Profile links to the new site", "Analytics installed and recording visits" }),
                ("Compliance", new[] { "Privacy notice published and linked from forms", "Consent checkbox on forms that add people to marketing", "Cookie notice if you use tracking or advertising cookies" }),
            }, "mobile-first-websites-south-africa"),
        new("popia-checklist", "POPIA checklist for small businesses", "shield", "A practical starting point for handling customer information responsibly.",
            "Work through these items to get the basics of POPIA in place. This is general guidance, not legal advice.",
            new[] {
                ("Responsibility", new[] { "Information Officer identified and registered with the Information Regulator", "Staff know who to ask about privacy questions" }),
                ("Collecting information", new[] { "Forms only ask for information you actually use", "Privacy notice explains what you collect and why", "Marketing consent is opt-in and recorded" }),
                ("Storing and protecting", new[] { "Customer data kept in a business system, not personal phones or inboxes", "Access limited by role and removed when staff leave", "Strong passwords and two-step sign-in on business accounts", "Regular backups that you have tested" }),
                ("People's rights", new[] { "A way for people to ask to see, correct or delete their information", "A retention period for each type of record" }),
                ("When things go wrong", new[] { "A plan for who handles a data breach", "Contact details for the Information Regulator on hand" }),
            }, "popia-website-checklist"),
        new("choosing-a-software-partner", "12 questions to ask before you hire a developer", "users", "Ask these before you sign, and you'll avoid the most common and costly surprises.",
            "Whoever you choose, these questions help you compare suppliers fairly and protect your business.",
            new[] {
                ("Scope and price", new[] { "Is everything I need written in the quotation, page by page and feature by feature?", "What is not included?", "How are changes priced once work has started?", "What are the payment milestones?" }),
                ("Ownership", new[] { "Will I own the domain, content and code once paid?", "Can I get my data out if I leave?" }),
                ("Quality", new[] { "Can I see systems you've built that are running today?", "How do you test on phones and different browsers?", "How do you handle security and backups?" }),
                ("After launch", new[] { "Who hosts it and what does that cost each month?", "How quickly do you respond to problems?", "Will I get training and a user guide?" }),
            }, "building-a-digital-strategy-for-growth"),
    };

    public static readonly Tool[] Tools =
    {
        new("admin-time-calculator", "Admin time calculator", "clock", "Work out what repetitive admin costs your business each month, and what automation could save."),
        new("payment-options-planner", "Once-off or monthly planner", "chart", "See what you'd pay to get started and each month for every package, side by side."),
        new("website-health-check", "Website health check", "check", "Answer 12 quick questions and get a score with the fixes that matter most."),
    };

    public static Guide? FindGuide(string slug) => Guides.FirstOrDefault(g => g.Slug == slug);
    public static Tool? FindTool(string slug) => Tools.FirstOrDefault(t => t.Slug == slug);
    public static readonly string[] InsightCategories = Insights.Select(i => i.Category).Distinct().ToArray();

    public static Insight? FindInsight(string slug) => Insights.FirstOrDefault(i => i.Slug == slug);
    public static Service? FindService(string slug) => Services.FirstOrDefault(s => s.Slug == slug);
    public static Industry? FindIndustry(string slug) => Industries.FirstOrDefault(i => i.Slug == slug);

    /// <summary>Portfolio projects that show each service in practice.</summary>
    public static readonly Dictionary<string, string[]> ServiceWork = new()
    {
        ["websites"] = new[] { "wimva-website", "kcm-booking" },
        ["systems"] = new[] { "kcm-travel", "church-operations", "wimva-shop" },
        ["data"] = new[] { "mtech-operations", "life-ledger", "church-operations", "kcm-travel" },
        ["automation"] = new[] { "kcm-travel", "life-ledger", "wimva-shop" },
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
