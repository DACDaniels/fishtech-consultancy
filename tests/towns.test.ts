import { describe, expect, it } from 'vitest';
import coords from '../src/data/town-coords.json';
import data from '../src/data/towns.json';
import { bandFor } from '../src/lib/pricing';
import { feed } from '../src/lib/site';
import { publishedTowns } from '../src/lib/towns';
import sample from './fixtures/towns.sample.json';

describe('town data', () => {
  it('matches every town name exactly in the feed and map, including drafts', () => {
    for (const name of Object.keys(data.towns)) {
      expect(feed.towns.map((town) => town.place)).toContain(name);
      expect(Object.hasOwn(coords.towns, name)).toBe(true);
    }
  });

  it('validates all published towns and leaves out drafts', () => {
    const published = Object.entries(data.towns).filter(([, town]) => town.publish === true);
    expect(publishedTowns().map((town) => town.name)).toEqual(published.map(([name]) => name));
  });
});

describe('publishedTowns', () => {
  const complete = sample.towns.Harare;

  it('adds the slug, feed distance and delivery band to the facts', () => {
    const { km } = feed.towns.find((town) => town.place === 'Harare')!;
    expect(publishedTowns(sample.towns)).toMatchObject([
      { name: 'Harare', slug: 'harare', water: complete.water, km, band: bandFor(feed, km) },
    ]);
  });

  it('names the town and all missing facts and sources only when published', () => {
    const incomplete = { ...complete, water: ' ', sources: { ...complete.sources, local_note: [] } };
    expect(publishedTowns({ Harare: { ...incomplete, publish: false } })).toEqual([]);
    expect(() => publishedTowns({ Harare: incomplete })).toThrow(/Harare.*water.*local_note/);
  });

  it('requires a source for a filled feed note', () => {
    const town = { ...complete, feed_note: 'Sample feed text' };
    expect(() => publishedTowns({ Harare: town })).toThrow(/Harare.*feed_note/);
    const sources = { ...town.sources, feed_note: complete.sources.local_note };
    expect(publishedTowns({ Harare: { ...town, sources } })).toHaveLength(1);
  });

  it('rejects a non-exact name even if the calculator recognises it', () => {
    expect(() => publishedTowns({ harare: complete })).toThrow(/harare.*town-coords.json.*price feed/);
  });
});
