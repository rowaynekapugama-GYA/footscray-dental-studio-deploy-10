# Redesign Changelog: Footscray Dental Studio (v2 "Glowdent" design language)

Content, sitemap structure, URLs, copy and internal linking are unchanged from v1.
This revision is a complete visual redesign of all 31 pages plus a real-imagery pass.

## Global design system (new `assets/css/styles.css`)
- Floating pill header detached from the top edge, sticky with shadow transition; centred nav; navy "Book an Appointment" pill (gold hover) + gold-outlined emergency "Call Now" pill; collapses to a rounded card menu on mobile
- Services dropdown rebuilt as an **image mega menu**, pill-framed category photos (client-supplied) over each column, hover zoom, gradient fallbacks. Fixed the "opens then disappears" bug (hover/click toggle conflict + hover dead-gap; clicks now only open on desktop, hover-close has a 260 ms grace period and a bridged gap)
- All buttons are pills ending in a **circular badge with a thick diagonal ↗ arrow** (client-approved style), colour-swapping on hover with a diagonal slide and a springy entrance pop
- White / off-white `#f5f5f3` alternating sections; navy reserved for feature sections, CTA moments and the footer; 20–24 px radii everywhere; scroll-reveal (fade/translate) with `prefers-reduced-motion` respected
- Marcellus display type scaled up dramatically; Poppins body/nav/buttons

## Page-level
- **Home** (approved at checkpoint): full-viewport photo hero with dark scrim, trust-avatar strip, glassy stat + tech-chip cards; health-funds marquee; editorial statement with floating photos; service card grid with client icon tiles (enlarged) and featured All-on-X card; splits; offers grid; Visiting Us as three info cards + **full-width Google Map embedded from the practice's actual Google listing**; FAQ; pre-footer booking section; hero copy trimmed to its opening sentence per client request
- **All 30 remaining pages** rebuilt on the same components: photo heroes with in-hero breadcrumb pills and glass CTAs; steps as numbered tile grids; benefits as tick lists; "Who It's Suitable For" as photo splits; FAQ accordions; related-services card grids; the two-column booking form section pre-footer on every service/about/offers page (Book & Contact carry their own full form sections); dark-navy sections for Emergency hours and Book payments/cancellations
- **Footer** on every page: three rounded contact cards (Address / Phone / Email), newsletter sign-up line, logo, three link columns mapped to the sitemap, legal row, gold "Call Now" pill, and the giant cropped **FOOTSCRAY** watermark bleeding off the bottom
- **Legal/Sitemap**: solid-navy gradient heroes; **404**: restyled to match

## Imagery
- Client-supplied (imgur): home hero, two editorial floats, story image, five service icons, four mega-menu pills
- Higgsfield-generated (hosted URLs, per earlier step): five trust avatars + services photo card
- All other pages use curated **Unsplash stock** (heroes, splits, category/hub cards, team placeholders), every image has a graceful navy-gradient fallback if it fails to load
- All imagery is hot-linked per client instruction ("download and localise at the end"), see IMAGE-MANIFEST.md for the full URL map

## QA
- 31/31 pages rebuilt, zero remnants of the v1 design (verified by class-name sweep)
- 0 dead links / 0 root-relative links (filesystem-resolved check across every href/src); one `<h1>` per page; unique titles & meta descriptions
- Copy-verbatim check at the approved baseline (only layout adaptations, e.g. link rows rendered as cards)
- Browser pass at 390 px and 1440 px on 10 representative pages: no horizontal overflow, no JS errors; mega menu, drawer, accordions and both forms tested
- Contrast: token pairs unchanged from the audited AA set; hero text sits on a 45–80 % dark scrim

## Meet the Team split out, new logo artwork
- New logo artwork wired into the header and footer of all 32 pages (hot-linked pending the localisation pass). The footer lockup reverses the same asset out to white in CSS, so one file serves both placements
- **Meet the Team is now its own page at `/meet-the-team/`**, lifted out of About Us with the three practitioner profiles, the to-be-confirmed cards and the credentials note. It carries its own hero, breadcrumbs (Home › About Us › Meet the Team) and booking section. Header, footer, sitemap page and every internal link now point at the page rather than the old `/about/#meet-the-team` anchor
- **About Us hero reduced**: the intro paragraph moved out of the hero and now opens "Our Story" below it (all four lede paragraphs together, verbatim), leaving the hero as breadcrumbs, eyebrow, heading and two CTAs. Long client headings sitewide also step down a size so a hero never fills the whole viewport
- Site is now 32 pages; deploy zip re-cut with `index.html` at the archive root

## Logo & team update
- The official logo artwork now replaces the drawn recreation in the header and footer of all 31 pages: full-colour (gold wordmark, navy lockup) on light backgrounds, and a cream-recoloured variant generated for the dark footer, both trimmed to their artwork bounds and sized to the header pill
- **Meet Our Team** rebuilt: Dr Adeela Younis, Dr. Zainab Zahid and Dr. Nikhat H. Syeda now appear as full-width profile rows (client headshot one side, name and bio the other, alternating sides, photo pinning as the longer bios scroll) with their supplied bios reproduced verbatim; Dr Alan and Dr Abu Baker remain below as two balanced to-be-confirmed cards, and the review note now flags only what is still outstanding
- `IMAGE-MANIFEST.md` extended to cover every client-supplied page photo and the three headshots, so the pre-launch localisation pass has one complete download list

## Sitewide revision, hero text & card balance
- Every hero trimmed to breadcrumbs + eyebrow + heading + one short intro sentence (≤ ~40 words) + CTAs; the hero scrim lightened to match
- All remaining hero copy relocated **verbatim** into a new split "Overview" section directly below the hero (gold eyebrow + Marcellus heading left, relocated paragraphs right); merged into existing overview-style sections where one already existed (category pages → "What to Expect…", About → "Our Story", Book → "How Booking Works" intro, home → statement lead-in); Contact's 37-word hero already complied and was left as-is
- All card grids rebalanced: equal row heights (`align-items: stretch`, flex cards, bottom-pinned CTAs), count-aware column classes so no row is left with a stranded orphan, 5-item grids render 3+2 centred at desktop, 2+2+1-centred at tablet, stacked on mobile; single related-service cards centre; steps grids are count-aware (3, 4, 5→3+2, 6→3+3, 7→4+3)

## Blog preview and card link fixes (post-migration)
- **Read Article button is now a real link.** It was rendered as a `<span>`, so it looked like a button but did nothing. It is now an `<a>` pointing at the post, and the whole card is a click target via a stretched overlay on the title link.
- Fixed the overlay stacking order: the stretched `::after` sat above the button and the card image, which swallowed clicks on both. The button and the image link now sit above it (`z-index: 2`), so every part of a card opens the post.
- **New offline preview build** (`build/make_preview.py`, output `preview/`). Deployed blog pages use clean trailing-slash URLs, which browsers cannot follow when a page is opened straight from disk. The preview copy rewrites every internal link to a relative path with an explicit `index.html`, and adds a footer banner so the two folders are never confused.
- Blog page asset paths made relative (`relativize_assets()` in `common.py`) so CSS, JS and images load in a local preview while page links stay clean for SEO.
- **Self-hosting script for the blog images** (`build/selfhost_blog_images.py`, plus a curl-only `fetch-blog-images.sh`). Both now strip the WordPress crop suffix (`-300x240`) to request the full-size original from the old media library, falling back to the crop only when the original is gone. 35 of the 67 images were linked as 300px crops on the old site. The Python version caps the long edge at 1600px, re-encodes to WebP q82, keeps the smaller of the two, and writes a per-file CSV report.
- Post images now carry intrinsic `width`/`height` attributes (read from the file at build time) to eliminate layout shift, and any image narrower than 600px renders centred at its own size instead of being upscaled across the column.
- **Blog images self-hosted.** 59 images recovered from the old WordPress media library and installed; 8 that the old site had lost replaced with newly generated editorial photographs. No blog image hot-links to an external server any more. Provenance recorded in BLOG-IMAGE-CREDITS.md.
- Three of the replaced images were clinical close-ups on the old site (advanced decay, gum recession, cavity pain). These were deliberately not recreated: a generated close-up of a diseased mouth is a fabricated clinical image and reads as a real patient, which is an AHPRA advertising risk. Generic consultation and lifestyle scenes were used instead, and the alt text on those posts rewritten to match.
- All 199 blog `<img>` tags now carry intrinsic width and height, eliminating layout shift.
- All 8 generated replacements now installed and self-hosted (1024x688 WebP, 23-45 KB each). No placeholders remain: 67 of 67 blog images are real, and the whole blog image set is 2.0 MB.

## 3.0.0 (25 September 2026): the GYA dashboard

- Added the client dashboard at /admin (Payload CMS on Neon Postgres and Vercel Blob), the same as the Coastal Dental and Cronulla builds. Pages, blog posts, team, special offers, media library, enquiries, redirects, users, site settings.
- The live site is unchanged: same HTML, URLs, CSS, meta and schema. Proven by a byte comparison of every generated page against the launch build and a pixel diff at 1280 and 390.
- Every body section on the service, category, hub, emergency, book and about pages is now editable (heading, rich text, photo), plus every FAQ and every page's SEO fields.
- Blog posts are edited in the dashboard; the 32 launch articles were imported with their images. The blog is rendered by build/blog.mjs, a port of blog.py that reproduces its output exactly.
- Forms unchanged for visitors; each enquiry is now also stored in the dashboard.
- Fixed a raw markdown link on the Special Offers page ("[All-on-X](...)" now renders as a link).
- Dashboard in the practice's branding: the real logo on the sign-in screen, the arch mark as the icon, navy pill buttons, gold accents, Marcellus headings and Poppins text, the site's off-white ground.
- A malformed BLOB_READ_WRITE_TOKEN (quotes, the name pasted in front, or the wrong value) no longer stops the dashboard: quotes and the name are stripped, and anything still unusable switches photo uploads off with a message on the dashboard saying what is wrong.
- Preview deployments need no per-branch address setting: the dashboard's API calls are relative on previews.
- Removed the interim JSON-on-GitHub admin panel (api/admin, admin/) and its environment variables.

## 3.1.0 (26 September 2026): visual dashboard, same as Coastal Dental

- /admin is now a visual editor in the Coastal Dental layout: dark menu on the left (Pages, Blog posts, Team, Special offers, Practice details, Enquiries, Settings, Signed in as, Sign out), and a page editor that shows the real page. Click any text to edit it in place, click any photo to replace it, Desktop and Mobile preview, Save changes.
- Right-hand panel on every page: Content (every photo on the page with its alt text and a Replace button), SEO (title, description with character counts and a Google preview, sharing image, hide from Google, restore launch wording) and Sections (drag to reorder, hide or show).
- Blog editor with a toolbar (headings, bold, italic, links, lists, quotes, photos), featured image, summary, category, date, web address, SEO fields and the surgical procedure note. Save draft, Publish, Unpublish, Delete.
- Team, Special offers and Practice details (phone, email, address, maps link, hours, announcement bar, reviews link, socials) as simple forms. Enquiries list with Followed up. Settings: update the website now, change password, add editors, redirects.
- Saving updates the website by itself; there is no separate Publish step.
- Page content now lives in one database document (site-content) keyed like the page markers, with the last 25 saves kept as versions GYA can restore from /cms.
- The Payload admin moved to /cms (GYA only). Blocked in robots.txt and noindex.
- The live site is unchanged. Tested: a text edit, a photo swap with new alt text, a new SEO title and a hidden section on the About page each came through in the published HTML and nothing else changed; restoring the content gave back byte-identical pages.
- Safety: until the 32 launch articles have been imported (the first import waits for a working Blob token), a build keeps the committed blog instead of the empty database, so an early save can never empty the live blog. The Blog posts screen says so and hides New post until then.
- ADMIN_EMAIL / ADMIN_PASSWORD now create that login on the next build whenever no account has that email yet (previously only when there were no users at all). Existing accounts are never changed.
- Sign-in rescue: signing in with exactly ADMIN_EMAIL and ADMIN_PASSWORD (as set in Vercel) now always works, even if the build did not create the account: the account is created, or its password reset to ADMIN_PASSWORD and any lockout cleared. Deleting ADMIN_PASSWORD in Vercel turns this off.

## 3.1.1 (28 September 2026): client corrections

- Phone number is now (03) 7044 7722 (tel:+61370447722) everywhere: header and footer Call buttons, contact cards, emergency banner and text, FAQ answers, blog pages, the enquiry auto-reply, and the Dentist structured data. The generators (build/common.py, glow.py, blog.mjs), build defaults, lib/config.cjs, content/schema.json and the copy docs are updated too; a sweep for "9000 0792" and "390000792" finds nothing.
- Opening hours: Tuesday is now 9:00am to 6:00pm. Hours are five rows (Monday; Tuesday; Wednesday to Friday; Saturday; Sunday by appointment) on the homepage, contact and emergency pages. The footer line uses short day names so it stays on one line on desktop. The structured data gives Tuesday its own entry closing 18:00, both in the generator and from lib/content.cjs hoursToSpec().
- Google Map: the homepage and contact page embed the Footscray Dental Studio listing (standard map, AU locale) in place of the old Ezy Dental Group one; iframe classes and lazy loading unchanged. Every Get Directions link and the footer address link go to the new listing. The structured data gains hasMap for the listing and its coordinates (-37.7993294, 144.8944961).
- Content already saved in the database gets the same three corrections on the next build (cms/fixes.ts, run by bootstrap, safe to run repeatedly), so the dashboard and the live pages agree.
- Blog posts screen: when the launch articles are not in the dashboard yet, an admin can press "Load the 32 articles now". It copies the 67 article photos to Blob, the 32 articles and the pages into the database in steps of about 40 seconds with progress shown, then starts a website update. Safe to press again; finished items are skipped. Any photo storage error is shown on screen instead of only in the build log. Tested from an empty database: 67 photos, 32 articles, and the pulled blog is byte-identical to the committed one.
- The import finds the project files inside the deployed dashboard (it used to look for them next to its own compiled file), and the dashboard's function now ships the blog photos and article sources it needs.
- Bootstrap carries on to the import even if creating the admin login fails.
- Fix: on Vercel the photo library query asked for a "_objectkey" column the database did not have (the Blob storage plugin adds it only when Blob is configured, and the migrations were generated without Blob). The storage fields are now always part of the schema, and migration 20260928_012131_blob_storage_fields adds "_objectkey" and "prefix" to the media table on the next build. This also fixes the photo picker and uploads.

## 3.2.0 (7 October 2026): online booking via CareStack

- Every booking button on the site now opens the CareStack online booking (https://onlineappointment.carestack.au/?dn=asmiles&In=1#/home) in a new tab (target="_blank" rel="noopener noreferrer"): the header and mobile menu "Book an Appointment", the homepage hero, the "Ready to book" banner on every page, the booking cards on the homepage and contact page ("Book Online"), the special offer cards, the emergency page banner, every "Book a ... Consultation" button row inside service pages, the blog post call to action, the 404 page, the footer "Book an Appointment" link, and the "Book Online" button on the Book an Appointment page itself (previously an in-page anchor).
- One place to change it: BOOKING_URL in build/common.py (the generators) and in cms/fixes.ts (the dashboard side); build/blog.mjs carries a copy for the blog.
- Content saved in the database gets the same change on the next build (cms/fixes.ts, safe to repeat), and the rich text converter keeps the new tab attributes when a section is edited in the dashboard.
- Left as they were: phone and email links, "Contact Us" buttons, the Book an Appointment page's own enquiry form, and the Sitemap page's listing of that page.
- test/richtext-roundtrip.ts now uses repository-relative paths.

## 3.2.1 (20 October 2026): Google Ads tag

- The client's Google Ads tag (gtag.js, AW-18516198136) is the first thing inside <head> on every public page, exactly as supplied (ADS_HEAD in build/glow.py; the blog pages take their head from the same source). It sits alongside the existing Google Tag Manager container GTM-MTVSMPG7.
- The dashboard's page preview strips the Ads tag as it already did for GTM, so editing a page never fires ad hits.
- No other change to design, copy, layout, images or dependencies. There is no Content Security Policy on the site, so nothing needed allowing.

## 3.2.2 (26 October 2026): homepage "Why us" paragraph order

- Client request: the two paragraphs in the homepage "Why us" section are swapped, so "Our team brings more than 20 years ... our studio is equipped with:" now sits directly above the equipment list (it sits next to the list on desktop and directly above it on mobile). Wording unchanged, em dash included.
- Changed in the generator (build/glow.py prints the copy doc's second paragraph first), in content/site.json (home.why_text), and for the live database in cms/fixes.ts (swaps the two paragraphs on the next build, only if both are present and unedited in the old order; safe to repeat).
- The copy doc (build/copy/01-home-page-copy.md) already had the right order (intro, list, closing line) and is unchanged. The text appears nowhere else on the site, including meta descriptions.
- Both paragraphs sit inside one reveal block, so the scroll animation is unaffected.

## 3.2.3 (28 October 2026): updated CareStack booking link

- Client request: every booking button now opens the updated CareStack link https://onlineappointment.carestack.au/?dn=asmiles&ln=1 (was https://onlineappointment.carestack.au/?dn=asmiles&In=1#/home). Same buttons as 3.2.0, still in a new tab; nothing else changed.
- Changed in BOOKING_URL (build/common.py, cms/fixes.ts, build/blog.mjs), the 23 button rows in content/site.json, and the regenerated pages in site/. cms/fixes.ts also swaps the old link for the new one in content saved in the live database on the next build (safe to repeat).

## 3.3.0 (1 December 2026): Dr Duy Doan on Meet the Team

- Client request: Dr Duy Doan added as the fourth practitioner on /meet-the-team/, after Dr Nikhat. Role "Dentist", the "Meet Dr Duy" text from his website content doc word for word, plus one line with his qualification (Doctor of Dental Medicine (DMD), University of Sydney, 2024) and AHPRA general registration with his registration number (DEN0002924124, confirmed by the practice).
- Photo: his supplied headshot, cropped to the team photo shape and saved in the repo as site/assets/img/team-duy.webp (800 x 920, 22 KB). Not hotlinked.
- Changed in TEAM_FEATURED (build/rollout.py), content/site.json (team), and the regenerated site/meet-the-team/index.html. cms/fixes.ts adds him to the team list saved in the live database on the next build. It runs once only (marked in _fixes), so if the practice later edits or removes him in the dashboard, that change is kept.
- Left out for now, pending the practice's review notes in the content doc: the services list, suburbs served, "Why patients choose Dr Duy" and the FAQs (they suit a profile page of his own).

## 3.4.0 (1 December 2026): practitioner profile pages and Meet the Team menu

- Client request: every dentist has a page of their own, and their names are in the main menu.
- New pages: /dentists/dr-adeela/, /dentists/dr-zainab/, /dentists/dr-nikhat/ and /dentists/dr-duy/ (profile_page in build/rollout.py). Each has the photo and bio, an "Our Other Dentists" strip linking the rest of the team, the booking section, and Person schema (structured data) pointing at the practice.
- Dr Duy's page carries his whole content doc as the clinic approved it (build/copy/27-dr-duy-doan-profile-copy.md): Meet Dr Duy, Qualifications & Registration, Professional Background, Services & Treatments, Areas of Special Interest, Why Patients Choose Dr Duy, Patient FAQs and Areas Footscray Dental Studio Serves. Wording unchanged; the qualification line uses a comma instead of a dash, and the service items and phone number link to their pages. The doc's internal compliance and review notes are not published.
- Dr Adeela, Dr Zainab and Dr Nikhat: full pages from their own Footscray content docs, supplied the same day (build/copy/28 to 30), wording unchanged apart from a comma for a dash in one qualification line and a rejoined line-break hyphen. Extra sections from those docs: Languages Spoken (Dr Adeela) and Professional Memberships & Recognition (Dr Zainab).
- Meet the Team now uses the same "Meet Dr ..." text from those docs as each bio, and the names as the docs give them (Dr Zainab Zahid, Dr Nikhat Hashmi Syeda), so the team page and the profiles agree (the old bio said 16 years for Dr Adeela; the doc says more than 19). cms/fixes.ts makes the same change in the live database once, only where the bio or name is still the old, unedited text.
- Menu: "Meet the Team" is now a dropdown on every page (desktop and the mobile menu) listing each dentist with their photo, plus "Meet the whole team". Built from one list, build/team.py, shared by the menu and the pages.
- Meet the Team page: a "View full profile" button under each bio. The link belongs to each person's entry in the dashboard (team[].profile), so reordering the team keeps every button with the right person; cms/fixes.ts adds the links to the live database once. A practitioner without a profile page simply has no button.
- Dashboard: the four pages appear under a new "Team" group in Pages, every heading, paragraph, list and FAQ editable like the service pages. Saving the team list keeps the profile links (cms/editor.ts).
- SEO: the pages are in sitemap.xml (build/blog.mjs picks up anything in site/dentists/) and on the Sitemap page. The old Ezy Dental Group addresses /dentists/dr-duy/ and /dentists/dr-zainab/ now 301 to the matching new pages instead of Meet the Team (content/old-domain-redirects.json and build/redirects.py; the CSV and .htaccess exports regenerated).

## 3.4.1 (2 December 2026): Dr Nikhat's name, AHPRA numbers

- At the practice's request, "Dr Nikhat Hashmi Syeda" is now "Dr Nikhat Syeda" everywhere: the menu, Meet the Team, her profile page (heading, bio, page title and description), the other dentists' pages and the Sitemap page. Changed in build/team.py, build/copy/30-dr-nikhat-syeda-profile-copy.md and content/site.json; cms/fixes.ts swaps the name in the live database on the next build.
- AHPRA registration numbers supplied by the practice and added to the Qualifications & Registration lists: Dr Zainab DEN0002877145, Dr Nikhat DEN0004074947 (build/copy/29 and 30). All four profiles now show one.
- Also confirmed by the practice, no change needed: Dr Adeela is an Invisalign provider, each dentist's listed treatments are correct, and the Glenroy Smiles Dental details stay.

## 3.4.2 (2 December 2026): new Google Tag Manager container, Search Console

- Google Tag Manager: container GTM-5JVVPR8Z replaces GTM-MTVSMPG7 on every page, installed immediately after <head> exactly as Google's install screen supplied it (Google's newer "Google tag" form, which has no noscript part, so the old noscript iframe after <body> is gone). The client's Google Ads tag (AW-18516198136) stays, straight after it. GTM_ID / GTM_HEAD in build/glow.py.
- Google Search Console: the site-verification meta tag is in the <head> of every page, homepage included (GSC_META in build/glow.py).
- build/blog.mjs copies the head and body start from a generated page by position (favicon link to </head>, <body> to the skip link) instead of looking for the old GTM end comments, so tracking tags can move without breaking the blog build.
- Checked on all 72 pages: the container is first in <head> and loads once, the Ads tag and verification tag are present once, GTM-MTVSMPG7 appears nowhere, and nothing outside <head> changed. The dashboard preview still strips both Google tags (cms/editor.ts matches the same comments).

## 3.4.3 (4 December 2026): GTM-MTVSMPG7 back, alongside GTM-5JVVPR8Z

- The GYA team reported Footscray's Google Tag Manager container GTM-MTVSMPG7 missing from the site (3.4.2 had replaced it with GTM-5JVVPR8Z). Rowayne chose to run both, so every page now loads GTM-5JVVPR8Z and GTM-MTVSMPG7, each in the short snippet exactly as supplied, immediately after <head>, followed by the Google Ads tag AW-18516198136 and, further down the head, the Search Console verification tag. GTM_IDS in build/glow.py.
- Checked on all 72 pages: each container loads once, first in <head>; nothing outside <head> changed; the dashboard preview still strips all Google tags.
- Watch for double counting: if both containers (or a container and the direct Ads tag) fire the same GA4 or Google Ads tags, visits and conversions count twice.

## Unreleased (14 December 2026): Clear Aligners page

- New page at /services/cosmetic/clear-aligners/, in Cosmetic Dentistry (breadcrumb Home › Services › Cosmetic Dentistry › Clear Aligners), built by the same service_page() template as Teeth Whitening so the layout and design match. Copy, FAQs, title tag and meta description are from the practice's Clear Aligners content doc (build/copy/15b-clear-aligners-page-copy.md).
- Photo: the practice's own teeth-straightening-for-adults.webp (already the featured image of the Teeth Straightening for Adults post) in both the hero and the "Is this right for you?" split, alt text "Smiling patient relaxing in a dental chair". Replace either in the dashboard when a dedicated photo is available. The hero photo is positioned at "80% 50%" (inner_hero() and service_page() take an optional hero_position; no other page uses it) so her face is not cut off on phones; on wide screens the photo is cropped top and bottom only, so desktop is unchanged.
- Booking section: the page has its own paragraph from the content doc. service_page() takes an optional booking_text for this; every other page keeps the standard paragraph.
- Cosmetic Dentistry page: Clear Aligners is a fifth card, after the four existing ones (build/copy/14). It is part of the page itself, not the saved content: nothing is written to the database, and content/site.json and cms/fixes.ts are unchanged. build/rollout.py renders cards listed in FIXED_CATEGORY_CARDS without data-cms markers, after the saved cards, and marks the list data-cms-list-tail="1"; lib/content.cjs keeps those last children in place after the saved items (and leaves them out of the dashboard's editable list). Lists without the attribute render exactly as before. The four saved cards stay editable in the dashboard as before; the Clear Aligners card is changed in build/copy/14 and the generator, not in the dashboard.
- Header menu: Services > Cosmetic lists Clear Aligners directly after Smile Makeovers (COS_MENU in build/glow.py, used only by header_v2()). COS_SUBS itself is unchanged, so the footer and the service-link lists are as before. Every page carries the header, so every page in site/ gains that one menu line and nothing else. Listed on the Sitemap page (COS_EXTRA in build/rollout.py) and in sitemap.xml (build/blog.mjs, and build/blog.py to match).
- Generated with only the three affected pages written (Clear Aligners, Cosmetic, Sitemap). Checked: Teeth Whitening and the other 70 existing pages are byte-identical before and after, in site/ and in the built public/; all 55 items from the content doc are on the page.
- Running the Python generators on Windows: Path.write_text writes "\r\n" line endings there, so every regenerated page would differ from the committed "\n" files. Generate on macOS/Linux, or force "\n" when writing.

## Unreleased (14 December 2026): clean URLs, 301 from /index.html

- Every page was reachable at two addresses (/about/ and /about/index.html, / and /index.html), and the 37 Python-generated pages linked to the index.html form (2,354 links). Canonical tags were already clean and are unchanged.
- middleware.ts: any /…/index.html request (outside /admin, /cms, /api, /_next) gets one permanent 301 to the clean URL, query string kept: /about/index.html -> /about/, /index.html -> /. The clean URL is still served from index.html by the internal rewrite, so there is no loop. The /about -> /about/ 308 is unchanged.
- build/common.py write_page(): generated pages now keep clean root-relative page links (/about/), as the blog pages already did; asset paths stay relative. The 404 page keeps root-based paths throughout, so it is styled and its links work at any missing address (before, served below the root, its stylesheet and links resolved wrongly). write_page(..., clean_urls=False) restores the old relative index.html links for opening pages from disk.
- Regenerated the 37 pages: same content, every link points at the same page, only the form changed. The 36 blog pages, CSS, JS, images and sitemap.xml are unchanged.
