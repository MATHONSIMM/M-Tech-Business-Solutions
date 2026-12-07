using System.ComponentModel.DataAnnotations;

namespace MTechBS.Models;

/// <summary>Submitted via the public contact/enquiry form → becomes a Lead in the portal.</summary>
public class ContactEnquiry
{
    public string Id { get; set; } = string.Empty;
    public DateTime SubmittedAt { get; set; }

    [Required(ErrorMessage = "Please tell us your name."), MaxLength(100)]
    public string Name { get; set; } = string.Empty;

    [Required(ErrorMessage = "Please give an email address."), MaxLength(100), EmailAddress(ErrorMessage = "That email address doesn't look right.")]
    public string Email { get; set; } = string.Empty;

    [MaxLength(20)]
    public string Phone { get; set; } = string.Empty;

    [MaxLength(100)]
    public string Company { get; set; } = string.Empty;

    [MaxLength(100)]
    public string Service { get; set; } = string.Empty;

    [Required(ErrorMessage = "Please add a short message."), MaxLength(2000)]
    public string Message { get; set; } = string.Empty;

    /// <summary>Honeypot — bots fill this; humans leave it blank.</summary>
    public string Website { get; set; } = string.Empty;

    [Range(typeof(bool), "true", "true", ErrorMessage = "Please agree so we can reply to you.")]
    public bool PaiaConsent { get; set; }
}
