# iVillage at Victoria — launch checklist

Refined design: **Under the Chimney** (`ivillage-1`). Verified 30 Nov 2026, updated 1 Dec 2026.

## Done
- Eight pages: Home, About, Menu, Reservations, Press, Gallery, Visit, 404.
- Self-hosted Fraunces and Manrope woff2; no external font requests.
- Google rating and count verified live on 30 Nov and refreshed on 1 Dec 2026: **4.1 from 1,112 reviews** (unchanged).
- ResDiary widget embedded with fallback link; phone, email, maps and delivery links in place.
- Every "Book a table" call to action now offers the online booking page first and the phone number second.
- SEO: a unique title, description and canonical URL per page, valid `og:type`, absolute OG image with dimensions and alt, robots.txt, sitemap.xml with `lastmod`. The 404 is `noindex`.
- Structured data (JSON-LD `Restaurant`) on every page, now including `acceptsReservations`, `hasMenu` and map coordinates.
- 404 page uses root-relative paths, so it displays correctly at any URL depth.
- `.htaccess` (Apache): 404 page, HTTPS and non-www redirects, old WordPress URL redirects (with or without trailing slash), compression, browser caching and basic security headers.
- Mobile menu closes with Escape.
- PDF menus compressed from the originals linked on the live site; text and all 15 pages verified.
- Old WordPress URLs redirected in `.htaccess`, `_redirects` and `vercel.json`.
- Final checks: 48 page/viewport checks, 0 failures; audit 8 pages, 0 FAIL, 0 WARN.

## Before launch — needs action
1. **Compress the PDFs — done.** Dinner menu 14.05 MB to **1.78 MB**, wine list 7.52 MB to **1.02 MB**. Same file names, text layer preserved, all 15 pages checked for rendering.
2. **Production domain — verified.** Every canonical, `og:url`, `og:image`, JSON-LD URL, robots.txt and sitemap entry already uses `https://ivillageatvictoria.co.nz/`, matching the live site. No `www` variant anywhere.
3. **Host redirects — ready for Apache, Netlify, Cloudflare Pages and Vercel.** `.htaccess`, `_redirects` and `vercel.json` all map the old WordPress URLs. GitHub Pages cannot issue server-side 301s, so if that is the host, redirects must be handled another way.
4. **After going live (still pending):** add the site to Google Search Console, submit `sitemap.xml`, run the home page through Google's Rich Results Test, and update the website link on the Google Business Profile.

## Needs owner confirmation
1. **Bhatti Ka Murg — resolved.** The source PDF places it under **Midway**, not Begin. Moved to Midway on the menu page.
2. **Gluten-free labels — matches the source.** The PDF marks only the poppadom platter as GF, and the site does the same. Owner may still confirm whether other dishes should be labelled; do not add GF claims without confirmation.
3. **Wine list — still needs a current file.** PDF metadata confirms creation on 12 March 2023. The site links this file; supply a newer one if one exists.
4. **Menu prices — checked against the source PDF.** All dishes matched except **Paan Kulfi**, which was $16 on the site and **$18** in the PDF; corrected. Owner should still confirm the menu in current use.
5. **Opening hours.** Pages use the Google Maps hours (Monday closed; Tue–Fri 11:30–14:30 and 16:30–22:00; Sat–Sun 16:30–22:00). Confirm they match the restaurant's own records.
6. **Reviews on the home page.** Three Google reviews are shown with reviewer names, and "4.1 from 1,112" is a static snapshot, refreshed 1 Dec 2026. Confirm the owners are happy to republish named reviews, and refresh or remove the rating number before launch.
7. **Booking embed.** The widget is a fixed 600px card cropped in `polish.css` (`.reserve-frame iframe`). Tested locally at desktop and phone with the full form visible. Still needs testing on the live host and confirmation that the ResDiary account ID is current.
8. **Delivery links.** Confirm the Uber Eats and DoorDash store URLs still resolve.
9. **Assets.** Confirm publishing rights for the photographs and the iVillage logo.
10. **Press list.** Names and dates come from the restaurant's old Press page. Confirm each is still accurate.
11. **Parking.** "Free after 6:00pm and weekends, conditions apply" came from the old site; confirm the current policy.

## Build note
This folder was hand-edited after export, including the 1 Dec 2026 fixes. Re-running `build.py` and `export.py` in the site source will overwrite these changes. The generator still contains the old customer-facing wording: "Mentions as listed on the restaurant's own press page", "These mentions are listed by the restaurant", "If the embedded booking page does not load", and "Vegetarian and gluten free dishes are marked". Re-apply the rewritten copy if you regenerate.

## Not included
- No deployment or hosting setup.
- No live review counter, live availability API or booking confirmation flow.
