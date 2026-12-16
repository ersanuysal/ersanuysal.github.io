import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One Markdown file per project per language: src/content/projects/<lang>/<slug>.md
// To add a project: copy an existing pair (en + tr), change the text, set `order`.
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    order: z.number(),
    featured: z.boolean().default(false),
    kicker: z.string(),
    summary: z.string(),
    description: z.string(),
    status: z.string(),
    role: z.string(),
    year: z.string(),
    stack: z.array(z.string()),
    outcome: z.string().optional(),
    award: z.string().optional(),
    galleryLayout: z.enum(['pair', 'grid', 'screens']).default('pair'),
    galleryTitle: z.string().optional(),
    galleryIntro: z.string().optional(),
    gallery: z.array(z.object({ src: z.string(), alt: z.string(), caption: z.string().optional(), kind: z.enum(['input', 'output']).optional() })).optional(),
  }),
});

export const collections = { projects };
