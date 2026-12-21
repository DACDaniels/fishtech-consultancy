export interface Source {
  title: string;
  url: string;
  checked: string;
}

export function slugify(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export function isSource(value: unknown): value is Source {
  if (!value || typeof value !== 'object') return false;
  const { title, url, checked } = value as Partial<Source>;
  if (typeof title !== 'string' || !title.trim()) return false;
  if (typeof url !== 'string' || !/^https:\/\/[^/\s]+\S*$/i.test(url) || !URL.canParse(url)) return false;
  if (typeof checked !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(checked)) return false;
  // Reject impossible dates that JavaScript would roll into the next month.
  const date = new Date(checked);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === checked;
}

/** A field needs both text and at least one usable reference. */
export function missingFields(entry: Record<string, unknown>, required: readonly string[]): string[] {
  const sources = entry.sources as Record<string, unknown> | undefined;
  return required.filter((field) => {
    const text = entry[field];
    const refs = sources?.[field];
    return typeof text !== 'string' || !text.trim() || !Array.isArray(refs) || !refs.some(isSource);
  });
}
