using System.Text.Json;
using MTechBS.Models;

namespace MTechBS.Data;

public interface ILeadStore
{
    Task SaveEnquiryAsync(ContactEnquiry enquiry);
}

/// <summary>
/// Development-only lead store: writes enquiries to a JSON file on disk.
/// In production the browser POSTs directly to the Google Apps Script backend;
/// this is only used while running locally.
/// </summary>
public class JsonLeadStore : ILeadStore
{
    private readonly string _path;
    private readonly ILogger<JsonLeadStore> _log;

    public JsonLeadStore(IWebHostEnvironment env, ILogger<JsonLeadStore> log)
    {
        _log = log;
        var dir = Path.Combine(env.ContentRootPath, "App_Data");
        Directory.CreateDirectory(dir);
        _path = Path.Combine(dir, "enquiries.json");
    }

    public async Task SaveEnquiryAsync(ContactEnquiry enquiry)
    {
        var list = new List<ContactEnquiry>();
        if (File.Exists(_path))
        {
            try
            {
                var raw = await File.ReadAllTextAsync(_path);
                list = JsonSerializer.Deserialize<List<ContactEnquiry>>(raw) ?? list;
            }
            catch (Exception ex) { _log.LogWarning(ex, "Could not read enquiries file"); }
        }
        enquiry.Id = Guid.NewGuid().ToString("N")[..8].ToUpperInvariant();
        enquiry.SubmittedAt = DateTime.UtcNow;
        list.Add(enquiry);
        await File.WriteAllTextAsync(_path, JsonSerializer.Serialize(list, new JsonSerializerOptions { WriteIndented = true }));
    }
}
