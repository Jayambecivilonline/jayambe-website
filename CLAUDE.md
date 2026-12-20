# Jay Ambe Engineering Works — website

Website for jayambeengworks.in, an industrial construction / EPC contractor in Nandesari, Vadodara, Gujarat. The domain is registered with GoDaddy, and the site will be hosted on GitHub Pages. See `plan.html` for the full content and design plan.

## Selling framework (owner's requirement, applies to every sales page)
Home, every Service page and every Industry page are laid out top to bottom as:

1. **MCB (Mass Control Bait)**, the hero: an attention-grabbing headline, then 3–5 hooking bullet lines that expand on it, then a CTA that scrolls into Phase 1.
2. **Phase 1, introduction, story and trust:** the "story" is **NOT the founder's story**. Bring the customer in with **the real question they have** (for example "Why do some new plants start on time while others run months late?"). Then name the problems they recognise (calm and factual, no dramatised made-up timelines; the owner found those unconvincing), show trust proof (since 1996, stats, client names), and finish with an **open loop** that creates curiosity ("it comes down to 3 decisions… ↓"), which Phase 2 answers. The founder's story belongs only on the About page.
   - **Proof beats promises.** Back every claim with real evidence. `src/components/DprSample.astro` re-creates a real daily progress report. Keep it anonymous: never name its client, project or author anywhere, including code comments and these notes, because the repository is public. Never alter its figures.
3. **Phase 2, transformative insight:** this must actually CHANGE how the reader sees the decision, not repeat what they know. The homepage has two parts: (a) "the 3 decisions", which answer the Phase 1 open loop and come with the real DPR as proof; (b) the core reframe **"You're comparing the wrong number."** The quote is paid once, but delay is paid every month in lost production. This is shown with the interactive cost-of-delay calculator (`src/components/DelayCalculator.astro`), where visitors enter their own numbers, so nothing is invented. The worries cards follow it.
4. **Phase 3, the choice:** a win-or-lose comparison (lowest bidder vs Jay Ambe) that leans on fear of loss and is backed by proof such as case studies and testimonials.
5. **Phase 4, offer and CTA:** a free site visit and scope assessment, a quote within 48 hours, a downloadable company profile, a short form, and Call and WhatsApp buttons.

**Homepage MCB slider:** the homepage hero rotates several MCBs every 6 s (`src/components/HeroSlider.astro`), pausing on hover or touch. Add or edit MCBs in `src/data/mcbs.ts`. Slide 1 is always the main new-projects message. Current slides: new plant, precast compound walls, shutdown, fire fighting, brownfield expansion (5, which is the recommended maximum).

Supporting pages (About, Projects, Safety, Careers) end with the Phase 4 CTA band.

**Positioning (owner, 13 Oct 2026):** the site exists to win **NEW projects and new customers**: new plants, expansions and new units (greenfield and brownfield). Shutdown and maintenance work is only one service among many, so never make it the headline or the main story.

**Honesty rule:** never invent statistics, client names, certifications or urgency. Use only facts the owner has confirmed, and mark anything unconfirmed as `TODO-confirm`.

## Design
- Logo: `public/logo.png` (full, transparent) and `public/emblem.png` (gear emblem only, used in the header, footer and favicon). The logo needs a light background, so the header is white and the footer logo sits on a white chip.
- **Colours (owner chose option 1, 13 Oct 2026): TRUST NAVY + LOGO ORANGE on white.** Red was rejected because it felt untrustworthy, so never use red. Never use grey either. Text is black (#111111), with orange accents. Tokens are in `src/styles/global.css`: navy #0B3A66 (dark sections, footer, outlines, and the homepage hero), accent #EB9723 (logo orange: buttons with navy text, and accent borders), orange #C46200 (orange text on white), orange-light #F5A623 (orange text on navy), tint #F1F6FC (alternate sections), and white text on navy. The "Jay Ambe" wordmark uses #EB9723. Yellow `.todo` markers are temporary.
- Fonts: Barlow Condensed for headings and Inter for body text.
- Mobile first, with a sticky Call and WhatsApp bar on mobile.
- Real site photos rather than stock images.

## Confirmed facts (owner, 13 Oct 2026)
- Founded in **1996**, so 30 years as of 2026. Write "Since 1996" or compute the years from the date; don't hard-code 25+ or 29+.
- Founder: **Vipulbhai Padhiyar**
- The free site visit and free quote offer is **confirmed**.
- **The company owns a precast compound wall plant** (owner, 13 Oct 2026). It is listed as the "Precast Compound Walls" service.
- **A daily progress report is sent to the client** during every job (confirmed). It's a strong trust point, so use it on Home, service pages and the "worries" section.
- The old site's stats (500+ projects, 98% on time, 400+ staff) are **NOT correct**, so never use them. **Zero safety incidents is confirmed by the owner (13 Oct 2026).** The homepage stats are: 30 years · 0 safety incidents · daily progress report · 200 workers on a single site (from the real DPR).
- **Clients:** the full job history from the owner (13 Oct 2026) is in `clientHistory` in `src/data/site.ts` and shown on `/clients/`. Never add clients or years that aren't in it. Short lines use "Sicgil India and Gulbrandsen Chemicals". IOCL, Reliance, IPCL and HPCL appear only in the history and timeline, never as headline names (the owner removed them from the hero). The key trust story: Sicgil has been a client since 1996 and still is. Sicgil is NOT the first client, so never call it that. Show names as plain text only, no logos.

## Still to confirm
- Optional later: total number of projects and total workforce size
- Final list of services
- Phone +91 73835 03062 and address A/27 Nilkhant Society, Nandesari, Vadodara: **confirmed by owner (14 Oct 2026)**
- GST number: **24AGTPP0195L1ZS** (verified on IndiaMART, 24 Oct 2026); shown in the footer and as `taxID` in schema

## SEO pages
- **Service pages** `/services/<slug>/`: content lives in `src/data/servicePages.ts` (one entry per service, with slugs matching `serviceGroups` in `site.ts`). Template: `src/pages/services/[slug].astro`.
- **Industry pages** `/industries/<slug>/` and **location pages** `/locations/<slug>/`: content lives in `src/data/seoPages.ts`. Location pages must name only clients really in that area, so they never become thin, copied pages.
- Every page passes `schema` to `Base` for Service, FAQPage and BreadcrumbList structured data. The sitemap is generated automatically (`@astrojs/sitemap`), and `public/robots.txt` points to it.
- Keep titles to 60 characters or fewer and descriptions to 160 or fewer, with exactly one `<h1>` per page. Check this after adding pages.
- To add a new service, add it to `serviceGroups` in `site.ts`, add a matching entry to `servicePages.ts`, AND add an entry to `src/data/serviceSeo.ts` with the primary keyword, 2 "about" paragraphs and the relevant location slugs. Every service page should have 700+ words and link to its locations and guides.
- **Guide pages** `/guides/<slug>/`: content lives in `src/data/guides.ts`, with Article and FAQ structured data. They target "cost", "vs" and "how to" searches. **Never add ₹ rates until the owner gives real figures.** Explain what decides the price instead.
- The owner confirmed they build **factories, warehouses, industrial sheds and PEB structures** (keyword report request, 13 Oct 2026).
- Locations: Vadodara, Nandesari, Makarpura, Manjusar, Savli, Halol, Waghodia, Padra and Dahej. Areas with no client show "Our work nearby" with real neighbouring clients only.
- Keyword targets are in the report from 13 Oct 2026. Homepage primary keyword: "industrial construction company in Vadodara".
- **Service page depth (owner wants long, FAQ-rich pages):** each service page has an SEO intro, scope, a 5-step process, "why choose us", a "how to choose a contractor" checklist, areas, and **13–14 FAQs** (its own FAQs + `src/data/serviceFaqs.ts` + shared FAQs in the template), all included in FAQPage structured data. Target **1,500+ words**. Don't add near-duplicate questions. Location pages have 6 FAQs, industry pages 7 and guides 5.

## Hosting & deployment
- Repo: https://github.com/Jayambecivilonline/jayambe-website (public; GitHub Pages on the free plan needs a public repo, so never commit private client details).
- Every push to `main` builds and deploys via `.github/workflows/deploy.yml` (takes 1–2 minutes). `public/CNAME` = jayambeengworks.in.
- DNS lives at GoDaddy: A @ → 185.199.108.153 / .109.153 / .110.153 / .111.153, CNAME www → jayambecivilonline.github.io. The domain has no MX (email) records yet.
- The enquiry form sends through Web3Forms (key in `src/components/SiteVisitForm.astro`, public by design) to the owner's inbox, and shows an inline thank-you message.
- Contact email: jayambecivil@gmail.com (owner, 17 Oct 2026). The form can also save every enquiry to a Google Sheet: set `SHEET_URL` in `SiteVisitForm.astro` (setup in `docs/form-to-google-sheet.md`).
- **Google Analytics 4:** `GA_ID` = G-ZN1ERXL2F6 (owner, 23 Oct 2026) in `src/data/site.ts` (empty = off), plus Google Ads tag `ADS_ID` = AW-16927444402 configured alongside. The older G-K0EHP5XW3S is linked into the Ads tag.
- `plan.html` is internal and git-ignored.

## Experience test page
- `/experience/` (`src/pages/experience.astro`) is a TEST page: a scroll-driven scene where a plant builds itself from dawn to night (GSAP ScrollTrigger + Lenis, layered SVG, dust canvas). It is `noindex` and excluded from the sitemap. It is not linked from the menu until the owner approves it.
- `src/components/BreakerCursor.astro` is the jackhammer cursor (desktop mouse only). Clicking or holding shakes it, throws debris and leaves a crack. On touch screens, taps vibrate where supported. It respects `prefers-reduced-motion`.
- `src/scripts/fx.ts` is the shared particle engine (sparks, debris, dust).

## Competitor-matching content (14 Oct 2026)
- Owner asked to match the content types that rank (DCEC, Patel Infraspace, Rudrani, ARB, AK Construction). Match **topics and page types** only, never copy their text.
- Added: 8 more guide articles (14 total), `/safety-quality/`, `/faq/` (hub of all FAQs, de-duplicated) and `/careers/` (general, with no invented openings).
- **Do NOT create mass city pages** like ARB's "EPC contractor in <20 cities>". Google treats them as doorway pages, and the owner doesn't work in most of those cities. Add a location only where the owner really works.
- Still needs real owner content: **project case studies** (client or anonymised, location, scope, year, photos), **testimonials** (name, designation, company), a gallery, team and certificates (ISO only if really certified).

## Header mega menu & hero backdrop (14 Oct 2026)
- **Services mega menu** (in `src/layouts/Base.astro`): on desktop it slides down on hover or keyboard focus, with 4 columns from `serviceGroups` plus a navy strip of industries and a CTA. On phones it's a tap-to-expand list (`.sub-toggle`), and the open menu scrolls inside and stops above the Call/WhatsApp bar. New services appear in it automatically.
- **`src/components/HeroBackdrop.astro`**: live construction animation behind the homepage MCB slider (drifting grid, light sweep, two swinging cranes lifting beams, plant wireframe drawing on a loop, welding flashes, dust). Pure SVG + CSS, kept faint for readability, lighter on phones, and off with reduced motion.
- **`src/components/PourScene.astro`**: realistic live pour scene in homepage **Phase 1**, beside "Why do some new plants start on time…" (owner asked to move it out of the hero and remove the background box). A transit mixer reverses in and feeds a truck-mounted **boom pump** (2-segment inverse-kinematics boom); each floor gets columns, steel props, plywood formwork and rebar, then wet concrete poured left to right while workers guide the hose, then it cures lighter. At top-out: glazed walls, lit windows, "ON TIME ✓" flag, and the mixer leaves (34 s loop). Transparent background with ground that fades at the sides. It pauses off-screen and shows the finished state for reduced motion. `window.__pour` is a DEV-only test hook. The hero is back to one illustration per slide.

## Site-wide motion (`src/scripts/reveal.ts`, loaded in `Base.astro`; styles at the end of `global.css`)
- Headings (`main h1, h2`) are split into words that rise from behind a mask. Blocks (paragraphs, cards, list items, FAQs, forms…) glide up, staggered inside grids. **Direction-aware:** elements exit upward when scrolled past and re-enter when you scroll back ("coming and going", as the owner asked).
- Homepage slider headlines rebuild word by word on every slide change, and the hook lines slide in one by one.
- Numbers in `.stat b`, `.big-stats b` and `.hl-card b` count up on entry. Buttons are magnetic (desktop). Lenis smooth scrolling runs on desktop (not on `/experience/`, which has its own).
- Hidden states apply only after JS adds `html.rv-on`, so content is always in the HTML for SEO and no-JS visitors. Nothing animates with reduced motion. Excluded: `.pour`, `.exp`, `.mega`, form fields, the DPR card and the calculator internals.
- **`src/components/ChoiceRoad.astro`** (homepage Phase 3, between the heading and the cards): an RCC road that comes down and forks. The left fork is worn (cracks, potholes, cones, DELAYED barricade); the right fork is clean RCC with joints, a glowing centre line and an ON TIME sign. Scroll lays the road (ScrollTrigger scrub, masks), and an RMC truck drives it via MotionPathPlugin, taking the right fork. Fork ends align with the cards (25% / 75%). The cards carry "Delayed" / "On time" stamps that land when the card reveals.
- Note: slider headlines need `opacity: 1` in the `.slide .split .wi` rule; the generic split rule hides words until `.in`, and slides don't use `.in`.
- **`src/components/ClientShowcase.astro`** (homepage, below the loyalty box, replacing the plain name row): (1) a schematic map of the Vadodara–Bharuch belt where pins drop onto client locations from `clientHistory` and a tooltip lists the clients per place, with Bhopal shown as an off-map arrow; (2) an "On site today" panel listing the running clients with pulsing green dots, whose map pins pulse too; (3) a factory skyline strip whose windows light up; (4) an endless two-row marquee of client names that pauses on hover. Positions are approximate and labelled "schematic, not to scale". IOCL/IPCL/Reliance/HPCL are excluded on the homepage. New clients or places in `clientHistory` appear automatically; add coordinates to `PLACES` for a new location.

## SERP-report SEO additions (17 Oct 2026)
- Site-wide JSON-LD in `Base.astro` is a rich `GeneralContractor` (@id `#business`, founder, address, areaServed, knowsAbout, hasOfferCatalog, sameAs). Add `geo` and `openingHours` only once the owner confirms them.
- `/about/vipulbhai-padhiyar/`: founder profile (ProfilePage + Person), confirmed facts only. Guides show a byline linking to it.
- `/daily-progress-report/`: explains the DPR using `<DprSample />` (still anonymous, figures unchanged). Linked from the footer, homepage, service pages and location steps.
- Location pages accept optional `sections` and `faqs` (the `DEEP` record in `seoPages.ts`; currently Vadodara, Nandesari and Dahej) plus a shared 5-step process section.
- Guides have an `answer` (40–70 word "Quick answer" box, from the `ANSWERS` record in `guides.ts`). New guide: `plant-shutdown-guide-live-facilities` (15 guides total).
- Still needs the owner: real case studies, an equipment list, consent to show Vipulbhai as guide author, office geo coordinates and opening hours.

## Keyword landing pages (17 Oct 2026)
- Owner asked for 30+ pages targeting small keywords ("road construction in Vadodara", "warehouse construction in Vadodara"…). Built **22 keyword pages** at `/vadodara/<slug>/` (content in `src/data/keywordPages.ts`, template `src/pages/vadodara/[slug].astro`) plus **8 supporting guides** (23 guides in total).
- Each page has unique intro, scope, "what decides quality and cost", mistakes, 5 own FAQs + 2 shared (FAQPage), Service + Breadcrumb schema, and links to its parent service, guides, related keyword pages and location pages. About 850–1,100 words each.
- `/vadodara/` redirects to `/locations/vadodara/`, which lists all keyword pages. Service pages list their keyword pages under "In Vadodara".
- Don't create service × city combinations for other towns (doorway pages). Don't create a keyword page that targets the same search as an existing service page (cannibalisation).
- Work assumed from the civil/steel/maintenance service blurbs, still to confirm with the owner: RCC roads, storm water drains, industrial floor slabs, roof sheet replacement, building repairs, steel mezzanines, storage tank erection.

## Town keyword pages (22 Oct 2026)
- Owner asked for warehouse / shed / industrial construction / road / floor pages for Vadodara, Karjan, Dahej, Manjusar, Savli, Makarpura and Por. Built **24 pages** at `/<town>/<service>/` (towns: karjan, por, dahej, manjusar, savli, makarpura; services: warehouse-construction, industrial-shed-construction, road-construction, industrial-flooring). Content: `src/data/townPages.ts`; template: `src/pages/[town]/[service].astro`.
- "Industrial construction in <town>" is the existing `/locations/<town>/` page, so it isn't repeated. New location pages: **Karjan** (past client Belex) and **Por** (no client there; "Our work nearby" only). Vadodara is covered by the `/vadodara/` keyword pages.
- Each town page has a unique title, description, H1, local intro and 3 local FAQs. The town context and service scope are shared. `/<town>/` redirects to `/locations/<town>/`; add any new town folder to `folders` in `astro.config.mjs`.

## Precast facts and strategy follow-up (owner, 24 Oct 2026)
- **Precast walls (confirmed):** heights 6, 7, 8, 9, 10, 11, 12, 14, 15, 16, 18, 20 ft; 50 mm panels; 150 × 150 mm columns; M15 and M25 concrete; fixed and **folding (movable)** walls; **from ₹65/sq ft** (OK to show); about 20 poles a day; plant at **Bhatpur, Sankheda** (not in Vadodara city); sold for Vadodara, transport extra outside Vadodara. **We do NOT make gates.** Panel length and plant capacity not given.
- The precast service page (`product` field in `servicePages.ts`) shows a spec table, the "from" price, a WhatsApp "get price" button and Product schema with an INR offer. The readymade wall keyword page uses the `note` field for its price line.
- **Chemical plant civil works confirmed** (foundations, pipe racks, trenches, dyke walls, tank foundations, ETP civil, acid-resistant lining): `/vadodara/chemical-plant-civil-works/`.
- Waghodia added to town pages (no client there; "Our work nearby" only).
- Vipulbhai is **not** to be shown as author of guides (the existing company byline that names him as founder is fine).
- Strategy doc (claude.ai): Vadodara SEO Strategy, upgraded, 24 Oct 2026. Still needed from owner: 3–5 projects with photos, office map pin and hours, links to existing directory listings.

## Trend-led pages (29 Oct 2026)
- Google Trends (12 months): Gujarat averages PEB 53, industrial shed 29, compound wall 12, factory construction 6, warehouse construction ~0. Top related in Gujarat: "construction cost calculator", "construction cost per square feet". Rising in India: "warehouse construction cost per square foot" (+90%), "compound wall designs photos" (+120%), "construction company near me". Industrial shed top related: design, construction cost, manufacturers.
- Built `/compound-wall-cost-calculator/` (length × height × ₹65 from the precast `product` data; WhatsApp message carries the numbers). Linked from footer, precast price card, homepage precast band and the readymade wall page.
- 5 new guides (28 total): industrial-construction-vadodara-guide, what-is-industrial-construction, warehouse-construction-cost-per-sq-ft-vadodara, industrial-shed-design-guide, gidc-industrial-estates-vadodara.
- Next trend idea: "compound wall designs photos" needs real wall photos from the owner first.

## SEO strategy report #3 follow-up (19 Dec 2026)
- Report "Jay Ambe Engineering SEO Strategy" (E: drive) checked against the live site. Its "6Years / 40Workers" bug was its own tool catching the count-up mid-animation (raw HTML always had 30 / 200). Fixed anyway: `reveal.ts` skips count-up for bots/headless renderers and sets `aria-label`; stat numbers and labels are separated by a space.
- **Duplicate-content guard:** run `node scripts/check-seo.cjs --similar /a/ /b/` (needs a build). Town pages went from 68% shared text with siblings to ~43% (template no longer repeats the Vadodara cost/mistakes/steps blocks; it links to the master `/vadodara/<slug>/` page; each page has 3 unique `points` in `townPages.ts`; generic FAQs and the "same service in every town" link list removed). Location pages went from ~60% to ~45% (generic FAQs cut to 3; `DEEP` sections now for every location). Keep new pages under ~50% shared.
- New: `/locations/bharuch/` (Gulbrandsen Dahej is in the district) and `/locations/ankleshwar/` (no client there; says so). Footer now lists Bharuch, Ankleshwar, Karjan, Por.
- Real nearby clients for Savli/Manjusar: Abbey Chemicals, Swastik Chemicals and Flint Group at Lamdapura.
- `/vadodara/equipment-foundation/` retargeted to "RCC & Machinery Foundation Contractor in Vadodara" (report's quick-win keyword) instead of a new duplicate page.
- New `/vendor-capability-statement/` (printable AVL sheet, confirmed facts only; GA4 event `download_company_profile`). Calculator WhatsApp click fires `calculator_whatsapp`.
- `scripts/check-seo.cjs` is the standing SEO check (titles, descriptions, H1, duplicate titles, broken links, JSON-LD).
- **Open questions from the report for the owner:** the report's "business brief" gives the address as *Plot No. 7, GIDC Estate, Nandesari* and lists Industrial Painting, Electrical Work and Interior & Structural Design Support as services; none of these are confirmed for the site. Also: PIN code for the address (Nandesari is 391340, not yet on the site), whether ₹65/sq ft is supplied or supplied-and-installed, Vipulbhai vs "Raghuvir (Owner)" on IndiaMART, and the 1994 founding year on IndiaMART.

## New-unit pages (20 Dec 2026)
- Owner asked for pages that catch companies **setting up a new factory** (Vadodara, Karjan, Manjusar, Nandesari…) before they pick a contractor. Built `/setting-up-a-factory-in-vadodara/` (7-step plot-to-production path, area chooser, free plot check offer, HowTo + FAQPage schema) and 4 guides (36 total): `industrial-plot-checklist-before-buying`, `approvals-to-start-a-factory-in-gujarat`, `factory-plot-layout-planning`, `new-factory-construction-budget-checklist`.
- **Free plot check before buying** is offered as part of the confirmed free site visit. Approvals are described in general terms (architect/consultants handle them); don't add specific rules, fees or timelines without a source.
- Linked from: homepage band under the precast band, a band on every location page, the footer, and the enquiry form's service list ("New factory setup (plot to production)").

## Report keyword sweep (21 Dec 2026)
- All 95 keywords from the Dec 2026 report were tested with `node scripts/keyword-coverage.cjs <keywords.txt>` (after a build; matches each keyword against page titles + H1s). Coverage went from 45 to 76 fully targeted.
- **H1 keyword line (`.kicker`)**: service, industry and location H1s were sales headlines with no keyword. They now start with a keyword line (`KICKER` maps in `services/[slug].astro` and `industries/[slug].astro`; `kicker` field or the title in `seoPages.ts` for locations), styled in `global.css`. Keep the owner's MCB headline after it.
- New: `/gujarat-industrial-construction/` (state hub; linked from the footer "All of Gujarat"), `/vadodara/tank-farm-dyke-wall/` (confirmed dyke walls), guides `epc-contractor-vs-civil-contractor` and `factory-civil-boq-checklist` (38 guides).
- Retitled to report keywords: fire fighting, piping, PEB, EPC, shed and pre-construction service titles; Dahej, Bharuch, Ankleshwar, Padra titles; warehouse, process piping, pipe rack, RCC machinery foundation keyword pages; Por shed town page; contact, safety, clients, DPR, vendor pages; road rate, factory expansion, machinery foundation, precast vs brick and fire NOC guides.
- Remaining report keywords need owner confirmation first: industrial painting / corrosion coating, epoxy flooring, electrical work, structural/interior design support, annual rate contracts (ARC), crane gantry girders, ISO.

## Services confirmed by owner (21 Dec 2026)
- **Confirmed:** industrial painting / anti-corrosion coating and epoxy flooring, industrial electrical work, structural & interior design support, annual rate contracts (ARC) for maintenance, **crane foundations** (22 Dec 2026: `/vadodara/crane-foundation/`; EOT crane bays, gantry crane rails, jib crane bases). **Not confirmed (don't claim):** crane gantry girders (steel), ISO certification.
- New service pages (19 services in `serviceGroups` now): `/services/industrial-painting/` (Maintenance group), `/services/electrical-work/` (MEP & Utilities), `/services/design-support/` (Project Delivery). Plant Maintenance is now "Plant Maintenance & ARC". New keyword page `/vadodara/epoxy-flooring/`; new guide `anti-corrosion-coating-chemical-plants` (39 guides).
- Wording limits: electrical page claims no licence class or HT work; design support says the client's architect and structural consultant approve the design (we support, coordinate and check buildability); coatings follow the client's specification or the coating maker's system.
- Report keyword coverage now 82 of 95 (`scripts/keyword-coverage.cjs`).
