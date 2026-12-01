import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { loadEntries } from './lib/entries.js';
import { POST_CATEGORIES } from './lib/posts.js';

// Bot instructions live as markdown beside their JSON in data/entries.
// Astro's bundled markdown pipeline renders them, so no extra dependency.
const instructions = defineCollection({
  loader: glob({ pattern: '*.md', base: './data/entries' }),
});

const knownBots = new Set(loadEntries().map((entry) => entry.slug));

const posts = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/posts' }),
  schema: z
    .object({
      title: z.string().min(1),
      description: z.string().min(1),
      pubDate: z.coerce.date(),
      category: z.string().refine((category) => POST_CATEGORIES.includes(category), {
        message: `category must be one of: ${POST_CATEGORIES.join(', ')}`,
      }),
      featured: z.boolean().default(false),
      author: z.string().min(1),
      relatedBots: z
        .array(
          z.string().refine((slug) => knownBots.has(slug), {
            message: 'relatedBots slug is not on the shelf',
          }),
        )
        .default([]),
    })
    .strict(),
});

export const collections = { instructions, posts };
