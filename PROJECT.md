<!-- status-header -->
Status: Live at www.fishtech.co.zw (Astro rebuild with live prices and the Deep Ocean brand, last changed 2026-10-09)
Priority: Occasional
Next step: Codex builds the guides and town-page machine (docs/briefs/codex-task-guides-and-towns.md); Claude adds the nets guide and Harare, Masvingo and Chinhoyi
Money: None recorded here; sales and income are tracked in blueacre-ops
Blockers: None
Last updated: 2026-12-21
<!-- /status-header -->

# FishTech Consultancy website: one-page summary

## What it is
fishtech.co.zw, the public website of FishTech: fish ponds, bird nets, tilapia fingerlings and feed across Zimbabwe. It sends visitors to FishTech's WhatsApp line. Decisions and the brief live in the business repository `blueacre-ops` (docs/specs/website.md, docs/brand/brand-identity.md, docs/DECISIONS.md).

## Who it is for
People in Zimbabwe who want to start or grow fish farming: pond buyers, fingerling and feed buyers, and anyone comparing prices or checking delivery to their town.

## How it works (plain English)
- Static pages built with Astro and hosted on Vercel: home, pond prices, start fish farming in Zimbabwe (with a stocking and feed planner), areas we cover, and a page-not-found page.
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
- No change since 2026-10-09 apart from connecting to the Command Centre hub on 2026-12-08.

## Next steps
To fill (second pass). The repository records no planned work. Prices change through blueacre-ops; a redeploy refreshes the saved snapshot.

## Key files
PROJECT.md (this), JOURNEY.md (what was tried and lessons), IDEAS.md (ideas, Free or Paid). README.md (how prices, search and tests work), docs/MOTION.md (the motion system).
