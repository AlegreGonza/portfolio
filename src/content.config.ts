import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/projects', generateId: ({ entry }) => entry.replace(/\.mdx$/, '') }),
  schema:
    z.object({
      title: z.string(),
      slug: z.string(),
      locale: z.enum(['en', 'es']),
      tagline: z.string().max(70),
      description: z.string().min(140).max(160),
      stackTag: z.string(),
      period: z.string(),
      role: z.string(),
      context: z.enum(['personal', 'professional', 'academic']),
      stack: z.array(z.string()).min(1),
      repoUrl: z.url().nullable(),
      demoUrl: z.url().nullable(),
      order: z.number().int(),
      featured: z.boolean(),
    }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/blog', generateId: ({ entry }) => entry.replace(/\.mdx$/, '') }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    locale: z.enum(['en', 'es']),
    description: z.string().min(50).max(160),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects, blog };
