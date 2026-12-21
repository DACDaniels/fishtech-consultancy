import { describe, expect, it } from 'vitest';
import { missingFields, slugify } from '../src/lib/pages';

describe('slugify', () => {
  it('makes lowercase paths with single hyphens', () => {
    expect(slugify('Victoria Falls')).toBe('victoria-falls');
    expect(slugify('  Example / Site -- 2! ')).toBe('example-site-2');
  });
});

describe('missingFields', () => {
  const source = { title: 'Sample reference', url: 'https://example.org/sample', checked: '2024-02-29' };
  const entry = { text: 'Sample text', sources: { text: [source] } };

  it('reports absent, empty and whitespace-only fields even with a source', () => {
    const sources = { absent: [source], empty: [source], blank: [source] };
    expect(missingFields({ empty: '', blank: '  \n', sources }, ['absent', 'empty', 'blank']))
      .toEqual(['absent', 'empty', 'blank']);
  });

  it('requires a list of sources for each field', () => {
    for (const sources of [undefined, {}, { text: [] }, { text: source }]) {
      expect(missingFields({ ...entry, sources }, ['text'])).toEqual(['text']);
    }
  });

  it.each([
    { title: ' ' }, { url: 'http://example.org' }, { url: 'https://' }, { url: 'https://bad url' },
    { checked: '2026-02-29' }, { checked: '2026-13-01' }, { checked: '2026-1-1' }, { checked: '' },
  ])('rejects a malformed source %o', (change) => {
    const sources = { text: [{ ...source, ...change }] };
    expect(missingFields({ ...entry, sources }, ['text'])).toEqual(['text']);
  });

  it('accepts one valid source even if another is missing parts', () => {
    const sources = { text: [null, { title: 'Sample' }, source] };
    expect(missingFields({ ...entry, sources }, ['text'])).toEqual([]);
  });

  it('checks an optional field when included in the required list', () => {
    const withNote = { ...entry, note: 'Sample note' };
    expect(missingFields(withNote, ['text'])).toEqual([]);
    expect(missingFields(withNote, ['text', 'note'])).toEqual(['note']);
  });
});
