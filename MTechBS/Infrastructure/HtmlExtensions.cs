using System.Text.Encodings.Web;
using Microsoft.AspNetCore.Html;
using Microsoft.AspNetCore.Mvc.Rendering;
using MTechBS.Data;

namespace MTechBS.Infrastructure;

public static class HtmlExtensions
{
    /// <summary>Responsive photo: the original WebP plus a 2x version, with width and height set to avoid layout shift.</summary>
    public static IHtmlContent Photo(this IHtmlHelper html, string name, string alt, string? cls = null, string sizes = "100vw", bool eager = false)
    {
        (int w, int h) = PhotoInfo.Sizes.TryGetValue(name, out var s) ? s : (400, 250);
        var enc = HtmlEncoder.Default;
        var load = eager ? "fetchpriority=\"high\"" : "loading=\"lazy\" decoding=\"async\"";
        var c = cls is null ? "" : $" class=\"{enc.Encode(cls)}\"";
        return new HtmlString($"<img{c} src=\"/images/photos/{name}@2x.webp\" srcset=\"/images/photos/{name}.webp {w}w, /images/photos/{name}@2x.webp {w * 2}w\" sizes=\"{enc.Encode(sizes)}\" width=\"{w}\" height=\"{h}\" alt=\"{enc.Encode(alt)}\" {load}>");
    }

    /// <summary>Portfolio screenshot (1200 and 640 wide versions).</summary>
    public static IHtmlContent Shot(this IHtmlHelper html, string name, string alt, string? cls = null, string sizes = "(min-width: 1000px) 50vw, 100vw", bool eager = false)
    {
        var enc = HtmlEncoder.Default;
        (int W, int H) big = PhotoInfo.Sizes.TryGetValue($"portfolio/{name}-1200", out var s) ? s : (1200, 750);
        var load = eager ? "fetchpriority=\"high\"" : "loading=\"lazy\" decoding=\"async\"";
        var c = cls is null ? "" : $" class=\"{enc.Encode(cls)}\"";
        if (!PhotoInfo.Sizes.ContainsKey($"portfolio/{name}-1200") && PhotoInfo.Sizes.TryGetValue($"portfolio/{name}-390", out var m))
            return new HtmlString($"<img{c} src=\"/images/portfolio/{name}-390.webp\" width=\"{m.W}\" height=\"{m.H}\" alt=\"{enc.Encode(alt)}\" {load}>");
        return new HtmlString($"<img{c} src=\"/images/portfolio/{name}-1200.webp\" srcset=\"/images/portfolio/{name}-640.webp 640w, /images/portfolio/{name}-1200.webp 1200w\" sizes=\"{enc.Encode(sizes)}\" width=\"{big.W}\" height=\"{big.H}\" alt=\"{enc.Encode(alt)}\" {load}>");
    }

    /// <summary>Inline SVG icon (stroke icons, inherit the text colour).</summary>
    public static IHtmlContent Icon(this IHtmlHelper html, string name, string cls = "ic")
    {
        var d = Icons.TryGetValue(name, out var p) ? p : Icons["dot"];
        return new HtmlString($"<svg class=\"{cls}\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">{d}</svg>");
    }

    public static readonly Dictionary<string, string> Icons = new()
    {
        ["dot"] = "<circle cx=\"12\" cy=\"12\" r=\"3\"/>",
        ["monitor"] = "<rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"2\"/><path d=\"M8 20h8M12 16v4\"/><path d=\"M3 9h18\" opacity=\".5\"/>",
        ["code"] = "<path d=\"m8 8-4 4 4 4M16 8l4 4-4 4M14 5l-4 14\"/>",
        ["chart"] = "<path d=\"M4 20V10M10 20V4M16 20v-7M22 20H2\"/>",
        ["cpu"] = "<rect x=\"7\" y=\"7\" width=\"10\" height=\"10\" rx=\"1.5\"/><path d=\"M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4\"/><path d=\"M10 10h4v4h-4z\"/>",
        ["compass"] = "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"m15.5 8.5-2 5-5 2 2-5z\"/>",
        ["arrow"] = "<path d=\"M5 12h14M13 6l6 6-6 6\"/>",
        ["info"] = "<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 16v-4M12 8h.01\"/>",
        ["chevron"] = "<path d=\"m6 9 6 6 6-6\"/>",
        ["check"] = "<path d=\"m5 12.5 4.5 4.5L19 7.5\"/>",
        ["phone"] = "<path d=\"M5 3h3l2 5-2.5 1.5a11 11 0 0 0 7 7L16 14l5 2v3a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2Z\"/>",
        ["mail"] = "<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"/><path d=\"m3 7 9 6 9-6\"/>",
        ["pin"] = "<path d=\"M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12Z\"/><circle cx=\"12\" cy=\"9\" r=\"2.5\"/>",
        ["clock"] = "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3 2\"/>",
        ["bulb"] = "<path d=\"M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V17h5v-1.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3Z\"/>",
        ["shield"] = "<path d=\"M12 3 5 6v6c0 4.2 3 7.6 7 9 4-1.4 7-4.8 7-9V6z\"/><path d=\"m9 12 2 2 4-4\"/>",
        ["star"] = "<path d=\"m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z\"/>",
        ["handshake"] = "<path d=\"m11 17 2 2a2 2 0 0 0 3-3\"/><path d=\"m14 14 2.5 2.5a2 2 0 0 0 3-3l-3.9-3.9a3 3 0 0 0-4.2 0l-.9.9a2 2 0 1 1-3-3L10.5 4.5a3 3 0 0 1 3.7-.4l.5.3a3 3 0 0 0 2.2.4L21 4\"/><path d=\"m3 4 4 .8M3 13l5 5 2-2\"/>",
        ["growth"] = "<path d=\"M3 17l6-6 4 4 8-8\"/><path d=\"M14 7h7v7\"/>",
        ["users"] = "<circle cx=\"9\" cy=\"8\" r=\"3.5\"/><path d=\"M2.5 20a6.5 6.5 0 0 1 13 0\"/><path d=\"M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6\"/>",
        ["layers"] = "<path d=\"m12 3 9 5-9 5-9-5z\"/><path d=\"m3 13 9 5 9-5\"/>",
        ["calendar"] = "<rect x=\"3\" y=\"5\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M3 10h18M8 3v4M16 3v4\"/>",
        ["search"] = "<circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"m20 20-3.5-3.5\"/>",
        ["menu"] = "<path d=\"M4 7h16M4 12h16M4 17h16\"/>",
        ["close"] = "<path d=\"M6 6l12 12M18 6 6 18\"/>",
        ["whatsapp"] = "<path d=\"M4 20l1.3-4A8 8 0 1 1 8.3 19Z\"/><path d=\"M9.2 8.6c.2-.5.5-.5.8-.5h.5c.2 0 .4.1.5.4l.6 1.5c.1.2 0 .4-.1.6l-.5.6c.6 1.2 1.6 2.1 2.8 2.7l.6-.6c.2-.2.4-.2.6-.1l1.5.7c.2.1.3.3.3.5v.5c0 .3-.1.6-.5.8-.6.4-1.5.6-2.6.2a8.6 8.6 0 0 1-4.6-4.4c-.4-1-.3-2 .1-2.9Z\"/>",
        ["linkedin"] = "<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"3\"/><path d=\"M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7\"/>",
        ["facebook"] = "<path d=\"M14 8h3V4h-3a4 4 0 0 0-4 4v2H7v4h3v7h4v-7h3l1-4h-4V8.5a.5.5 0 0 1 .5-.5Z\"/>",
        ["youtube"] = "<rect x=\"2.5\" y=\"6\" width=\"19\" height=\"12\" rx=\"3.5\"/><path d=\"m10 9.5 5 2.5-5 2.5z\"/>",
        ["instagram"] = "<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"5\"/><circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M17.5 6.5v.01\"/>",
        ["external"] = "<path d=\"M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5\"/>",
        ["rocket"] = "<path d=\"M5 15c-1.5 1.5-2 5-2 5s3.5-.5 5-2\"/><path d=\"M9 15l-3-3c1-4 5-9 12-9 0 7-5 11-9 12z\"/><circle cx=\"14.5\" cy=\"9.5\" r=\"1.5\"/>",
        ["target"] = "<circle cx=\"12\" cy=\"12\" r=\"9\"/><circle cx=\"12\" cy=\"12\" r=\"5\"/><circle cx=\"12\" cy=\"12\" r=\"1\"/>",
        ["globe"] = "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M3 12h18M12 3c2.5 3 3.5 6 3.5 9s-1 6-3.5 9c-2.5-3-3.5-6-3.5-9s1-6 3.5-9Z\"/>",
        ["sun"] = "<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4\"/>",
        ["moon"] = "<path d=\"M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z\"/>",
        ["lock"] = "<rect x=\"4\" y=\"11\" width=\"16\" height=\"10\" rx=\"2\"/><path d=\"M8 11V7a4 4 0 0 1 8 0v4\"/>",
        ["grid"] = "<rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/>",
        ["briefcase"] = "<rect x=\"3\" y=\"7\" width=\"18\" height=\"13\" rx=\"2\"/><path d=\"M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18\"/>",
        ["receipt"] = "<path d=\"M6 3h12v18l-3-2-3 2-3-2-3 2z\"/><path d=\"M9 8h6M9 12h6M9 16h3\"/>",
        ["checksquare"] = "<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"3\"/><path d=\"m8 12 3 3 5-6\"/>",
        ["settings"] = "<circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 0 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 0 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 0 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 0 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z\"/>",
        ["folder"] = "<path d=\"M3 6a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\"/>",
        ["bell"] = "<path d=\"M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9\"/><path d=\"M10.3 21a1.9 1.9 0 0 0 3.4 0\"/>",
        ["logout"] = "<path d=\"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9\"/>",
        ["user"] = "<circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21a8 8 0 0 1 16 0\"/>",
        ["money"] = "<rect x=\"2\" y=\"6\" width=\"20\" height=\"12\" rx=\"2\"/><circle cx=\"12\" cy=\"12\" r=\"2.5\"/><path d=\"M6 12h.01M18 12h.01\"/>",
        ["install"] = "<path d=\"M12 4v11M7 10l5 5 5-5\"/><path d=\"M5 19h14\"/>",
        ["file"] = "<path d=\"M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z\"/><path d=\"M14 3v5h5M9 13h6M9 17h6\"/>",
        ["image"] = "<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><circle cx=\"9\" cy=\"10\" r=\"2\"/><path d=\"m21 16-5-5-9 9\"/>",
        ["upload"] = "<path d=\"M12 16V4M7 9l5-5 5 5M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3\"/>",
        ["trash"] = "<path d=\"M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3\"/>",
    };
}
