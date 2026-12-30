# Journey

First draft from code and history, 2026-12-08. Reasons and lessons from past chats are added in a second pass.

Upgrades, what was tried, and lessons. Newest at the top. Sources: the commit history and README.md. Decisions behind the site live in `blueacre-ops/docs/DECISIONS.md`.

## 2026-12-30: photos on every town page and guide

**What changed.** The town pages and guides were text only. The first try used only FishTech's own pond photos, and Daniel found them repetitive. Now each town page shows the town, its water or land, and one of our ponds, and the nets guide shows the birds that take fish.
**What we tried.** A quick look at Wikimedia Commons (a free photo library) seemed to show almost nothing for these towns. Searching properly, by place, category and map position, found good pictures for all eight. It refuses downloads from the cloud machine, so they were saved through Daniel's Chrome.
**Lesson.** Search properly before saying there is nothing. Our own job photos still sell best: a few from every job, with the town noted, would put a real local pond on each town page.

## 2026-12-30: second batch of towns

**What changed.** Google had indexed the first towns within nine days, so five more were researched: Marondera, Murehwa, Karoi, Norton and Kadoma.
**What worked.** The Food and Nutrition Council publishes a profile for each district with dams, boreholes, soils and fish pond counts. One document gives most of the facts that make a page different from the next.
**Lesson.** Choose towns by whether they have their own facts, not only by where clients are.

## 2026-12-30: town pages checked, second guide

**What changed.** Checked the live town pages and wrote the guide on how many fish a pond can hold, with the numbers worked out from `src/data/feed-plan.json`.
**What we found.** Our 1,500 fish in a 10 × 10 m pond is 15 per square metre. The Food and Agriculture Organization's tilapia guide gives 1 to 3 for ponds without heavy water changes and added air. The guide says so, and tells farmers who cannot change water or add air to stock fewer.
**Lesson.** Check our own planning figures against published ones before building a page around them.

## 2026-12-21: guides and town pages ready for content

**What changed.** Built the Guides list, a shared article layout and a town page template. The areas list links only to published towns. The guide list is empty and Harare, Masvingo and Chinhoyi remain drafts pending content review.
**What we checked.** A published town with missing facts or sources stops the build. Sample data lets us test publication without putting unfinished pages in search results.
**Lesson.** The delivery calculator accepts partial names. Town pages need an exact match in both the feed and the map so each page shows the correct delivery charge.

## 2026-10-09: ready for search, and the final brand

**What happened.** Before going live, the site needed one clear public address for Google, and the brand was still being chosen between palettes.
**What was tried.** A palette preview switch (?palette=a, b and c) to compare brand colours on the real page.
**What worked.** Deep Ocean, Teal and Aqua Glow across the site, logo files, icons and share image, with the switch removed. One public address (www.fishtech.co.zw), a real sitemap in robots.txt, the founder named in structured data, and the Google Search Console verification tag. A map label that said "about 0 km" was fixed.
**Lessons.** Compare brand options on the live page, not in isolation; let tests guard the search address.

## 2026-10-05: Daniel's review, and an original hero

**What happened.** The first rebuild borrowed a dot grid, glow orbs and floating chips from Daniel's developer portfolio page.
**What was tried.** An original hero: pond light patterns, a school of fish, split-flap live prices and a depth gauge, with a motion system written up in docs/MOTION.md.
**What worked.** That hero, plus Daniel's review: sales line wording, a searchable town picker, bird and predator nets, dam liners and leak repairs, an optional site visit, fish-health guidance and delivery prices.
**Lessons.** To fill (second pass).

## 2026-10-04: rebuilt in Astro with live prices

**What happened.** The first site was a React single-page app with prices and some claims typed in by hand.
**What was tried.** A rebuild as static Astro pages hosted on Vercel.
**What worked.** Prices only from the WhatsApp assistant's price feed, saved at build time and refreshed in the browser; a WhatsApp lead tag on every link; invented figures, an unconfirmed testimonial and unpriced services removed after a fact check; 15 price tests and 16 browser tests. Two Vercel build failures were fixed by requiring Node 22 and dropping a checker whose TypeScript range broke the install.
**Lessons.** One home for prices: the site follows the price policy and never keeps its own copy.

## 2026-02-22: first production build

**What happened.** FishTech Consultancy's first website went up.
**What was tried.** A React single-page app built with Vite.
**What worked.** To fill (second pass).
**Lessons.** To fill (second pass).
