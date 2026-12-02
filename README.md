# kjellv.com

Kjell Vandevyvere's personal site: writing, speaking, selected work and a /now page. Built with Astro 7 and Tailwind CSS as a fully static site, and deployed to GitHub Pages by GitHub Actions on every push to `main`.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # static output in dist/
npm run preview    # serve the built dist/ locally
```

Node 22 matches the deploy workflow.

## How it deploys

`.github/workflows/deploy.yml` builds the site and publishes `dist/` to GitHub Pages on every push to `main`, and can also be started by hand from the Actions tab. Deploys queue rather than cancel each other, so a push that lands mid-deploy still gets published.

`public/CNAME` holds the custom domain (`kjellv.com`). It ships inside `dist/` on every build, which keeps the domain bound to the Pages site. Don't remove it.

The `legacy/apache/` folder keeps the old `.htaccess` from the WordPress years for reference. GitHub Pages ignores it.

## URLs and redirects

- **Trailing slashes everywhere.** `trailingSlash: 'always'` in `astro.config.mjs` matches how GitHub Pages serves directory pages, so canonicals, the sitemap and internal links all name the URL that answers 200. Link to `/blog/some-post/`, not `/blog/some-post`.
- **Redirects live in `astro.config.mjs`** under `redirects`: the old WordPress post URLs, `/fractional-marketing` → `/services/`, and `/vibe-coding` → `vibing.kjellv.com`. Astro writes a static redirect page for each one. This is the only place old URLs are mapped.
- **Case study pages** (`/work/<slug>/`) are kept out of the sitemap on purpose. `/work/` itself stays in.

## Content

### Blog posts

Markdown files in `src/content/blog/`. Files that start with `_` are ignored. The schema is in `src/content.config.ts`:

```yaml
---
title: "Sentence case title"
meta_description: "Up to 160 characters"
category: Marketing          # Marketing | Writing | Personal | AI
status: published            # draft | published (default: draft)
published_at: 2026-12-02
primary_keyword: "main search term"   # optional
leaf_id: 8                   # optional, only for posts from the blog pipeline
source: topthreeguide        # optional, where a migrated post first appeared:
                             # topthreeguide | thecopygalaxy | coffeeandpens
original_url: "https://..."  # optional, with source
---
```

The URL is the file name: `src/content/blog/my-post.md` renders at `/blog/my-post/`. Images for a post go in `public/blog/<slug>/`.

### Case studies

The card data for `/work/` lives in `src/data/cases.ts`. Full case studies are markdown files in `src/content/cases/<slug>.md`, and a card only links through once its file is published. Read `src/content/cases/_README.md` before adding one.

Drafts go in `src/content/cases/drafts/`, which is gitignored: the repo is public, so a committed draft is a published draft. Drafts render on the local dev server only.

### Other pages

`src/pages/` holds the homepage, /services, /speaking, /work, /now, /friends, /privacy and the 404 page. Shared pieces are in `src/components/` (nav, footer, client logos, contact buttons and the closing call to action) and `src/layouts/` (base, page and blog post).

## Project structure

```
src/
├── content.config.ts      ← blog and case study schemas
├── content/
│   ├── blog/              ← blog posts (markdown)
│   └── cases/             ← full case studies (drafts/ is gitignored)
├── data/
│   ├── cases.ts           ← case cards and facts for /work
│   └── categories.ts
├── components/
├── layouts/
├── pages/
└── styles/global.css
public/                    ← static files, copied as they are (CNAME, logos, images)
astro.config.mjs           ← site URL, trailing slashes, redirects, sitemap
tailwind.config.mjs        ← colours, fonts and shadows
```

## Design tokens

Defined in `tailwind.config.mjs`:

- **Accents:** `coral` `#d76262` (primary, calls to action), `saffron` `#f59e0b` (secondary), `sage` `#8a9b76` with `sage-deep` `#5a6b46` for text and filled pills.
- **Neutrals:** `bg-primary` `#f7f5f2` (page), `bg-secondary` `#e7e3de` (bands), `text-main` `#2b2b2b`, `text-secondary` `#6b6763`, `divider` `#d6d1cb`.
- **Type:** Fraunces for display headings, Inter for body text, both from Google Fonts.

The full rules for using them live in the brand vault, not in this repo.
