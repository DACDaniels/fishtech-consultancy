# Know what you built: FishTech website

## In one sentence
Fish farmers in Zimbabwe can price a pond, bird net, young tilapia and feed, check delivery and send FishTech an enquiry on WhatsApp.

## The words to say
We use Astro to make static pages, meaning Vercel can serve ready-made files to visitors.
The quote calculator runs in the visitor’s browser.
We share a price list with our WhatsApp assistant, so we change prices in one place.
Each page carries a saved copy and checks for fresh prices when it opens.
That keeps the calculator working during an outage, though the quote may be out of date.

## Tech stack, and why each part
| Part | What we use | Why this and not something else |
|---|---|---|
| Page building | Node.js 22, the program that runs Astro | It prepares the pages and a list of their addresses for search engines in one pass. |
| Calculator | TypeScript, a language that checks what kinds of data the code expects | The same pricing rules produce the initial quote and recalculate it as visitors change options. |
| Hosting | Vercel | It serves the files and sends visitors using old links to the right place. |
| Testing | Vitest for arithmetic and Playwright for browser checks | They catch wrong totals, broken WhatsApp links and layout problems on phones. |

## Architecture
1. The WhatsApp assistant publishes the business’s pricing policy as a public price list.
2. During the build, when Astro prepares the site, a script first downloads and checks that list.
3. Astro puts the saved prices into the pages. Vercel publishes the finished files from `dist/`.
4. After the page loads, the browser checks the list again. A valid update refreshes marked prices and the calculator.
5. The calculator adds the pond, selected extras and one delivery charge for a recognised town.
6. For an unknown town, the total excludes delivery. FishTech must confirm the charge.
7. The button opens WhatsApp with the choices, total and source label filled in. The visitor presses Send.

## How it runs
- **Hosting and availability.** Vercel runs `npm run build`. No website process needs to stay awake. Scheduled jobs — None.
- **Plan and cost.** Vercel plan, monthly bill and free-plan limits — None recorded. The Vercel account is the place to check.
- **Address.** Use `https://www.fishtech.co.zw`. Vercel must permanently forward `fishtech.co.zw` to it. DNS records, which point the names to the host — None recorded here.
- **Other addresses.** Old `/projects` links lead to Our Work. `/privacy` forwards to `https://ops.fishtech.co.zw/privacy`.
- **Prices.** The build tries `https://ops.fishtech.co.zw/prices.json`, then `https://blueacre-quotation-bot.onrender.com/prices.json`, allowing 20 seconds each. Browsers try only the first address for up to six seconds.
- **Secrets.** None required by the website. The price list is public.
- **Recovery.** If both downloads fail, the build uses `src/data/prices.json` saved in the repository. Without a valid copy, the build stops. Separate backups — None.
- **Monitoring.** The pages request Vercel visitor statistics. Uptime checks and automatic alerts to Daniel — None. Failed price downloads leave warnings in the build log. Browser refresh failures are silent.

## Terms to know
- **Price feed** means the public list the site reads automatically. JSON is the file format it uses.
- **Snapshot** means a saved copy of that list from one point in time.
- **Delivery band** means a range of road distances from Harare with one charge per order.
- **Source tag** means the `[web:...]` label telling FishTech which part of the site prompted an enquiry.
- **Canonical address** means the preferred page address we give search engines. It always uses `www`.

## Ten flash cards
1. **What builds the pages?** Astro running on Node.js 22.
2. **Where do they live?** On Vercel at `www.fishtech.co.zw`.
3. **What keeps the site awake?** Nothing needs to. The pages are ready-made files.
4. **Where do we change prices?** In the business pricing policy and WhatsApp assistant.
5. **Can a new price appear without rebuilding?** Yes. The browser checks the feed on page load.
6. **What if the check fails?** The snapshot stays visible and may be stale.
7. **Where is the quote calculated?** In the visitor’s browser.
8. **What if the town is unknown?** Delivery is left out until FishTech confirms it.
9. **How do we recognise a website enquiry?** Look for the source tag in WhatsApp.
10. **Who gets an automatic outage alert?** Nobody. No alert is configured here.

## Where the detail lives
- Start with `README.md` for commands and links to the business brief, pricing policy and decisions in `DACDaniels/blueacre-ops`.
- See `astro.config.mjs` and `vercel.json` for publishing, and `scripts/fetch-prices.mjs` and `src/scripts/live-prices.ts` for price updates.
- Check `src/lib/pricing.ts` for quote rules, `tests/pricing.test.ts` for arithmetic and `e2e/site.spec.ts` for browser checks.
