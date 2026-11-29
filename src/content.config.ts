import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One folder per project: src/data/demos/<id>/index.md.
const demos = defineCollection({
  loader: glob({ pattern: '*/index.md', base: './src/data/demos' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      url: z.url(),
      // 32px pixel badge in the title bar; each value needs a PNG in src/assets/images/icons
      icon: z.enum(['flag', 'window', 'plane', 'studio']),
      order: z.number(),
      // plaque labels live in src/data/kinds.ts
      kind: z.enum(['work', 'studio', 'demo']),
      org: z.string().optional(),
      year: z.string().optional(),
      summary: z.string(),
      stack: z.array(z.string()).min(1),
      topic: z.string(),
      screenshots: z
        .array(z.object({ src: image(), alt: z.string() }))
        .max(3)
        .default([]),
    }),
});

export const collections = { demos };
