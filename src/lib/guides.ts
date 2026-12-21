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
];
