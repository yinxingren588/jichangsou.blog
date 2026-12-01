import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const airports = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/airports' }),
  schema: z.object({
    name: z.string(),
    tagline: z.string(),
    summary: z.string(),
    score: z.number().min(0).max(10),
    scores: z.object({
      stability: z.number().min(0).max(10),
      speed: z.number().min(0).max(10),
      value: z.number().min(0).max(10),
      security: z.number().min(0).max(10),
    }),
    minPrice: z.number().nonnegative(),
    minTraffic: z.number().nonnegative(),
    pricePerGb: z.number().nonnegative(),
    lineType: z.string(),
    protocols: z.array(z.string()),
    unlocks: z.array(z.string()),
    regions: z.array(z.string()),
    categories: z.array(z.string()),
    tags: z.array(z.string()),
    couponCode: z.string().optional(),
    couponDesc: z.string().optional(),
    affiliateUrl: z.string(),
    featured: z.boolean().default(false),
    rank: z.number().int().positive(),
    updatedAt: z.coerce.date(),
    pros: z.array(z.string()),
    cons: z.array(z.string()),
    plans: z.array(
      z.object({
        name: z.string(),
        price: z.string(),
        traffic: z.string(),
        note: z.string().optional(),
      })
    ),
  }),
});

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum(['新手指南', '横评选型', '客户端教程', '网络百科', '防坑避雷']),
    tags: z.array(z.string()),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date().optional(),
    featured: z.boolean().default(false),
  }),
});

export const collections = { airports, posts };
