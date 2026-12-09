// The twelve portfolio categories. `slug` is the value used in image metadata
// and in URLs, so change it with care. Title/blurb are free to edit.
export const categories = [
  { slug: 'product-photography', title: 'Product Photography', blurb: 'Clean, commercial product imagery for catalogues, ads and storefronts.' },
  { slug: 'food-beverage', title: 'Food & Beverage', blurb: 'Appetising food, drink and ingredient scenes for menus and editorial.' },
  { slug: 'interior-design', title: 'Interior Design', blurb: 'Considered interiors and living spaces in natural light.' },
  { slug: 'architecture', title: 'Architecture', blurb: 'Built environments, façades and structural detail.' },
  { slug: 'nature-landscapes', title: 'Nature & Landscapes', blurb: 'Open vistas, botanical detail and natural atmosphere.' },
  { slug: 'business-corporate', title: 'Business & Corporate', blurb: 'Workplace, teamwork and professional-services imagery.' },
  { slug: 'lifestyle-people', title: 'Lifestyle & People', blurb: 'Everyday moments and people in real-feeling settings.' },
  { slug: 'technology-innovation', title: 'Technology & Innovation', blurb: 'Digital, scientific and future-facing concepts.' },
  { slug: 'fashion-beauty', title: 'Fashion & Beauty', blurb: 'Style, textile, cosmetics and editorial portraiture.' },
  { slug: 'abstract-backgrounds', title: 'Abstract Backgrounds', blurb: 'Textures, gradients and shapes for layouts and presentations.' },
  { slug: '3d-renderings', title: '3D Renderings', blurb: 'Rendered objects, scenes and illustrative 3D concepts.' },
  { slug: 'indian-culture-lifestyle', title: 'Indian Culture & Lifestyle', blurb: 'Festivals, craft, cuisine and everyday life across India.' },
] as const;

export type CategorySlug = (typeof categories)[number]['slug'];
export const categorySlugs = categories.map((c) => c.slug) as [CategorySlug, ...CategorySlug[]];
export const categoryBySlug = (slug: string) => categories.find((c) => c.slug === slug);
