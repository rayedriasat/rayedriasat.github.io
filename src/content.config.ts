import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      category: z.string(),
      summary: z.string(),
      order: z.number(),
      year: z.coerce.string(),
      context: z.string(),
      // Who built it: keeps individual, team and upstream work separate.
      team: z.string(),
      role: z.string(),
      problem: z.string(),
      evidence: z
        .array(z.object({ value: z.string(), label: z.string() }))
        .default([]),
      evidenceNote: z.string().optional(),
      stack: z.array(z.string()),
      repo: z.url(),
      demo: z.url().optional(),
      credit: z.string().optional(),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      diagram: z.enum(['scholarmate']).optional(),
      detailPage: z.boolean().default(false),
    }),
});

export const collections = { projects };
