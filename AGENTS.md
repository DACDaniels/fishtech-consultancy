# Instructions for coding agents (Codex and others)

Read `CLAUDE.md`, `PROJECT.md` and `docs/DECISIONS.md` before changing anything. Business decisions
for this site live in the private `blueacre-ops` repository; the parts you need are copied into
`docs/DECISIONS.md` and the briefs in `docs/briefs/`.

- **Prices are never typed into the code.** They come from the price feed
  (`src/data/prices.json`, refreshed by `npm run build`). Do not commit changes to
  `src/data/prices.json`.
- **Never invent facts, numbers or sources.** Leave a field empty rather than guess.
- **Never name a supplier or competitor** on any page.
- **Never claim the business is registered, incorporated or limited**; the forbidden-words test in
  `e2e/site.spec.ts` enforces this. Never weaken or skip a test to make it pass.
- **Tests:** `npm test` (Vitest) and `npm run test:e2e` (Playwright; run `npx playwright install
  chromium` first if the browser is missing). Both must pass before you open or update a pull request.
- **Git:** work on a branch, commit with clear messages, open a pull request against `main`.
  Rebase-merge only, by Daniel. **No AI attribution** in commits or pull requests (no
  Co-Authored-By lines, no "Generated with" footers).
- Update `PROJECT.md` (status header and Last updated), `JOURNEY.md` and `IDEAS.md` in the same pull
  request when the change is a real upgrade.
