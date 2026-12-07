"""Prepare M-Tech images: logo variants and web-ready photos.
Run from the repo root: python3 scripts/prepare_assets.py <photos-folder> <logo.jpg>
- logo: transparent version for light backgrounds, white-text version for dark backgrounds, square mark for icons
- photos: WebP at the original size and a 2x version (Lanczos + light sharpening) so browsers don't blur them further
"""
import os, sys
from PIL import Image, ImageFilter, ImageEnhance

SRC, LOGO = sys.argv[1], sys.argv[2]
# optional 3rd arg: folder of 4x super-resolved PNGs (EDSR, made with scripts/upscale_photos.py)
SR = sys.argv[3] if len(sys.argv) > 3 else None
OUT = 'MTechBS/wwwroot/images'
os.makedirs(f'{OUT}/photos', exist_ok=True); os.makedirs(f'{OUT}/brand', exist_ok=True)

NAMES = {
 '01_home_hero_city_network': 'city-network', '02_company_building': 'company-building', '03_website_development_hands': 'web-development',
 '04_digital_infrastructure_datacenter': 'datacenter', '05_ai_automation': 'ai-automation', '06_business_consulting_meeting': 'consulting-meeting',
 '07_digital_global_network': 'global-network', '08_construction_industry': 'construction', '09_travel_aviation': 'travel',
 '10_hospitality_restaurant': 'hospitality', '11_retail': 'retail', '12_healthcare': 'healthcare', '13_business_growth_analytics': 'growth-analytics',
 '14_corporate_architecture': 'corporate-architecture', '15_partnership_teamwork': 'partnership', '16_abstract_blue_background': 'abstract-blue',
 '17_technology_workspace': 'tech-workspace', '18_africa_digital_connectivity': 'africa-connectivity'}
# size to keep (width, height) of the 4x image, measured after the seam trim
KEEP = {'abstract-blue': (0, 632), 'africa-connectivity': (0, 668), 'corporate-architecture': (1104, 668), 'growth-analytics': (978, 0),
        'healthcare': (1156, 0), 'retail': (0, 668), 'tech-workspace': (0, 668)}
for f in sorted(os.listdir(SRC)):
    stem = os.path.splitext(f)[0]
    if stem not in NAMES: continue
    n = NAMES[stem]
    srp = os.path.join(SR, stem + '.png') if SR else None
    if srp and os.path.exists(srp):
        big = Image.open(srp).convert('RGB')
        big = big.crop((8, 8, big.width - 8, big.height - 8))   # trim board seams (2px x4)
        if n in KEEP:   # cut slivers of neighbouring photos left on the board
            kw, kh = KEEP[n]; big = big.crop((0, 0, kw or big.width, kh or big.height))
        big = big.filter(ImageFilter.UnsharpMask(radius=1.2, percent=45, threshold=3))
        big.save(f'{OUT}/photos/{n}@2x.webp', 'WEBP', quality=86, method=6)
        im = big.resize((big.width // 2, big.height // 2), Image.LANCZOS)
        im.save(f'{OUT}/photos/{n}.webp', 'WEBP', quality=86, method=6)
    else:
        im = Image.open(os.path.join(SRC, f)).convert('RGB')
        im = im.crop((2, 2, im.width - 2, im.height - 2))
        im.save(f'{OUT}/photos/{n}.webp', 'WEBP', quality=86, method=6)
        big = im.resize((im.width * 2, im.height * 2), Image.LANCZOS).filter(ImageFilter.UnsharpMask(radius=1.6, percent=70, threshold=2))
        big.save(f'{OUT}/photos/{n}@2x.webp', 'WEBP', quality=84, method=6)
    print(f'        ["{n}"] = ({im.width}, {im.height}),')

# ---- logo ----
lg = Image.open(LOGO).convert('RGB')
W, H = lg.size
BG = min(lg.getpixel((3, 3))) - 4
def to_alpha(img):
    img = img.convert('RGBA'); px = img.load()
    for y in range(img.height):
        for x in range(img.width):
            r, g, b, _ = px[x, y]
            m = min(r, g, b)
            a = max(0, min(255, int((BG - m) * 255 / 60)))  # near-white -> transparent, soft edge
            if a < 255 and a > 0:
                # un-premultiply against white
                k = a / 255
                r = int(max(0, min(255, (r - BG * (1 - k)) / k))); g = int(max(0, min(255, (g - BG * (1 - k)) / k))); b = int(max(0, min(255, (b - BG * (1 - k)) / k)))
            px[x, y] = (r, g, b, a)
    return img
full = to_alpha(lg)
bbox = full.getbbox(); full = full.crop(bbox)
full.save(f'{OUT}/brand/mtech-logo-full.png', optimize=True)
# header version without the tagline line (tagline starts ~ 86% height of original)
noline = to_alpha(lg.crop((0, 0, W, int(H * 0.835))))
noline = noline.crop(noline.getbbox())
noline.save(f'{OUT}/brand/mtech-logo.png', optimize=True)
# dark-background version: dark navy -> white, blues kept
def on_dark(img):
    img = img.copy(); px = img.load()
    for y in range(img.height):
        for x in range(img.width):
            r, g, b, a = px[x, y]
            if a and (r + g + b) / 3 < 95 and b - r < 120:   # navy letters
                px[x, y] = (255, 255, 255, a)
            elif a and b > 120 and r < 90:                     # blues: brighten a touch
                px[x, y] = (min(255, r + 25), min(255, g + 40), b, a)
    return img
on_dark(noline).save(f'{OUT}/brand/mtech-logo-white.png', optimize=True)
on_dark(full).save(f'{OUT}/brand/mtech-logo-full-white.png', optimize=True)
# square mark: swoosh + M (left part)
mark = to_alpha(lg.crop((20, 0, int(W * 0.415), int(H * 0.72))))
mark = mark.crop(mark.getbbox())
s = max(mark.size); sq = Image.new('RGBA', (s, s), (0, 0, 0, 0)); sq.paste(mark, ((s - mark.width) // 2, (s - mark.height) // 2), mark)
sq.save(f'{OUT}/brand/mtech-mark.png', optimize=True)
for size in (32, 180, 192, 512):
    t = Image.new('RGBA', (size, size), (255, 255, 255, 255)) if size >= 180 else Image.new('RGBA', (size, size), (0, 0, 0, 0))
    m = sq.resize((int(size * .86), int(size * .86)), Image.LANCZOS)
    t.paste(m, ((size - m.width) // 2, (size - m.height) // 2), m)
    t.save(f'{OUT}/brand/icon-{size}.png', optimize=True)
print('logo', full.size, noline.size)
