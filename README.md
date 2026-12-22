# Ironhills Landscaping website (GitHub Pages)

This repo is the **live website for https://www.ironhillslandscaping.com**, served by **GitHub Pages**. It's a plain HTML/CSS rebuild of the former Wix site, made on 2026-11-24.

> **Went live 2026-11-30.** The `CNAME` file sets the custom domain to `www.ironhillslandscaping.com`, and GitHub redirects the bare domain to `www`. Pages are indexable, `robots.txt` allows all crawling and points to `sitemap.xml`, and every page's canonical and `og:url` tags use `https://www.ironhillslandscaping.com/<path>/`.
>
> **DNS** is managed in Wix (name servers `ns14`/`ns15.wixdns.net`): the apex A records point to GitHub Pages (185.199.108-111.153), and `www` is a CNAME to `ironhillslandscaping.github.io`. The Google Workspace MX records and the Google site-verification TXT record are unchanged. `ironrockretention.com` forwards here through the separate `Ironhillslandscaping/ironrockretention-redirect` repo.

## What's here

| Path | Contents |
|---|---|
| `index.html`, `*/index.html` | 65 pages: home, services, 13 service pages, design, gallery, careers, contact, book-online, blog index, the blog category page, 31 blog posts, the locations hub, and 11 city pages. These mirror the live URLs (`/services/`, `/locations/orem/`, `/post/<slug>/`, and so on). |
| `assets/img/` | Images downloaded from the Wix media CDN, sized for display. Large PNG photos were recompressed to JPG. |
| `assets/video/` | Wix-hosted videos (section backgrounds and inline clips) downloaded at 720p. |
| `assets/embeds/` | The two JobTread request-form embeds, copied verbatim from the Wix "HTML embed" boxes (contact page and design page). |
| `assets/css/site.css`, `assets/js/site.js` | Shared stylesheet, plus a small script for the mobile menu and dropdowns. |
| `assets/css/ads-landing.css`, `assets/js/ads-landing.js` | Styles and small helpers for the paid-search consultation landing page. |
| `CNAME`, `robots.txt`, `sitemap.xml`, `404.html`, `.nojekyll` | Custom domain, allow-all crawl rules, sitemap of the 65 public pages, not-found page, and a flag telling GitHub Pages to skip Jekyll processing. |
| `thank-you/` | The noindexed form-confirmation page from the Wix site. |
| `request-free-consultation/` | Noindexed Google Ads consultation landing page. The form is the GoHighLevel **IHL Google Ads Form** (`55XyjbmuUzYMtqpso3tk`). Confirmation page: `/request-free-consultation/thank-you/`. These URLs are omitted from `sitemap.xml`. |
| Redirect stubs | Small pages at the old Wix redirect paths (`/orem`, `/coming-soon-03*`, `/copy-of-*`, `/general-3`, `/locations/copy-of-*`, `/locations/hila`). They forward visitors to the new page with a meta refresh and script, and carry a canonical tag. These replace the 301 redirects that were set in Wix's URL redirect manager. |
| `tools/linkcheck.py` | Local link and asset checker. |
| `tools/build/` | The capture and build scripts used to generate the site (see below). |

All internal links are **relative**, so the site works on the custom domain or from a local folder server. Wix URLs without a trailing slash (such as `/services`) get a 301 from GitHub to the slash version (`/services/`). External links are unchanged: Calendly booking, Google reviews and maps, YouTube, social profiles, `tel:` and `mailto:`.

## How it was built (2026-11-24)

1. **Page list:** taken from the live Wix sitemaps (`pages-sitemap.xml`, `blog-posts-sitemap.xml`, `blog-categories-sitemap.xml`) and checked against the header menu.
2. **Capture:** `tools/build/capture.py` opened each live page in headless Chrome (Playwright) at 1280px wide, scrolled it so lazy content loaded, and ran `tools/build/extract.js`. That script records each section's background (color, image, video, opacity) and every visible element: rich text with its fonts, sizes, and colors; images; buttons; containers or cards; forms; embeds; and videos. It also records each element's on-page position.
3. **Build:** `tools/build/build.py` turns that geometry into responsive rows and columns using percentage widths, so each section keeps the live order and layout and collapses to a single column on phones. It downloads the media, maps Wix fonts to close web-font equivalents, and rewrites links.
   - Fonts: Corben, Cormorant Garamond, Barlow, Poppins, and Playfair come from Google Fonts. Helvetica uses the system font. Avenir maps to Nunito Sans.
   - Text, headings, phone numbers, prices, and reviews are copied verbatim from the rendered pages. Nothing was added or reworded.

To rebuild after the Wix site changes:

```bash
pip install playwright pillow      # uses the system Chrome at /usr/bin/google-chrome
cd tools/build
python3 capture.py urls.txt --force    # writes pages/*.json, raw/*.html, shots/*.png
python3 build.py ../..                 # regenerates the site into the repo root
# NOTE: the build script still writes the old noindex sample head. After a rebuild, re-apply the
# go-live changes (no noindex tag; canonical/og:url; CNAME, robots.txt, sitemap.xml; thank-you page and redirect stubs).
```

## Check links locally

```bash
python3 -m http.server 8000          # from the repo root
python3 tools/linkcheck.py http://localhost:8000/
```

## Static-hosting limits (Wix features that can't run on GitHub Pages)

- **Wix Forms:** the contact form on the 11 city pages and the newsletter signups on the home, landscaping-design, and outdoor-lighting pages post to Wix servers. They are rebuilt with the same fields for layout only. Their button sends visitors to the Contact page, where the JobTread request form works. Each one has an HTML comment saying so.
- **JobTread forms** on the contact and design pages use the same embed code as the live site and submit straight to JobTread.
- **Booking and consultation buttons** link to Calendly, the same as on the live site, so they keep working. The Wix Bookings page (`/book-online`) showed "Nothing to book right now," and that text is copied as-is.
- **Blog:** Wix blog comments, likes, view counts, share buttons, and the member login aren't included. The post content and recent-post cards are.
- **Slideshows:** Wix sliders (design-page videos, wood-features photos) are rebuilt as horizontal scroll strips.
- **Wix Chat, the site-members area, and Wix's Google-reviews badge widget** aren't copied. The "Read our Google reviews" button still links to the Google listing.
