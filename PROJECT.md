<!-- status-header -->
Status: Live at www.fishtech.co.zw. First guide (bird and predator nets) and town pages (Harare, Masvingo, Chinhoyi) live since 2026-12-21; five more towns since 2026-12-30. Second guide (how many fish in a pond) live since 2026-12-30
Priority: Occasional
Next step: Publish the photos on town pages and guides, then watch views and WhatsApp leads by page for the eight towns, then choose a third batch
Money: None recorded here; sales and income are tracked in blueacre-ops
Blockers: None
Last updated: 2026-12-30
<!-- /status-header -->

# FishTech Consultancy website: one-page summary

## What it is
fishtech.co.zw, the public website of FishTech: fish ponds, bird nets, tilapia fingerlings and feed across Zimbabwe. It sends visitors to FishTech's WhatsApp line. Decisions and the brief live in the business repository `blueacre-ops` (docs/specs/website.md, docs/brand/brand-identity.md, docs/DECISIONS.md).

## Who it is for
People in Zimbabwe who want to start or grow fish farming: pond buyers, fingerling and feed buyers, and anyone comparing prices or checking delivery to their town.

## How it works (plain English)
- Static pages built with Astro and hosted on Vercel: home, pond prices, start fish farming in Zimbabwe (with a stocking and feed planner), areas we cover, and a page-not-found page.
- The Guides page lists articles by their last update. Each guide shares a layout with sources, a link to the calculator and a tagged WhatsApp button.
- Areas we cover links to published town pages. The build checks each town against the map and price feed and stops if a published fact lacks a source. Drafts stay out of the site and sitemap.
- Prices are never typed into the code. They come from the WhatsApp assistant's public price feed (ops.fishtech.co.zw/prices.json), saved at build time and refreshed in the visitor's browser.
- The home page has a pond calculator with a to-scale plan drawing, a coverage map and delivery checker, and cards for the feeder (made to order) and Iris (in development).
- Every WhatsApp link carries the visitor's request and a tag naming the part of the site that sent the lead.
- Tests stop the site claiming registration, unbuilt products, invented figures, costs or margins, and check one public address (www) for search.

## Parts and costs
| Part | What it is | Cost |
|---|---|---|
| Astro | Static site builder, with GSAP for motion | Free |
| Vercel | Hosting | To fill (second pass): free or paid plan |
| Domain | fishtech.co.zw | Paid (price to fill, second pass) |
| Price feed | ops.fishtech.co.zw/prices.json, from blueacre-ops | Free (part of the WhatsApp assistant) |
| Google Search Console | Search listing checks | Free |
| Tests | Vitest (price arithmetic) and Playwright (browser checks) | Free |

## Current state
- First version: a React single-page app built on 2026-02-22.
- Rebuilt in Astro on 2026-10-04 with live prices and the new brand; Daniel's review changes on 2026-10-05; final brand (Deep Ocean, Teal and Aqua Glow) and search fixes on 2026-10-09.
- Live at https://www.fishtech.co.zw (checked 2026-12-08).
- Connected to the Command Centre hub on 2026-12-08.
- Guides section and town pages went live on 2026-12-21: the nets guide, Harare, Masvingo and Chinhoyi.
- Checked 2026-12-30: all four pages load, are in the sitemap and are open to Google. Visitors since 21 December (Vercel): Harare 8, nets guide 4, Chinhoyi 3, Masvingo 3. Search Console the same day: all 10 known pages indexed, none rejected.
- Second guide, how many fish a pond can hold, approved by Daniel and published 2026-12-30.

## Next steps
First batch is live (2026-12-21) and indexed (2026-12-30). Second batch of five towns (Marondera, Murehwa, Karoi, Norton, Kadoma) published 2026-12-30. Watch views and WhatsApp leads by page before choosing a third.

## Key files
PROJECT.md (this), JOURNEY.md (what was tried and lessons), IDEAS.md (ideas, Free or Paid). README.md (how prices, search and tests work), docs/MOTION.md (the motion system).
