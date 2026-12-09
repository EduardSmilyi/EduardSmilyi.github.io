import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * One folder per project: src/content/projects/<slug>/index.md (+ its images).
 * The folder list is read at build time, so adding or removing a folder adds or removes a project.
 */
const projects = defineCollection({
  loader: glob({
    pattern: '*/index.md',
    base: './src/content/projects',
    generateId: ({ entry }) => entry.split('/')[0],
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      tagline: z.string(),
      /** Short role + work description shown on the project card. */
      summary: z.string(),
      role: z.string(),
      /** Lower numbers come first. */
      order: z.number().default(1000),
      company: z.string().optional(),
      period: z.string().optional(),
      platforms: z.array(z.string()).default([]),
      technologies: z.array(z.string()).default([]),
      languages: z.array(z.string()).default([]),
      cover: image(),
      coverAlt: z.string(),
      /** YouTube URL; shown as a click-to-play video on the project page. */
      video: z.url().optional(),
      links: z.array(z.object({ label: z.string(), url: z.url() })).default([]),
      gallery: z.array(z.object({ src: image(), alt: z.string() })).default([]),
    }),
});

/** Profile shown on the main page: src/data/profile.json. */
const profile = defineCollection({
  loader: file('src/data/profile.json'),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      headline: z.string(),
      quote: z.string(),
      summary: z.array(z.string()),
      avatar: image(),
      avatarAlt: z.string(),
      highlights: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
      links: z.array(
        z.object({
          label: z.string(),
          url: z.string(),
          icon: z.enum(['linkedin', 'youtube', 'github', 'mail', 'file']),
        }),
      ),
    }),
});

export const collections = { projects, profile };
