// ─────────────────────────────────────────────────────────────────────────────
//  EDIT THIS FILE to personalise the site. Nothing here is invented for you:
//  every value marked EDIT is a placeholder until you replace it.
// ─────────────────────────────────────────────────────────────────────────────
export const site = {
  // EDIT: the name or studio brand shown in the header, footer and metadata.
  name: 'Your Name',
  // EDIT: short professional descriptor.
  tagline: 'AI-generated stock photography',

  // Hero copy (written generically, contains no claims about you).
  hero: {
    eyebrow: 'Original AI-generated imagery',
    headline: 'Stock photography, composed with intent.',
    intro:
      'A curated library of original, AI-generated images made for commercial use — across product, food, interiors, architecture, nature, business, technology and more.',
  },

  // EDIT: write your own bio. Keep to facts you can stand behind.
  about: {
    heading: 'About the creator',
    paragraphs: [
      'EDIT ME — introduce yourself in two or three sentences: who you are, what you create, and what kind of buyer your images are made for.',
      'EDIT ME — describe your process in your own words (for example the tools you use, how you art-direct and curate, and how you check images before submitting).',
    ],
    // EDIT: only list tools you actually use, e.g. ['Midjourney', 'Adobe Firefly'].
    tools: [] as string[],
    // Shown on every AI image page unless an image overrides it.
    disclosure:
      'All images in this portfolio are created with generative AI tools and are disclosed as AI-generated. They depict no real people, brands or places unless stated.',
  },

  // EDIT: contact details. Leave a field as '' to hide it.
  contact: {
    email: '',
    website: '',
    social: [
      // { label: 'Instagram', url: 'https://instagram.com/yourhandle' },
    ] as { label: string; url: string }[],
    // Where the contact section tells people to reach you.
    note: 'For licensing enquiries or custom commissions, get in touch by email.',
  },

  // Platforms where your work appears. Add real links only when they exist.
  platforms: [] as { label: string; url: string }[],

  seo: {
    // Used when a page has no image of its own. Replace public/og-default.png to change it.
    ogImage: '/og-default.png',
    locale: 'en',
  },
};
