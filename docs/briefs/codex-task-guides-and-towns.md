# Codex task: build the guides section and the town-page machine

**For:** Codex (or any coding agent). **Written:** 2026-12-21, checked against the code on `main`
at commit `ecc57bc`. **Read first:** `AGENTS.md`, `docs/DECISIONS.md` (2026-12-21 entry) and
`docs/briefs/blog-and-town-pages.md` (sections 2, 4 and 8).

## What you are building

The **machine only**: the town data file and its checks, the town page design, the guide layout
and list page, links, sitemap and tests. **You write no town facts and no guide text.** Claude
researches and adds those on this same branch after reviewing your work. So when you finish, no
town is published and no guide page exists yet; that is correct.

## Reuse, do not duplicate

- `src/layouts/Base.astro` (page shell, canonical address, structured data via its `jsonLd` prop).
- `src/components/PageHero.astro` (heading and breadcrumb), `WaButton.astro` (WhatsApp button,
  always with a `tag`), `Faq.astro` if a page has questions.
- `src/lib/site.ts` (`feed`, `wa`, `SITE`) and `src/lib/pricing.ts` (`findTown`, `bandFor`,
  `sortedBands`, `pondFrom`, `usd`, `resolvePrice`). Show prices with the existing
  `data-price="<key>"` markup (keys listed above `resolvePrice`) so `src/scripts/live-prices.ts`
  keeps them current in the browser.
- `src/data/town-coords.json` for the town list; the price feed's `towns` for distance.
- `src/styles/global.css` classes (`section`, `wrap`, `stack`, `muted`, `lede`, `btn`) and the
  look of `src/pages/areas-we-cover.astro` and `start-fish-farming-zimbabwe.astro`. No new colours,
  fonts or dependencies.

## 1. General page check: `src/lib/pages.ts`

Nothing FishTech-specific in this file (it will move to `client-site-template` later).

- `slugify(name: string): string`: "Victoria Falls" to `victoria-falls`; lowercase, hyphens, no
  other characters.
- `missingFields(entry, required: string[]): string[]`: the required fields that are absent,
  empty or whitespace, plus each required field that has no source (see the `sources` shape below).
- A source is `{ "title": string, "url": string (https), "checked": "YYYY-MM-DD" }`; a source with
  any part missing or malformed counts as missing.

## 2. Town data: `src/data/towns.json` and `src/lib/towns.ts`

Create `src/data/towns.json` with three **draft** entries, every fact empty:

```json
{
  "note": "Facts for the town pages. A town is built only when publish is true, and then every required field needs a source. Prices and distances come from the price feed, never from here.",
  "towns": {
    "Harare":   { "publish": false, "province": "", "district": "", "farming_region": "", "rainfall": "", "cold_months": "", "water": "", "best_fish": "", "local_note": "", "feed_note": "", "sources": {} },
    "Masvingo": { "...": "same shape" },
    "Chinhoyi": { "...": "same shape" }
  }
}
```

- Keys are town names exactly as in the price feed `towns[].place` and `town-coords.json`.
- `sources` maps a field name to a list of sources, e.g. `"rainfall": [{...}]`.
- **Required, each with at least one valid source:** `province`, `district`, `farming_region`,
  `rainfall`, `cold_months`, `water`, `best_fish`, `local_note`. Optional: `feed_note` (needs a
  source only when filled).
- `src/lib/towns.ts`: load the file, and export `publishedTowns()` returning, for each
  `publish: true` town, its facts plus `slug`, `km` and delivery band from the feed. **Throw an
  error naming the town and the missing fields** if a published town fails `missingFields`, or if
  its name is not in the feed's towns or in `town-coords.json`. That throw is what fails the build.

## 3. Town page: `src/pages/fish-farming/[town].astro`

`getStaticPaths` from `publishedTowns()` only. Plain, useful, farmer-first. In this order:

1. `Base` with title `Fish farming in <Town>, Zimbabwe | Ponds, fingerlings and feed | FishTech`
   and a description built from the town's own facts (region, water, best fish), not a template
   sentence that is the same for every town.
2. `PageHero` "Fish farming in <Town>", breadcrumb Home / Areas we cover / <Town> (extend
   `PageHero` with an optional middle crumb rather than copying it).
3. **Climate and when to stock:** farming region, rainfall, cold months.
4. **Water for your pond:** `water`.
5. **Which fish do well:** `best_fish`.
6. **What FishTech supplies in <Town>:** pond digging and HDPE dam liner (prices from `pond-from`),
   bird and predator nets (`net-from`), tilapia fingerlings (`fingerlings`), and fish feed listing
   the product names from `feed.feed` (never typed). Wording: "FishTech delivers ... to <Town>".
   Add `feed_note` if present.
7. **Delivery to <Town>:** distance from Harare (feed `km`) and the delivery charge with
   `data-price="band:<index>"`, where index is the position of `bandFor(feed, km)` in
   `sortedBands(feed)` (as `areas-we-cover.astro` does). For Harare (0 km) say it is within the first band.
8. **Local note:** `local_note`, as its own short highlighted block.
9. **Get a price:** `WaButton` with `tag="town-<slug>"` and message
   `Hi FishTech, I'm near <Town> and would like a price for a fish pond.`; link to `/pond-prices`.
10. **Other towns we have pages for:** links to the other published towns (hide if none).
11. **Where these facts come from:** every source, with its link and "checked <date>".

Structured data through `Base`'s `jsonLd`: a `BreadcrumbList`, and a `Service` (fish pond
construction) with `areaServed` the town as a `City` and `provider` `{ "@id": "<SITE>/#fishtech" }`.

## 4. Guides: layout, list and registry

- `src/lib/guides.ts`: a list of `{ slug, title, description, updated }`. **Leave the list empty.**
- `src/layouts/Guide.astro` wrapping `Base`: `PageHero` with crumb Home / Guides / <title>, an
  "Updated <date>" line, the slotted article, a closing block with `WaButton`
  (`tag="guide-<slug>"`) and a link to the pond calculator (`/#prices`), and a "Sources" list
  passed in as a prop (same source shape as towns). `Article` structured data (headline,
  dateModified, publisher `{ "@id": "<SITE>/#fishtech" }`), plus an optional `FAQPage` when the
  page passes questions.
- `src/pages/guides/index.astro`: lists the guides in the registry, newest first. It is fine
  that the list is empty on your branch: Claude adds the first guide on this same branch before
  anything is merged.

## 5. Links

- `src/pages/areas-we-cover.astro`: a town with a published page shows its name as a link to it.
- Header (`src/components/Header.astro`) and footer: add a "Guides" link to `/guides`. Do not
  change anything else in them.
- Sitemap: `@astrojs/sitemap` already lists every built page; check the new pages appear in
  `dist/sitemap-0.xml` and that drafts do not.

## 6. Tests

- `tests/pages.test.ts`: `slugify`, `missingFields` (empty field, whitespace, missing source,
  bad date, non-https link, optional field filled without source).
- `tests/towns.test.ts`: against the real `src/data/towns.json`: every key is in the feed's towns
  and `town-coords.json`; every published town passes the check; plus a fixture
  (`tests/fixtures/towns.sample.json`, clearly fake text such as "Sample water text") showing a
  complete town passes and an incomplete published town makes `publishedTowns`-style validation
  throw. The fixture must never be read by the site.
- `e2e/site.spec.ts`: add every published town page and every guide to `PAGES` by reading
  `towns.json` and the guide registry, so the existing checks (forbidden words, tagged WhatsApp
  links, one `h1`, image alt text, no sideways scroll on a phone) run on them automatically. Add a
  check that a town page shows the delivery charge equal to the feed's band for that town.

## 7. Finish

- `npm test` and `npm run build` and `npm run test:e2e` all pass. Do not commit
  `src/data/prices.json`.
- Add a 2026-12-21 entry to `JOURNEY.md` (the machine built, content to follow) and update
  `PROJECT.md` (status header, Last updated 2026-12-21, "How it works" gains guides and town pages).
- Open the pull request against `main` titled "Guides and town pages: the machine", listing what
  you built, anything in this task you could not do cleanly, and the test results. No AI
  attribution anywhere.
