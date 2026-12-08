import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Resources (blog): Markdown files in src/content/resources/.
const resources = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/resources' }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(170),
    published: z.coerce.date(),
    updated: z.coerce.date().optional(),
    service: z.string(),
    sources: z.array(z.object({ label: z.string(), href: z.url() })),
  }),
});

export const collections = { resources };
