# SEO audit: ignivance.in (29 Nov 2026)

Covers the full site audit, the homepage in depth, AI search (GEO), structured data (schema) and local SEO.

## Score

| Area | Before | After this change | Notes |
|---|---|---|---|
| Technical SEO | 80 | 90 | HTTPS, www and http redirects, sitemap, robots, canonicals with trailing slash all fine. Fixed one broken link (/work). |
| On-page SEO | 45 | 85 | Homepage title and H1 had no target keyword. Now "Web Development Company in Hyderabad" in title, H1 and intro. All titles 60 characters or less. |
| Content | 50 | 75 | 15 new pages, each with its own search intent and 600 to 1,000 words. Homepage grew from 823 to 1,272 words. |
| Schema | 55 | 90 | Removed fake street address and map pin. Added contact point, opening hours, WebPage and Service per landing page, consistent trailing-slash URLs. |
| Local SEO | 30 | 60 | Address removed (remote team), areas served listed. The rest depends on a Google Business Profile, which only you can create. |
| AI search (GEO) | 55 | 85 | Every landing page opens with a short quotable answer, llms.txt rewritten, homepage questions added. |
| Images and brand | 40 | 90 | Favicon and share image still showed the old green tree logo. Replaced with the new IGNIVANCE mark. |
| **Overall** | **~52** | **~83** | |

## What was wrong (before)

Critical:
1. **Homepage did not target the main search.** The title was "Websites, Apps and Software in Hyderabad" and the H1 was "Software That Grows With Your Business". No page used "web development company in Hyderabad", "web agency", "website design company" or "SEO company".
2. **Old logo in browser tabs and link previews.** favicon, app icon and og-image were the 2025 tree logo.
3. **Schema claimed a street address and map pin** (Hitech City, 500081) that you do not have. That is a policy risk for Google Business Profile and a mismatch once you list as a remote, service-area business.

High:
4. Only 7 service pages could rank. No pages for design, SEO, redesign, maintenance, landing pages, Next.js, small business, startups, or industries.
5. No list of areas served, so there were no signals for Hyderabad localities.
6. `sameAs` pointed to a Google Maps search URL, not a real profile.
7. Breadcrumb and service schema URLs had no trailing slash, unlike the canonicals.
8. Blog titles were 66 to 93 characters and got cut off in results.

Medium:
9. Two meta descriptions were too short (cookies page and the AI service page).
10. llms.txt still listed the old address and links without trailing slashes.
11. robots.txt had a non-standard `Host` line.

## What changed

- Address removed everywhere: footer, contact page, privacy, terms, hero and schema. The site now says "Remote team, based in Hyderabad".
- New favicon, app icon, logo.png and 1200x630 share image in the new brand.
- Homepage: new title, H1 and intro with the target keyword, plus three new sections: Specialities (links to all landing pages), Areas we serve (24 Hyderabad localities and wider regions) and six quotable questions.
- 15 new pages, each mapped to its own keywords in `docs/seo-keyword-map.md` (273 keywords across 28 pages):
  - Services: website design company, SEO company, website redesign, maintenance, landing pages, Next.js development, small business websites, startup MVPs.
  - Industries: ambulance and emergency, events and weddings, clinics and hospitals, real estate, restaurants, schools. A hub page sits at /industries/.
- Schema: Organization plus ProfessionalService with city-only address, contact point, opening hours and broader `knowsAbout`. Each landing page has WebPage and Service schema; breadcrumb and service URLs are consistent.
- Titles were shortened, descriptions lengthened, the sitemap includes the new pages, and llms.txt was rewritten.
- Footer gets a Specialities column, and the services page links to every speciality and industry.

Checked locally: all 45 sitemap pages return 200 and have exactly one H1. All titles are within 60 characters and the JSON-LD is valid. There are no broken internal links and no horizontal scroll on phones. The homepage spark still lands in the footer.

## What only you can do (this is what decides rank 1)

On-page work is now strong. To rank first for the competitive Hyderabad terms you also need the following, in this order:

1. **Google Business Profile.** Create it as a *service-area business*, with the address hidden and Hyderabad and nearby areas as service areas. Use the category "Website designer", with "Software company" and "Internet marketing service" as extras. Then put the profile's share link in `company.social.googleBusiness` in `src/data/company.ts`. This is the biggest single factor for "web agency in Hyderabad" map results.
2. **Reviews.** Ask each past client (Pooja Sounds, the ambulance operators, Grand Diva) for a Google review that mentions what you built.
3. **Google Search Console and Bing Webmaster Tools.** Verify ignivance.in, submit `https://ignivance.in/sitemap.xml`, and request indexing for the homepage and the new pages.
4. **Citations.** List the same name, phone and website (no address) on JustDial, Sulekha, IndiaMART, Clutch, GoodFirms, DesignRush and LinkedIn Company Page.
5. **Backlinks.** Add a "Website by Ignivance" footer credit on client sites (with their permission), write guest articles, and get listed in Hyderabad startup and business directories.
6. **Keep publishing.** Write one useful article a month aimed at a keyword in the map, and link it to the matching service page.
7. **Unconfirmed claims.** Confirm or remove "replies within one working day" and the receipt promises, as noted earlier.

How we would know it is not working: after 90 days, Search Console shows fewer than 100 impressions a month for "web development company in hyderabad" and the matching variants. If that happens, the gap is off-page (profile, reviews, links), not on-page.
