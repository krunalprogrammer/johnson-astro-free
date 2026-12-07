import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const work = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/work' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      order: z.number(),
      summary: z.string(),
      category: z.string(),
      role: z.string(),
      year: z.string(),
      accent: z.string().default('#d6f0ff'),
      liveUrl: z.string().default('https://example.com'),
      thumbnail: image(),
      mainImage: image(),
      overview: z.string(),
      problem: z.string(),
      solution: z.string(),
      dividerImages: z.array(image()).length(2),
      problemImages: z.array(image()),
      solutionImages: z.array(image()),
    }),
});

export const collections = { work };
