using System.Net;
using System.Text;
using System.Text.RegularExpressions;
using Microsoft.AspNetCore.Html;

namespace MTechBS.Infrastructure;

/// <summary>Turns the simple article blocks in Content.Insights into HTML (headings with anchors, lists, tips, **bold**).</summary>
public static class ArticleText
{
    static string Inline(string s) => Regex.Replace(WebUtility.HtmlEncode(s), @"\*\*(.+?)\*\*", "<strong>$1</strong>");
    public static string Anchor(string heading) => Regex.Replace(heading.ToLowerInvariant(), "[^a-z0-9]+", "-").Trim('-');
    public static IEnumerable<string> Headings(string[] body) => body.Where(b => b.StartsWith("## ")).Select(b => b[3..]);

    public static IHtmlContent Render(string[] body)
    {
        var sb = new StringBuilder();
        string? list = null;
        void Close() { if (list != null) { sb.Append(list == "ul" ? "</ul>" : "</ol>"); list = null; } }
        foreach (var b in body)
        {
            if (b.StartsWith("- ")) { if (list != "ul") { Close(); sb.Append("<ul class=\"art-list\">"); list = "ul"; } sb.Append("<li>").Append(Inline(b[2..])).Append("</li>"); continue; }
            var m = Regex.Match(b, @"^\d+\.\s(.*)$");
            if (m.Success) { if (list != "ol") { Close(); sb.Append("<ol class=\"art-steps\">"); list = "ol"; } sb.Append("<li>").Append(Inline(m.Groups[1].Value)).Append("</li>"); continue; }
            Close();
            if (b.StartsWith("## ")) sb.Append("<h2 id=\"").Append(Anchor(b[3..])).Append("\">").Append(Inline(b[3..])).Append("</h2>");
            else if (b.StartsWith("> ")) sb.Append("<aside class=\"art-tip\"><span class=\"art-tip-ic\" aria-hidden=\"true\">i</span><p>").Append(Inline(b[2..])).Append("</p></aside>");
            else sb.Append("<p>").Append(Inline(b)).Append("</p>");
        }
        Close();
        return new HtmlString(sb.ToString());
    }
}
