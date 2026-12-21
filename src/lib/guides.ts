export interface Guide {
  slug: string;
  title: string;
  description: string;
  updated: string;
}

// Each entry corresponds to src/pages/guides/<slug>.astro.
export const guides: Guide[] = [];
