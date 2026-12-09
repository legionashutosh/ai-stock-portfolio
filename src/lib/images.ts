import { getCollection, type CollectionEntry } from 'astro:content';
import { getImage } from 'astro:assets';
import { categories, categoryBySlug } from '../config/categories';

export type ImageEntry = CollectionEntry<'images'>;

export interface PortfolioItem {
  slug: string;
  title: string;
  description: string;
  alt: string;
  category: string;
  categoryTitle: string;
  keywords: string[];
  aiGenerated: boolean;
  aiTool?: string;
  placeholder: boolean;
  featured: boolean;
  width: number;
  height: number;
  src: ImageEntry['data']['image'];
  large: string; // URL of the large lightbox / detail rendition
  date?: Date;
}

const slugOf = (id: string) => id.split('/').pop()!.replace(/\.json$/, '');

export async function getPortfolio(): Promise<PortfolioItem[]> {
  const entries = await getCollection('images');
  const items = await Promise.all(
    entries.map(async (e) => {
      const d = e.data;
      const large = await getImage({ src: d.image, width: Math.min(1800, d.image.width), format: 'webp', quality: 82 });
      return {
        slug: slugOf(e.id),
        title: d.title,
        description: d.description,
        alt: d.alt ?? `${d.title}. ${d.description}`,
        category: d.category,
        categoryTitle: categoryBySlug(d.category)?.title ?? d.category,
        keywords: d.keywords,
        aiGenerated: d.aiGenerated,
        aiTool: d.aiTool,
        placeholder: d.placeholder,
        featured: d.featured,
        width: d.image.width,
        height: d.image.height,
        src: d.image,
        large: large.src,
        date: d.date,
      } satisfies PortfolioItem;
    }),
  );
  // Newest first; undated items sort by title for stable output.
  return items.sort((a, b) => (b.date?.getTime() ?? 0) - (a.date?.getTime() ?? 0) || a.title.localeCompare(b.title));
}

export function countsByCategory(items: PortfolioItem[]) {
  return categories.map((c) => ({ ...c, items: items.filter((i) => i.category === c.slug) }));
}

// Helper for building internal links that respect the GitHub Pages base path.
export const href = (path: string) => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}${path.startsWith('/') ? path : '/' + path}`;
};
