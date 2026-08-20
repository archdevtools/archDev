import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    author: z.string().default('Ashish'),
    tags: z.array(z.string()).default([]),
    categories: z.array(z.string()).default([]),
    featured: z.boolean().default(false)
  })
});

const tools = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    url: z.string().url(),
    github: z.string().url().optional(),
    license: z.string().default('N/A'),
    tags: z.array(z.string()).default([]),
    categories: z.array(z.string()),
    selfHosted: z.boolean(),
    openSource: z.boolean(),
    pricing: z.string().optional(),
    alternatives: z.array(z.string()).default([]),
    affiliateUrl: z.string().url().optional()
  })
});

const bestTools = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    tool: z.string(),
    date: z.coerce.date(),
    rating: z.number().min(1).max(5),
    recommendations: z.array(z.string()).default([])
  })
});

export const collections = { blog, tools, 'best-tools': bestTools };
