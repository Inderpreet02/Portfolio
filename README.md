# Inderpreet Singh — Portfolio

Personal site of **Inderpreet Singh**, Software Development Engineer at Bajaj Finserv Health (Pune, India). 3.6+ years building customer-facing web products with Next.js, React, Node.js, NestJS, TypeScript and SQL, with a focus on web performance and SEO.

- GitHub: [Inderpreet02](https://github.com/Inderpreet02)
- LinkedIn: [inderpreet-singh-in](https://www.linkedin.com/in/inderpreet-singh-in)
- Email: [inder192002@gmail.com](mailto:inder192002@gmail.com)

## Stack

- [Astro](https://astro.build) — static site, zero client JavaScript by default
- MDX content collections with type-checked frontmatter
- Tailwind CSS v4 + `@tailwindcss/typography`
- Geist / Geist Mono (self-hosted via Fontsource)
- Dark theme, amber accent

## Project structure

```text
src/
├── content/
│   ├── projects/        # Project case studies (.mdx); filename = URL slug
│   └── blog/            # Blog posts (.md/.mdx); Blog link appears after the first post
├── content.config.ts    # Collection schemas (frontmatter validation)
├── data/resume.ts       # Experience, skills, education for /resume
├── site.ts              # Name, role, intro, social links
├── lib/content.ts       # Collection queries (drafts hidden in production)
├── components/          # Header, Footer, ProjectCard, StackList, SocialLinks
├── layouts/Base.astro   # HTML shell, meta tags, fonts
├── pages/               # Routes: /, /projects, /projects/[slug], /resume
└── styles/global.css    # Theme tokens and base styles
public/
└── resume.pdf           # Download button on /resume shows when this file exists
```

## Content

**Add a project:** create `src/content/projects/<slug>.mdx`:

```yaml
---
title: Project name
summary: One-sentence description.
date: 2026-12-09
role: Solo — design, build, tooling
stack: [Next.js, TypeScript]
repo: https://github.com/Inderpreet02/<repo>   # optional
live: https://example.com                     # optional
cover: ./<slug>/cover.png                     # optional, relative to the file
coverAlt: Description of the cover            # recommended with cover
featured: true                                # show on the home page
draft: false                                  # drafts appear in dev only
---
```

**Update the resume:** edit `src/data/resume.ts` and replace `public/resume.pdf`.

## Commands

| Command           | Action                                      |
| :---------------- | :------------------------------------------ |
| `npm install`     | Install dependencies                        |
| `npm run dev`     | Dev server at `localhost:4321`              |
| `npm run check`   | Type-check `.astro` and `.ts` files         |
| `npm run build`   | Build the static site to `./dist/`          |
| `npm run preview` | Serve the production build locally          |

## Deployment

Static output; deploys to Vercel with zero configuration. Push to GitHub and import the repository in Vercel.
