import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    category: z.enum(['クレジットカード', '証券口座', 'ポイ活日課', 'アンケート', '懸賞']),
    draft: z.boolean().default(false),
    thumbnail: z.string().optional(),
  }),
});

export const collections = { blog };
