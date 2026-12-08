import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: ['*.md', 'en/*.md'] }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    published: z.coerce.date(),
    image: z.string(),
    imageAlt: z.string(),
    project: z.string().optional(),
  }),
});

export const collections = { blog };
