# Brief: blog posts and town pages on fishtech.co.zw

**Status:** decided 2026-12-21 (section 9). Written in the Command Centre (decision D64 there);
decided in `blueacre-ops/docs/DECISIONS.md` 2026-12-21 and `docs/DECISIONS.md` here. Build task for
Codex: `docs/briefs/codex-task-guides-and-towns.md`.
**Read first:** `PROJECT.md`, `KNOW.md`, the website brief and decisions in `blueacre-ops`
(`docs/specs/website.md`, `docs/DECISIONS.md`), and `blueacre-ops/docs/finance/pricing-policy.md`.

---

## 1. What this is, in plain English

The site already brings FishTech one to two leads a day from Google search alone. Farmers type
questions into Google ("how much does a fish pond cost in Zimbabwe", "bird nets for fish ponds",
"how to feed tilapia", "fish farming in Masvingo"). Today the site answers few of those, so most of
those searches never reach us. Two kinds of new pages fix that:

1. **Blog posts (guides).** One page per real farmer question, written by hand, each ending with the
   calculator or a WhatsApp button.
2. **Town pages.** One page per town, made by code. We keep one data file with the facts about each
   town (water, climate, which fish do well, where feed and young fish come from, our delivery charge)
   and one page design. The code fills the design with each town's facts and makes a page for every
   town that has enough real facts. This is called programmatic Search Engine Optimisation (SEO):
   pages made by a program from data, so each one can be found by people searching for that town.

**Cost:** free. It is our own code on our existing free tools (Astro, Vercel). The only costs are our
time and Claude and Codex usage, which section 6 keeps small.

**Why it matters beyond FishTech:** the same method (one data file, one design, a page per place or
item) is a service Daniel can sell: suburb pages for plumbers, route pages for car hire, procedure
pages for clinics. Build it cleanly here so it can be reused (section 8).

## 2. The one rule: every page must be genuinely useful

Google's spam rules punish "scaled content": many near-identical pages that only swap a town's name.
That could hurt the whole site, including the pages that bring today's leads. So:

- A town page is made **only** when that town has its own real facts filled in and checked (the
  required fields in section 4). A town without them gets no page; it stays on the areas-we-cover list.
- No invented numbers. Prices come only from the price feed, as everywhere on this site. Facts with
  no source are left out, not guessed.
- Each page must answer something a farmer in that town really asks, not repeat the home page.
- A test fails the build if a town page is missing a required field or a source.

## 3. What already exists (checked in this repository, 2026-12-21)

- Astro static site on Vercel. Astro can make one page per entry in a data file at build time, so no
  new tools are needed.
- `src/data/town-coords.json`: 64 towns with map positions, from Harare to Victoria Falls.
- Delivery charges per town come from the price feed (`ops.fishtech.co.zw/prices.json`), shown on
  `src/pages/areas-we-cover.astro`.
- `src/pages/start-fish-farming-zimbabwe.astro` and `src/data/feed-plan.json`: the stocking and feed
  planner. The tilapia feeding post should reuse this, not copy it.
- `src/pages/pond-prices.astro`: the pond cost post should link here and pull prices from the feed.
- Tests: Vitest for numbers, Playwright for the browser. New pages get tests in the same style.
- No blog and no town pages exist yet, and no plan for them was written anywhere before this brief.

So the town list and delivery data are reused; the new work is the town facts file, one page design,
the blog, and tests.

## 4. The town data file

One new file, for example `src/data/towns.json` (name to be decided), keyed by the same town names as
`town-coords.json`. Each town holds:

| Field | Plain meaning | Required? |
|---|---|---|
| Province and district | Where it is | Yes |
| Farming region | Zimbabwe's five natural farming regions (I to V), which set rainfall and heat | Yes |
| Rainfall and season | Typical yearly rain and the rainy months | Yes |
| Cold months | When water gets too cold for tilapia to grow well, so stocking times differ | Yes |
| Water | Nearby dams, rivers, boreholes; what pond owners there usually use | Yes |
| Best fish | Tilapia, catfish, or both, and why for this climate | Yes |
| Feed | Where farmers in or near the town can buy fish feed | If known and checked |
| Young fish (fingerlings) | Where to get them, or that FishTech delivers them | Yes (FishTech delivery always qualifies) |
| Delivery charge | Read from the price feed, never typed in | Automatic |
| Local note | One fact only a local would know (a nearby dam, a common problem) | Wanted, makes the page unique |
| Sources | A link or named source for each fact, with the date it was checked | Yes |

## 5. Where the facts come from, and how they are checked

| Fact | Source | Checked by |
|---|---|---|
| Farming region, rainfall | Zimbabwe's natural regions map and published rainfall records (public, free) | Claude collects with links; spot check |
| Cold months, temperatures | Published climate records for the nearest weather station | Claude collects with links |
| Water: dams and rivers | Public dam and river records (Zimbabwe National Water Authority, maps) | Claude collects; Daniel or Krybet confirm for towns they know |
| Feed and fingerling suppliers | `blueacre-ops` (pricing policy and procurement: Profeeds is the only supplier with recorded prices), plus Daniel's and Krybet's field knowledge | Daniel approves every supplier named |
| Prices and delivery | The price feed only | Already automatic |
| Blog facts (pond costs, nets, feeding) | Price feed, `feed-plan.json`, `blueacre-ops/docs/sales/customer-knowledge.md`, published fish-farming guides | Claude drafts with sources; Daniel reads before publishing |

Rule: research only the towns in the current batch, and archive only sources actually used. Never
research all 64 towns up front.

## 6. How the work is split, and in what order

**Not all in one day.** The first day proves the method on a small batch. More towns follow in batches,
each only after the last one is checked.

| Phase | What | Who |
|---|---|---|
| 0. Decide | Answer section 9 in this project; write the answers in the decisions ledger | Daniel, with Claude |
| 1. Build the machine | Blog section, town page design, data file loader, tests (missing field or source fails the build), sitemap entries, links from areas-we-cover | **Codex** builds from this brief; **Claude** reviews the pull request |
| 2. First batch | **1 blog post and 3 town pages**, published on a Vercel preview first | **Claude** researches and fills the 3 towns' facts with sources and drafts the post; **Daniel** approves facts and the preview |
| 3. Watch | Check Google Search Console: are the new pages indexed, do they get views and leads (WhatsApp lead tag shows which page sent it) | Daniel, Claude reads the numbers |
| 4. Next batches | 5 to 10 towns per batch, one or two posts per batch, ordered by where leads come from | Same split as phase 2 |

Why this split: Codex is already paid for (ChatGPT Plus), so the code (the biggest piece) costs no
Claude usage. Claude does the parts that need judgement: facts, sources, reviewing. Daniel only
approves what he knows best (suppliers, local facts) and the preview.

Cost per batch (estimate): phase 1 is one Codex job plus one Claude review. Each town costs a few web
searches and reads by Claude, so a batch of 3 is small; a batch of 10 is a full session. Tell Daniel
before any batch larger than 10.

## 7. Blog: first posts to consider

Each answers a real search and ends with the calculator or WhatsApp:

1. How much does a fish pond cost in Zimbabwe (prices from the feed, links to pond-prices)
2. How to feed tilapia: how much, how often, by size (reuses `feed-plan.json`)
3. Bird and predator nets: do you need one, and what it costs
4. Where to buy tilapia fingerlings in Zimbabwe
5. How many fish can I keep in my pond

## 8. Built to be reused (the sellable service)

Keep the generator general: a data file, one page design, a quality check that refuses thin pages, and
sitemap output. Nothing FishTech-only inside the generator itself. Then it can later move into
`client-site-template` as a feature for clients (plumber suburb pages, car hire route pages, clinic
procedure pages). Do not build that now; just do not make it hard.

## 9. Decisions (settled 2026-12-21)

Recorded in `blueacre-ops/docs/DECISIONS.md` 2026-12-21; build details in `docs/DECISIONS.md`.

| # | Decision | Settled |
|---|---|---|
| 1 | First batch size | 1 guide and 3 town pages, checked on a Vercel preview. |
| 2 | Which 3 towns first | **Harare, Masvingo and Chinhoyi**, from where clients come from (bot client list, 2026-12-21). |
| 3 | First guide | **Bird and predator nets.** Pond cost and feeding already have pages here (`pond-prices`, `start-fish-farming-zimbabwe`); a second page on the same question would compete with them. |
| 4 | Page addresses | `/fish-farming/<town>` and `/guides/<topic>`, lowercase with hyphens, no trailing slash (this site uses `trailingSlash: 'never'`). |
| 5 | Naming suppliers | **No supplier or competitor is named anywhere.** Pages say what FishTech supplies in that town (liners, nets, fingerlings, the feed products in the price feed), delivered there. |
| 6 | Minimum facts for a page | Every "Yes" field in section 4 with a source, **plus the local note, now required**. Otherwise no page, and a published town missing any of them fails the build. |
| 7 | Where decisions are written | Business and scope: `blueacre-ops/docs/DECISIONS.md`. How the site is built: `docs/DECISIONS.md` in this repository, so the builder reads them with the code. |
| 8 | Codex setup | Codex builds on a branch here and opens a pull request; Claude reviews it in full and adds the researched content; Daniel checks the review and the Vercel preview; rebase-merge. |
| 9 | Later batches | 5 to 10 towns, only once Search Console shows the first pages indexed. Not indexed 4 weeks after going live: stop and find out why. |

## 10. Git steps for every piece of work here

Create a branch, run `npm test` (and `npm run test:e2e` for page changes), commit with a clear
message, push, open a pull request, check the Vercel preview, rebase-merge. Update PROJECT.md (status
header and Last updated), JOURNEY.md and IDEAS.md in the same pull request. No Claude attribution.
