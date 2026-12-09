# AI Stock Portfolio

A fast, static portfolio for original AI-generated stock photography. Built with **Astro 7 + TypeScript**, deployed free on **GitHub Pages** via GitHub Actions.

## Quick start

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # outputs to dist/
```

## Make it yours (do this first)

Edit **`src/config/site.ts`**: your name/brand, bio, tools, contact email, social links and platform links. Nothing is invented — every unset value shows an "EDIT ME" note or is hidden. Replace `public/og-default.png` (or run `node scripts/make-og.mjs "Your Name"`).

## Adding images

1. Drop files into the matching folder in `src/content/images/<category>/` (JPG, JPEG, PNG or WebP; use the full-resolution original, thumbnails are generated automatically).
2. Run `npm run images:new` — it creates a `.json` metadata stub beside every image that lacks one.
3. Open each `.json` and set `title`, `description`, `keywords`, `alt`, `aiTool`, and `featured: true` for homepage picks.
4. Run `npm run images:validate` to catch TODOs, missing keywords and mismatched categories.
5. Commit and push to `main` — GitHub Actions rebuilds and deploys automatically.

Metadata example (`src/content/images/food-beverage/morning-espresso.json`):

```json
{
  "title": "Morning Espresso on Marble",
  "description": "A single espresso in a white cup on a marble counter in soft window light.",
  "category": "food-beverage",
  "keywords": ["espresso", "coffee", "marble", "morning", "cafe", "beverage"],
  "image": "./morning-espresso.jpg",
  "alt": "White espresso cup on a marble counter beside a window",
  "aiGenerated": true,
  "aiTool": "Your generator and version",
  "featured": true,
  "date": "2026-12-09"
}
```

Gallery, category pages, search, lightbox, detail pages (`/image/<name>/`), sitemap and optimised WebP thumbnails are all generated from these files. Image filenames (without extension) must be unique.

### Removing the placeholders

The 24 layout-preview tiles are labelled "Placeholder", noindexed and excluded from the sitemap. Delete them with:

```bash
npm run placeholders:clear
```

## Categories

Defined in `src/config/categories.ts` (12 included). Image folders must use the `slug`.

## Deployment (GitHub Pages)

`.github/workflows/deploy.yml` builds on every push to `main` and publishes `dist/`. The workflow sets `SITE_URL` and `BASE_PATH` automatically from the repository, so the site works at `https://<user>.github.io/<repo>/`. In the repo: **Settings → Pages → Source: GitHub Actions**.

For a custom domain later, set `SITE_URL` to the domain and `BASE_PATH` to `/` in the workflow, and add `public/CNAME`.

## Scale notes

Built for 100–200+ images. Large originals are fine; Astro resizes them at build time (the first build is the slowest). Keep the repo under GitHub's size guidance (about 1 GB; individual files under 100 MB).

## Structure

```
src/config/      site.ts (your details), categories.ts
src/content/images/<category>/   images + .json metadata
src/pages/       home, portfolio, category, image detail, about, 404
src/components/  Header, Footer, Gallery
scripts/         images:new, images:validate, placeholders, og image
```
