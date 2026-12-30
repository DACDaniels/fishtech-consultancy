import { expect, test, type Page } from '@playwright/test';
import feedJson from '../src/data/prices.json' with { type: 'json' };
import townData from '../src/data/towns.json' with { type: 'json' };
import { guides } from '../src/lib/guides';
import { slugify } from '../src/lib/pages';
import { bandFor, sortedBands } from '../src/lib/pricing';

const feed = feedJson as any;
const towns = Object.entries(townData.towns).map(([name, entry]) => ({
  name, path: `/fish-farming/${slugify(name)}`, published: entry.publish === true,
}));
const published = towns.filter((town) => town.published);
const PUBLIC_PAGES = [
  '/', '/pond-prices', '/start-fish-farming-zimbabwe', '/areas-we-cover', '/guides',
  ...published.map((town) => town.path),
  ...guides.map((guide) => `/guides/${guide.slug}`),
];
const PAGES = [...PUBLIC_PAGES, '/photo-credits', '/404'];
const price = (size: string, micron: number) => feed.ponds.prices.find((p: any) => p.size === size && p.micron === micron).price;
const net = (size: string) => feed.bird_nets.find((n: any) => n.size === size).price;
const band = (km: number) => feed.delivery.bands.find((b: any) => b.to_km === null || km <= b.to_km).price;
const usd = (n: number) => '$' + n.toLocaleString('en-US');

// Words that must never appear on the public site (CLAUDE.md reality check and
// docs/specs/website.md §3). Case-insensitive, whole words.
const FORBIDDEN = [
  '\\(pvt\\)', 'pvt', 'private limited', 'limited', 'ltd', 'registered in', 'registration number', 'incorporated',
  'consultancy', 'aquaculture group', 'blue acre', 'blue tech', 'blue fry', 'blue feed', 'blue cages', 'blue farms', 'blue commerce',
  'nust', 'azolla', 'profeeds', 'margin', 'biomass', 'camera', 'payback', 'investor', 'funding', 'valuation',
  'tonnes', 'chadambuka', 'years experience', 'projects completed', 'mr moyo', '\\$235',
];

async function noBlockedFeed(page: Page) {
  // Keep tests independent of the live feed unless a test replaces it.
  await page.route('https://ops.fishtech.co.zw/prices.json', (r) => r.fulfill({ status: 503, body: '' }));
}

for (const path of PAGES) {
  test(`${path}: loads, no forbidden claims, tagged WhatsApp links`, async ({ page }) => {
    await noBlockedFeed(page);
    const res = await page.goto(path);
    expect(res?.status()).toBeLessThan(path === '/404' ? 500 : 400);
    const text = (await page.locator('body').innerText()).toLowerCase();
    const head = (await page.evaluate(() => [
      document.title,
      ...[...document.querySelectorAll('meta[content]')].map((m) => m.getAttribute('content')),
      ...[...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => s.textContent),
    ].join(' '))).toLowerCase();
    for (const w of FORBIDDEN) {
      expect(text, `"${w}" on ${path}`).not.toMatch(new RegExp(`\\b${w}\\b`));
      expect(head, `"${w}" in head of ${path}`).not.toMatch(new RegExp(`\\b${w}\\b`));
    }
    const links = await page.locator('a[href^="https://wa.me/"]').evaluateAll((as) => as.map((a) => (a as HTMLAnchorElement).href));
    expect(links.length).toBeGreaterThan(0);
    for (const l of links) {
      expect(l).toContain(`https://wa.me/${feed.whatsapp}?text=`);
      expect(decodeURIComponent(l.split('text=')[1])).toMatch(/\[web:[a-z0-9-]+\]$/);
    }
    const missingAlt = await page.locator('img:not([alt])').count();
    expect(missingAlt).toBe(0);
    expect(await page.locator('h1').count()).toBe(1);
  });

  test(`${path}: no sideways scrolling on a phone`, async ({ page }) => {
    await noBlockedFeed(page);
    await page.setViewportSize({ width: 360, height: 760 });
    await page.goto(path);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });
}

test('the guide list links to registered guides, newest first', async ({ page }) => {
  await noBlockedFeed(page);
  await page.goto('/guides');
  const links = await page.locator('main article h2 a').evaluateAll((items) => items.map((a) => a.getAttribute('href')));
  const ordered = [...guides].sort((a, b) => b.updated.localeCompare(a.updated));
  expect(links).toEqual(ordered.map(({ slug }) => `/guides/${slug}`));
});

for (const { slug, title, updated } of guides) {
  test(`/guides/${slug}: matches its listing and links to the calculator and WhatsApp`, async ({ page }) => {
    await noBlockedFeed(page);
    await page.goto(`/guides/${slug}`);
    await expect(page.locator('h1')).toHaveText(title);
    await expect(page.locator('.page-hero time')).toHaveAttribute('datetime', updated);
    await expect(page.locator('main a[href="/#prices"]').first()).toBeVisible();
    await expect(page.locator(`main [data-wa-tag="guide-${slug}"]`)).toBeVisible();
  });
}

test('the areas list links only to published towns', async ({ page }) => {
  await noBlockedFeed(page);
  await page.goto('/areas-we-cover');
  for (const town of towns) {
    await expect(page.locator(`.bands a[href="${town.path}"]`)).toHaveCount(town.published ? 1 : 0);
  }
});

for (const { name, path } of published) {
  test(`${path}: delivery matches the town's band in the feed`, async ({ page }) => {
    await noBlockedFeed(page);
    await page.goto(path);
    const { km } = feedJson.towns.find((town) => town.place === name)!;
    const delivery = bandFor(feed, km);
    const index = sortedBands(feed).indexOf(delivery);
    await expect(page.locator(`[data-price="band:${index}"]`)).toHaveText(usd(delivery.price));
    await expect(page.locator(`main [data-wa-tag="town-${slugify(name)}"]`)).toBeVisible();
  });
}

for (const path of [...published.map((town) => town.path), ...guides.map((guide) => `/guides/${guide.slug}`)]) {
  test(`${path}: shows its photos, each described and captioned`, async ({ page }) => {
    await noBlockedFeed(page);
    await page.goto(path);
    const figures = page.locator('main figure');
    expect(await figures.count()).toBeGreaterThanOrEqual(3);
    for (const figure of await figures.all()) {
      await expect(figure.locator('img')).toHaveAttribute('alt', /\S{3,}/);
      await expect(figure.locator('figcaption')).not.toBeEmpty();
      await figure.scrollIntoViewIfNeeded();
      await expect.poll(() => figure.locator('img').evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
    }
  });
}

test('calculator adds pond, net and one delivery charge, and writes the WhatsApp message', async ({ page }) => {
  await noBlockedFeed(page);
  await page.goto('/');
  const calc = page.locator('#prices');
  await calc.locator('input[name="size"][value="20 x 20 m"]').check();
  await calc.locator('input[name="micron"][value="400"]').check();
  await calc.locator('input[name="net"]').check();
  await calc.getByLabel(/Where is your farm/).fill('Bindura');
  const expected = price('20 x 20 m', 400) + net('20 x 20 m') + band(88);
  await expect(calc.locator('[data-total]')).toHaveText(usd(expected));
  const href = await calc.locator('[data-send]').getAttribute('href');
  const msg = decodeURIComponent(href!.split('text=')[1]);
  expect(msg).toContain('20 × 20 m pond with 400 micron liner, plus a bird / predator net');
  expect(msg).toContain('near Bindura');
  expect(msg).toContain(usd(expected));
  expect(msg).toMatch(/\[web:calculator\]$/);
});

test('calculator says so when a town is not on the list', async ({ page }) => {
  await noBlockedFeed(page);
  await page.goto('/');
  await page.locator('#prices').getByLabel(/Where is your farm/).fill('Nowhereville');
  await expect(page.locator('#prices [data-town-help]')).toContainText("isn't on our list");
  await expect(page.locator('#prices [data-total]')).toHaveText(usd(price('10 x 10 m', 250)));
});

test('town picker searches, shows distance and price, and accepts a town not on the list', async ({ page }) => {
  await noBlockedFeed(page);
  await page.goto('/');
  const box = page.locator('#prices').getByLabel(/Where is your farm/);
  await box.fill('ind');
  const opt = page.locator('#prices [role="option"]:not([hidden])', { hasText: 'Bindura' });
  await expect(opt).toContainText('88 km');
  await expect(opt).toContainText(usd(band(88)));
  await opt.click();
  await expect(box).toHaveValue('Bindura');
  await box.fill('Nowhereville');
  await expect(page.locator('#prices [data-other]')).toBeVisible();
  await expect(page.locator('#prices [data-other]')).toContainText('Nowhereville');
});

test('prices refresh from the live feed after the page loads', async ({ page }) => {
  const changed = structuredClone(feed);
  for (const p of changed.ponds.prices) p.price += 1;
  await page.route('https://ops.fishtech.co.zw/prices.json', (r) => r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(changed) }));
  await page.goto('/pond-prices');
  await expect(page.locator('[data-price="pond:10 x 10 m:250"]').first()).toHaveText(usd(price('10 x 10 m', 250) + 1));
});

test('a broken live feed leaves the build-time prices in place', async ({ page }) => {
  await page.route('https://ops.fishtech.co.zw/prices.json', (r) => r.fulfill({ status: 200, contentType: 'application/json', body: '{"nonsense":true}' }));
  await page.goto('/pond-prices');
  await page.waitForTimeout(500);
  await expect(page.locator('[data-price="pond:10 x 10 m:250"]').first()).toHaveText(usd(price('10 x 10 m', 250)));
});

test('delivery checker gives the band for a town', async ({ page }) => {
  await noBlockedFeed(page);
  await page.goto('/areas-we-cover');
  await page.getByLabel('Check delivery to your area').fill('Mutare');
  await expect(page.locator('[data-out]')).toContainText(`Delivery and logistics: ${usd(band(263))}`);
});

test('planner scales fingerlings and feed by pond area', async ({ page }) => {
  await noBlockedFeed(page);
  await page.goto('/start-fish-farming-zimbabwe');
  await page.locator('[data-planner] input[value="20 x 20 m"]').check();
  await expect(page.locator('[data-planner] [data-fish]')).toHaveText('6,000');
  await expect(page.locator('[data-planner] [data-kg]')).toHaveText('1,880 kg');
});

test.describe('with motion', () => {
  test.use({ reducedMotion: 'no-preference' });
  test('the opening animation plays once, then gets out of the way', async ({ page }) => {
    await noBlockedFeed(page);
    await page.goto('/');
    await expect(page.locator('html')).toHaveClass(/intro/);
    await expect(page.locator('html')).toHaveClass(/intro-done/, { timeout: 4000 });
    await expect(page.locator('[data-intro]')).toBeHidden();
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await page.goto('/pond-prices');
    await expect(page.locator('html')).not.toHaveClass(/(^|\s)intro(\s|$)/);
  });
});

// Search: one public address everywhere, and nothing that sends Google elsewhere.
const ADDRESS = 'https://www.fishtech.co.zw';

for (const path of PUBLIC_PAGES) {
  test(`${path}: canonical and share address use ${ADDRESS}`, async ({ page }) => {
    await noBlockedFeed(page);
    await page.goto(path);
    const want = path === '/' ? `${ADDRESS}/` : `${ADDRESS}${path}`;
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', want);
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', want);
    const ld = (await page.locator('script[type="application/ld+json"]').allTextContents()).join(' ');
    expect(ld).not.toContain('"founder"');
    expect(ld.toLowerCase()).not.toContain('chadambuka');
    expect(ld).not.toMatch(/https:\/\/fishtech\.co\.zw/);
  });
}

test('photo credits have their own page, linked from the footer', async ({ page }) => {
  await noBlockedFeed(page);
  await page.goto('/guides/bird-nets-for-fish-ponds');
  await expect(page.locator('main figcaption a')).toHaveCount(0);
  await page.locator('footer a[href="/photo-credits"]').click();
  await expect(page.locator('main a[rel="license"]').first()).toBeVisible();
});

test('robots.txt points at the real sitemap, and the sitemap uses the public address', async ({ request }) => {
  const robots = await (await request.get('/robots.txt')).text();
  expect(robots).toContain(`Sitemap: ${ADDRESS}/sitemap-index.xml`);
  expect(robots).not.toContain('yourdomain');
  expect(robots).not.toMatch(/Disallow:\s*\/\s*$/m);
  const index = await (await request.get('/sitemap-index.xml')).text();
  expect(index).toContain(`${ADDRESS}/sitemap-0.xml`);
  const urls = await (await request.get('/sitemap-0.xml')).text();
  for (const p of PUBLIC_PAGES) {
    expect(urls).toContain(`<loc>${ADDRESS}${p}</loc>`);
  }
  for (const town of towns.filter((town) => !town.published)) {
    expect(urls).not.toContain(`${ADDRESS}${town.path}`);
  }
  expect(urls).not.toContain('https://fishtech.co.zw');
});

test('home page carries the Google Search Console verification tag', async ({ page }) => {
  await noBlockedFeed(page);
  await page.goto('/');
  await expect(page.locator('meta[name="google-site-verification"]')).toHaveAttribute('content', '6asd_9ddlYQ59SkiyQ5jdLi-uc1ogTaRCxeM-fjBKXY');
});
