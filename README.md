# Eduard Smilyi — Portfolio

Personal portfolio of Eduard Smilyi (Technical Lead, Senior Unity & C# .NET Developer): a static Astro site on GitHub Pages — **https://eduardsmilyi.github.io/** (the repo root is the site).

## Stack

- Astro 7, `output: 'static'` — plain HTML, no server, no UI framework, no extra dependencies.
- Node 24 (`.nvmrc`; `engines` in `package.json` requires >= 22.23.4), npm.
- Zero client JS by default; the only scripts are the project filter (`src/components/ProjectFilter.astro`) and the click-to-play video (`src/components/VideoEmbed.astro`).
- Content collections with typed schemas (`src/content.config.ts`).
- Astro image optimization (webp) and Astro Fonts API — Poppins and Inter are downloaded and self-hosted at build time (`astro.config.mjs`).

## Commands

| Command | Description |
| --- | --- |
| `npm ci` | Install dependencies |
| `npm run dev` | Dev server with hot reload |
| `npm run build` | Production build → `dist/` |
| `npm run preview` | Serve the built site locally |

## Project structure

```
src/
├── pages/
│   ├── index.astro              # home: about, projects, links
│   ├── 404.astro
│   └── projects/[slug].astro    # one page per project
├── layouts/BaseLayout.astro     # head, header, footer
├── components/                  # ProjectCard, ProjectFilter, TagList, VideoEmbed, Icon
├── lib/projects.ts              # helpers: FACETS, slugify, projectUrl, facetUrl, youtubeId
├── content.config.ts            # schemas for the `projects` and `profile` collections
├── content/projects/            # <slug>/ folders — one per project (index.md + images)
├── data/                        # profile.json, site.json
├── styles/global.css            # design tokens and shared classes
└── assets/                      # logo.webp, avatar.webp
public/                          # favicon.png, apple-touch-icon.png, og.png, .nojekyll (copied as-is)
```

## Adding, editing or removing a project

Each project is one folder `src/content/projects/<slug>/` with an `index.md` (front matter + the "What I did" markdown) and its images. The folder list is read at build time, so adding a folder adds a project and deleting it removes it — there is no index file to update.

Complete example — copy the shape of `src/content/projects/hexagonium/index.md`:

```yaml
---
title: "Hexagonium"
tagline: "MMO strategy with turn-based and real-time elements"
summary: "Maintained and improved the architecture, logic and physics of a mobile MMO strategy; built features and mini-games and mentored the team."
role: "Senior C# Unity Developer"
order: 60
company: "Program-Ace"
period: "Sep 2019 – Dec 2021"
platforms: ["Mobile"]
technologies: ["Unity"]
languages: ["C#"]
cover: ./cover.webp
coverAlt: "Hexagonal strategy map with a castle and villages"
video: "https://www.youtube.com/watch?v=Nh4eq2BGK_Q"
links:
  - label: "Game page"
    url: "https://game-ace.com/game-portfolio/hexagon/"
gallery:
  - src: ./01.webp
    alt: "Main menu with the adviser character"
  - src: ./02.webp
    alt: "Fortified hex tile with a glowing tower"
---
```

| Field | Required | Meaning |
| --- | --- | --- |
| `title`, `tagline`, `role` | yes | Name, one-line pitch, your role |
| `summary` | yes | Short role + work description, shown on cards |
| `order` | no, default `1000` | Sorts the project list, lower numbers first |
| `company`, `period` | no | Employer and dates, shown on the project page |
| `platforms`, `technologies`, `languages` | no, default `[]` | Tag lists |
| `cover`, `coverAlt` | yes | Cover image (path relative to the folder) and its alt text |
| `video` | no | YouTube URL, rendered as a click-to-play video on the project page |
| `links` | no, default `[]` | `{ label, url }` pairs |
| `gallery` | no, default `[]` | `{ src, alt }` image pairs |

- Tags (`platforms`, `technologies`, `languages`) automatically appear on cards, on project pages and in the filter — no other file needs editing.
- Images are relative paths inside the project folder, use webp, at most ~1600 px wide; every image needs alt text (`coverAlt`, `gallery[].alt`).

## Editing the profile, links and texts

- `src/data/profile.json` — name, headline, quote, summary paragraphs, avatar, highlights and contact links.
- `src/data/site.json` — site name, SEO/OG metadata, navigation, YouTube embed bases and every UI string (`ui.*`). Components contain no hardcoded user-facing text.

## Design

Design tokens (colors, fonts, radii, layout) live in `src/styles/global.css`. The dark teal + cyan theme is the default; a light theme is applied automatically via `prefers-color-scheme`.

## Deployment

`.github/workflows/deploy.yml` builds and deploys to GitHub Pages on every push to `main`. Repo Settings → Pages → Source must be **GitHub Actions**. Work happens on the `dev` branch; merge into `main` through a pull request. `dist/` is never committed.

## Content sources

Project and profile text comes from the portfolio deck and the CV (Google Docs). `content-source/` holds hi-res originals for local use only — it is gitignored and never shipped. Keep private data out of the repo: no phone number.
