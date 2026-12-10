#!/usr/bin/env python3
"""Export the running M-Tech site to static files for GitHub Pages.

Usage: python3 scripts/export_static.py <server-url> <wwwroot-dir> <out-dir> <base-path>
Example: python3 scripts/export_static.py http://127.0.0.1:5000 publish/wwwroot _site /M-Tech-Business-Solutions

- Public pages come from /sitemap.xml; the Operations Centre and client portal pages are listed below.
- The Operations Centre runs in demo mode on GitHub Pages (no backend), with sample records marked "(demo)".
- The contact form opens the visitor's email app on the static copy (site.js), because there is no server.
"""
import re, shutil, sys, urllib.request, urllib.error, xml.etree.ElementTree as ET
from pathlib import Path

server, wwwroot, out, base = sys.argv[1].rstrip("/"), Path(sys.argv[2]), Path(sys.argv[3]), sys.argv[4].rstrip("/")

PORTAL = ["/portal/", "/portal/login", "/client", "/client/login", "/accept"]

CSP = ("default-src 'self'; img-src 'self' data: blob: https://drive.google.com https://*.googleusercontent.com; style-src 'self' 'unsafe-inline'; script-src 'self'; font-src 'self'; "
       "connect-src 'self' https://script.google.com https://script.googleusercontent.com; form-action 'self' mailto:; base-uri 'self'")

def fetch(path):
    with urllib.request.urlopen(server + path, timeout=30) as r:
        return r.read().decode("utf-8")

def rebase(text, kind):
    if kind in ("html", "css"):
        text = re.sub(r'url\((["\']?)/(?!/)', rf'url(\1{base}/', text)
    if kind == "html":
        text = re.sub(r'(\s(?:href|src|action|srcset|imagesrcset)=")/(?!/)', rf'\1{base}/', text)
        # srcset lists hold several URLs: prefix the ones after the first comma too
        text = re.sub(r'(srcset="[^"]*)', lambda m: re.sub(r',\s*/(?!/)', f', {base}/', m.group(1)), text)
        text = re.sub(r'(<html\b[^>]*?)\sdata-base=""', rf'\1 data-base="{base}" data-static="1"', text, count=1)
        # the server is not there on GitHub Pages: drop the anti-forgery token field, keep the form for the mailto fallback
        text = re.sub(r'<input name="__RequestVerificationToken"[^>]*>', '', text)
        if 'http-equiv="Content-Security-Policy"' not in text:
            text = re.sub(r'(<head[^>]*>)', r'\1\n    <meta http-equiv="Content-Security-Policy" content="' + CSP + r'" />\n    <meta name="referrer" content="strict-origin-when-cross-origin" />', text, count=1)
    return text

if out.exists():
    shutil.rmtree(out)
shutil.copytree(wwwroot, out)
for p in out.rglob("*.css"):
    p.write_text(rebase(p.read_text(), "css"))

sitemap = fetch("/sitemap.xml")
ns = {"s": "http://www.sitemaps.org/schemas/sitemap/0.9"}
locs = [l.text for l in ET.fromstring(sitemap).findall("s:url/s:loc", ns)]
paths = sorted({re.sub(r"^https?://[^/]+", "", l)[len(base):] or "/" for l in locs}) + PORTAL

for path in paths:
    html = rebase(fetch(path), "html")
    target = out / path.strip("/") / "index.html" if path != "/" else out / "index.html"
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(html)
    print("page", path)

try:
    fetch("/error/404")
except urllib.error.HTTPError as e:
    (out / "404.html").write_text(rebase(e.read().decode("utf-8"), "html"))
(out / "sitemap.xml").write_text(sitemap)
(out / "robots.txt").write_text(fetch("/robots.txt"))
(out / ".nojekyll").write_text("")
# old Operations Centre addresses (before the single-page app) forward to the matching screen
for old, new in {"dashboard": "dashboard", "leads": "leads", "clients": "clients", "quotations": "quotes", "invoices": "invoices", "projects": "projects",
                 "tasks": "tasks", "team": "team", "reports": "reports", "settings": "settings"}.items():
    d = out / "portal" / old
    d.mkdir(parents=True, exist_ok=True)
    (d / "index.html").write_text(f'<!DOCTYPE html><meta charset="utf-8"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0; url=../#/{new}"><title>Moved</title><a href="../#/{new}">Open the Operations Centre</a>')
print(f"exported {len(paths)} pages to {out}")
