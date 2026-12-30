# sebastiancoding.com

Personal blog in English and Spanish, built with [Astro](https://astro.build) and deployed on Netlify.

## Commands

Needs Node 24 (see `.nvmrc`) and pnpm.

| Command        | Action                                  |
|:---------------|:----------------------------------------|
| `pnpm install` | Install dependencies                    |
| `pnpm dev`     | Start the dev server at `localhost:4321`|
| `pnpm build`   | Type-check and build into `dist/`       |
| `pnpm preview` | Serve the build locally                 |

## Writing a post

Add a Markdown file to `src/content/blog/` (English) or `src/content/blog/es/` (Spanish).
The file name becomes the URL.

```yaml
---
title: 'Title'
description: 'One or two sentences, used by search engines and share cards'
pubDate: 2026-12-30
heroImage: '../../assets/posts/image.jpg' # optional; add one more ../ for Spanish posts
category: 'decode-spot' # decode-spot | act-of-breathing | distopica
type: 'post' # post | poem
translationKey: 'same-key-in-both-languages' # only if translated
---
```

Share images, sitemap entries and RSS items are generated from this.

## Where things live

- `src/i18n/ui.ts`: interface text and section descriptions
- `src/i18n/routes.ts`: URLs of pages that exist in both languages
- `src/consts.ts`: social links and analytics ID
- `src/pages/about.astro`, `src/pages/es/sobre-mi.astro`: bio
