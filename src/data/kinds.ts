import type { CollectionEntry } from 'astro:content';

export type Kind = CollectionEntry<'demos'>['data']['kind'];

// The plaque on a project: the home page card and the /work/ rows read the same word.
// Roud Studio is the studio's own site, so it is "Studio", not "Client".
const labels: Record<Kind, string> = {
  work: 'Client',
  studio: 'Studio',
  demo: 'Demo',
};

export const kindLabel = (kind: Kind) => labels[kind];
