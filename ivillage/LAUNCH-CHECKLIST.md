# iVillage at Victoria — launch checklist

Refined design: **Under the Chimney** (`ivillage-1`). Verified 30 Nov 2026.

## Done
- Eight pages: Home, About, Menu, Reservations, Press, Gallery, Visit, 404.
- Self-hosted Fraunces and Manrope woff2; no external font requests.
- Google rating and count verified live: **4.1 from 1,112 reviews**.
- ResDiary widget embedded with fallback link; phone, email, maps and delivery links in place.
- SEO: a unique title, description and canonical URL per page, valid `og:type`, absolute OG image with dimensions and alt, JSON-LD, robots.txt, sitemap.xml. The 404 is `noindex`.
- Audit: 0 FAIL, 0 WARN. Device checks: 48 page/viewport passes at six widths, 0 failures.

## Needs owner confirmation before launch
1. **Production domain.** The canonicals, `og:url` and `og:image` use `https://ivillageatvictoria.co.nz/`. Change them all to the real launch domain.
2. **Wine list.** The supplied PDF is dated 2023. Confirm the current wine list and replace the link if a newer file exists.
3. **Menu prices.** Dishes and prices are from the July 2026 dinner menu. Confirm nothing has changed.
4. **Opening hours.** Current pages use the Google Maps hours (Monday closed; Tue–Fri 11:30–14:30 and 16:30–22:00; Sat–Sun 16:30–22:00). Confirm these match the restaurant's own records.
5. **Review snapshot.** "4.1 out of 5 from 1,112 Google reviews" is a verified static snapshot, not live. Update it before display as current, or remove the number.
6. **Booking embed.** The widget is a fixed 600px card, so its crop is tied to that width. If ResDiary changes the widget layout, re-check `polish.css` (`.reserve-frame iframe`). Test the iframe and "Open the booking form" on the live host, desktop and phone, and confirm the account ID is still current.
7. **Delivery links.** Confirm the Uber Eats and DoorDash store URLs still resolve.
8. **Assets.** Confirm publishing rights for the supplied photographs and the iVillage logo.
9. **404 hosting.** Ensure the host serves `404.html` for unknown paths (GitHub Pages, Netlify and most static hosts do this automatically).
10. **Press list.** Names and dates come from the restaurant's old Press page. Confirm each is still accurate.
11. **Parking.** "Free after 6:00pm and weekends, conditions apply" came from the old site; confirm the current policy.

## Build note
This folder was hand-edited after export. Re-running `build.py` and `export.py` in the site source will overwrite these changes.

## Not included
- No 404 redirect rules, server configuration or deployment.
- No live review counter, live availability API or booking confirmation flow.
