import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { categorySlugs } from './config/categories';

// One JSON file per image, sitting next to the image file itself:
//   src/content/images/<category>/<name>.json  +  <name>.jpg|jpeg|png|webp
const images = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/images' }),
  schema: ({ image }) =>
    z.object({
      title: z.string().min(3),
      description: z.string().min(10),
      category: z.enum(categorySlugs),
      keywords: z.array(z.string()).min(1),
      image: image(),
      // Accessible alt text. Falls back to the title + description.
      alt: z.string().optional(),
      // AI disclosure (leave true for every generated image).
      aiGenerated: z.boolean().default(true),
      // Optional: the generator used for this image, e.g. "Midjourney v7".
      aiTool: z.string().optional(),
      // Show on the homepage "Selected work" grid.
      featured: z.boolean().default(false),
      // Marks a layout-preview placeholder. Placeholders are labelled on the
      // site, set to noindex, and are never listed in the sitemap.
      placeholder: z.boolean().default(false),
      // ISO date (YYYY-MM-DD). Newest first.
      date: z.coerce.date().optional(),
    }),
});

export const collections = { images };
