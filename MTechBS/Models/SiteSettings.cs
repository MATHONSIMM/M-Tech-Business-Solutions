namespace MTechBS.Models;

/// <summary>Bound from the "Site" section of appsettings.json — edit contact details there.</summary>
public class SiteSettings
{
    public string Name { get; set; } = "M-Tech Business Solutions";
    public string LegalName { get; set; } = "M-Tech Business Solutions (Pty) Ltd";
    public string RegistrationNumber { get; set; } = "";
    public string BaseUrl { get; set; } = "https://mathonsimm.github.io/MTech-Business-Solutions";
    public string Phone { get; set; } = "";
    public string PhoneDisplay { get; set; } = "";
    public string WhatsApp { get; set; } = "";
    public string Email { get; set; } = "";
    public string Area { get; set; } = "";
    public string Hours { get; set; } = "";
    public string Facebook { get; set; } = "";
    public string Instagram { get; set; } = "";
    public string TikTok { get; set; } = "";
    public string YouTube { get; set; } = "";
    public string LinkedIn { get; set; } = "";
    public bool ShowSampleLabels { get; set; } = true;
    public bool ShowReviews { get; set; }

    /// <summary>Google Apps Script web app URL (the pilot backend). Empty = sign-in and partner sign-up show a "coming soon" notice.</summary>
    public string ApiUrl { get; set; } = "";
    /// <summary>Google OAuth Client ID for "Sign in with Google". Optional: the email code sign-in works without it.</summary>
    public string GoogleClientId { get; set; } = "";

    /// <summary>False while the phone number in appsettings is still the 000 placeholder.</summary>
    public bool HasPhone => !string.IsNullOrWhiteSpace(Phone) && !Phone.Contains("0000000");
    public bool HasWhatsApp => !string.IsNullOrWhiteSpace(WhatsApp) && !WhatsApp.Contains("0000000");

    public string WhatsAppLink(string text) =>
        $"https://wa.me/{WhatsApp}?text={Uri.EscapeDataString(text)}";
}
