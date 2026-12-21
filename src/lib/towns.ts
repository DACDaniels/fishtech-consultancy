import data from '../data/towns.json';
import coords from '../data/town-coords.json';
import { isSource, missingFields, slugify, type Source } from './pages';
import { bandFor, findTown } from './pricing';
import { feed } from './site';

const required = [
  'province', 'district', 'farming_region', 'rainfall', 'cold_months', 'water', 'best_fish', 'local_note',
] as const;
type TownEntry = Record<typeof required[number], string> & {
  publish: boolean;
  feed_note?: string;
  sources: Record<string, Source[]>;
};

export function publishedTowns(towns: Record<string, TownEntry> = data.towns) {
  return Object.entries(towns).flatMap(([name, entry]) => {
    if (entry.publish !== true) return [];

    const fields = entry.feed_note?.trim() ? [...required, 'feed_note'] : required;
    const missing = missingFields(entry, fields);
    const town = findTown(feed, name);
    if (!Object.hasOwn(coords.towns, name)) missing.push('town-coords.json');
    // findTown also accepts partial and case-insensitive queries in the calculator.
    if (town?.place !== name) missing.push('price feed');
    if (!town || missing.length) {
      throw new Error(`${name}: missing facts, sources or exact town match for ${missing.join(', ')}`);
    }

    const references = fields.flatMap((field) => entry.sources[field].filter(isSource));
    return [{
      ...entry, name, slug: slugify(name), km: town.km, band: bandFor(feed, town.km), references,
    }];
  });
}
