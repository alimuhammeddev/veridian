# Veridian — Environmental Consultancy Website

A multi-page marketing website for **Veridian**, a fictional environmental consultancy, built as a portfolio piece.

**Stack:** Next.js 16 (App Router, Cache Components) · React 19 · TypeScript · Tailwind CSS v4 · Framer Motion · Lucide React · pnpm

## Getting started

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm build && pnpm start
pnpm lint
```

Set `NEXT_PUBLIC_SITE_URL` in production so canonical URLs, Open Graph tags, the sitemap and robots.txt point at the real domain.

## Structure

```
app/
  page.tsx                  Homepage
  about/ services/ projects/ insights/ contact/
  services/[slug]/          Dynamic service pages
  projects/[slug]/          Dynamic case-study pages
  insights/[slug]/          Dynamic article pages
  sitemap.ts robots.ts not-found.tsx template.tsx icon.svg
components/
  home/                     Homepage sections
  layout/                   Header, Footer, NewsletterForm
  motion/                   Reveal, Parallax, Counter, MotionProvider
  projects/ insights/ contact/   Interactive client components
  cards/ sections/ ui/      Reusable building blocks
lib/
  data/                     services, projects, articles, team
  images.ts                 Curated Unsplash photography by role
  site.ts                   Navigation, contact, approach, values, metrics
  types.ts                  Content models
  image-loader.ts           Unsplash CDN loader for next/image
  validation.ts             Contact and newsletter validation
```

## Content and CMS readiness

All content lives in typed local data files in `lib/data`. Pages only use the `get*` accessor functions, so you can move to Sanity, Contentful or another headless CMS by changing those functions to fetch from the CMS (for example, with `"use cache"`). The types in `lib/types.ts` mirror typical CMS document schemas.

## Notes

- **Fictional content:** the case studies, team profiles, impact metrics and contact details are illustrative sample content, and the site labels them that way.
- **Forms:** the contact and newsletter forms run full client-side validation. No backend is configured, so nothing is sent or stored. After a valid enquiry, the contact form says so and offers a pre-filled `mailto:` link instead. To deliver real submissions, connect a Server Action or a form service.
- **Images:** photography comes from Unsplash and is served through Unsplash's image CDN by a custom `next/image` loader.
- **Motion:** every animation respects `prefers-reduced-motion`.
