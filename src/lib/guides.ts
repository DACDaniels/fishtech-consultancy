export interface Guide {
  slug: string;
  title: string;
  description: string;
  updated: string;
}

// Each entry corresponds to src/pages/guides/<slug>.astro.
export const guides: Guide[] = [
  {
    slug: 'bird-nets-for-fish-ponds',
    title: 'Bird and predator nets for fish ponds: do you need one?',
    description: 'Why fish go missing from ponds in Zimbabwe, which birds and animals take them, how a pond net works and what it costs for every standard pond size.',
    updated: '2026-12-21',
  },
  {
    slug: 'how-many-fish-in-a-pond',
    title: 'How many fish can I keep in my pond?',
    description: 'How to work out how many tilapia your pond can hold from its length and width, when to stock fewer, and the signs that a pond is too full.',
    updated: '2026-12-30',
  },
];
