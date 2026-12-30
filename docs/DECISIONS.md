# Website decisions (how the site is built)

Decisions about how fishtech.co.zw is built: addresses, data files, page designs, tests.
Business and scope decisions (what we sell, prices, what the site may say) stay in
`blueacre-ops/docs/DECISIONS.md`; read both. Newest at the top. Never edit a past entry; a
reversal is a new entry that names the old one.

Format: `### YYYY-MM-DD — short title`, then **Decision**, **Why**, **Affects**.

---

### 2026-12-30 — Every picture must match the words and be about fish farming

**Decision (Daniel).** This replaces "Every town page and guide shows FishTech's own photos" below.
- **Only fish farming:** ponds, fish, water, dams, boreholes, dry ground, nets and the birds that take
  fish. No scenery, buildings, wildlife or landmarks that have nothing to do with a pond.
- **Match the words:** each picture shows what the text beside it says. Kadoma talks about fish short
  of oxygen in October, so it shows aerators.
- **Sharp pictures only.** Stored at 1,800 pixels wide where the source allows.
- **Credits go on `/photo-credits`**, linked from the footer, never under a picture.
- **Sources:** our own photos, then Pexels (free for business use, no credit needed), then Wikimedia
  Commons (credit needed). No recognisable faces. A caption never says a borrowed picture is our
  pond or that town.

**Why.** Pictures that have nothing to do with the page confuse a buyer. The aim of the site is sales.

**Affects.** `src/lib/photos.ts`, `src/components/Photo.astro`, `src/components/Footer.astro`,
`src/pages/photo-credits.astro`, `src/pages/fish-farming/[town].astro`, `src/pages/guides/`,
`src/assets/farming/`, `src/assets/places/`, `src/assets/wildlife/`, `astro.config.mjs`, `e2e/site.spec.ts`.

---

### 2026-12-30 — Every town page and guide shows FishTech's own photos

**Decision (Daniel asked for pictures).** Each town page and guide carries at least two photos of
ponds FishTech built, listed with their captions in `src/lib/photos.ts`. A town without photos fails
the build. A caption never suggests a pond is in a town where it was not built. Photos by other
people are used only with a free licence and a credit, never copied from other sites, even though
Daniel offered permission: the right to allow that belongs to whoever took the photo.

**Why.** Buyers trust real work, and other people's pond photos would show ponds we did not build.
Copied photos can also be taken down from Google by their owners.

**Affects.** `src/lib/photos.ts`, `src/components/Photo.astro`, `src/pages/fish-farming/[town].astro`,
`src/pages/guides/`, `e2e/site.spec.ts`.

---

### 2026-12-30 — Second batch of towns, and 1,500 fish stays the planning figure

**Decision (Daniel).**
- **Five more towns:** Marondera, Murehwa, Karoi, Norton and Kadoma, checked on a preview before going live.
- **1,500 fish in a 10 × 10 m pond stays** as the figure across the site and the WhatsApp assistant.
  Recommending water changes and added air is enough. The warning to stock fewer without them stays
  in the guide only; it is not added to the start-fish-farming page or the assistant's notes.

**Why.** Search Console on 2026-12-30 showed the first three towns and the nets guide indexed, which
was the condition for more towns. These five are on the Marondera side and in Mashonaland West, where
clients have come from. Macheke has clients too, but its facts would mostly repeat Murehwa's and
Marondera's, and Google punishes near-copies.

**Affects.** `src/data/towns.json`.

---

### 2026-12-21 — No person named on the site; boreholes on every town page; Harare published

**Decision (Daniel, reviewing the preview).**
- **No person is named anywhere on the site**: the footer credit "Built by Daniel Anesu Chadambuka" and
  the founder in the structured data are removed, and a test now fails if "Chadambuka" appears in
  page text or structured data. Reverses the founder credit of 2026-10-09
  (`blueacre-ops/docs/DECISIONS.md`).
- **Every town page says most farmers fill ponds from their own borehole**, and to have the water
  tested for pH and salt before stocking; nearby dams and rivers follow as a second line. This text
  is in the page design, so it applies to every town.
- **Harare is published**, with FishTech's own work at Nyatsime as its local note.

**Why.** Daniel does not want the site linked to him personally. Most clients use their own
borehole, not dams or rivers.

**Affects.** `src/components/Footer.astro`, `src/layouts/Base.astro`,
`src/pages/fish-farming/[town].astro`, `src/data/towns.json`, `e2e/site.spec.ts`.

---

### 2026-12-21 — Guides and town pages: how they are built

**Decision.**
- **Addresses:** `/guides` (list), `/guides/<topic>` and `/fish-farming/<town>`, lowercase with
  hyphens, no trailing slash (the site's `trailingSlash: 'never'` and `build.format: 'file'`). First
  pages: `/guides/bird-nets-for-fish-ponds`, `/fish-farming/harare`, `/fish-farming/masvingo`,
  `/fish-farming/chinhoyi`.
- **Town facts** live in one file, `src/data/towns.json`. A town is built only when its entry says
  `"publish": true`, and a published town with any required field or source missing **fails the
  build** and the tests. Draft entries are allowed and build nothing.
- **Town names** must match the price feed's `towns[].place` and `src/data/town-coords.json`
  exactly; the delivery charge and distance come only from the price feed.
- **No supplier is named.** The existing forbidden-words test (which already blocks "profeeds")
  runs on every new page.
- **Guides are `.astro` pages** under `src/pages/guides/` on one shared guide layout, so prices can
  be read live from the feed. No new dependency (no MDX).
- **The page check is general**: the field checker lives in `src/lib/pages.ts` with nothing
  FishTech-specific in it, so it can move to `client-site-template` later.
- **Every WhatsApp link** on these pages carries its own tag (`town-<slug>`, `guide-<slug>`), so
  leads show which page sent them.

**Why.** Daniel's decisions of 2026-12-21 (`blueacre-ops/docs/DECISIONS.md`); Google punishes thin
pages that only swap a town's name, so the build refuses them.

**Affects.** `src/data/towns.json`, `src/lib/pages.ts`, `src/lib/towns.ts`, `src/lib/guides.ts`,
`src/pages/fish-farming/[town].astro`, `src/pages/guides/`, `src/pages/areas-we-cover.astro`, the
header and footer, `tests/`, `e2e/`.
