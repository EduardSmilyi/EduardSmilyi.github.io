# Portfolio — Eduard Smilyi

Personal web portfolio (Technical Lead / Senior Unity & C# .NET Developer), hosted on **GitHub Pages**. This repo root is the site.
- Repo: `github.com/EduardSmilyi/EduardSmilyi.github.io` (user site, public) → live at **https://eduardsmilyi.github.io/** (served from the domain root; no `/repo/` prefix).

## Sources of truth (content comes ONLY from these; never invent facts/metrics)
- Portfolio deck: https://docs.google.com/presentation/d/1yaqrhM-FyIOj7vs8buYjXvjUrMT9JfAZIXpaJe6MbhI
- CV: https://docs.google.com/document/d/1UxNO59j0AU_5kg5EjMYr0qY4mD2osit19IbkaTgaGPw
- Fetch plain text: `curl -sL "<doc-url>/export?format=txt"` (works for both; shared links).
- Content lives in `src/data/*.json` (profile, projects, experience, skills, education); pages render from it. Update data first, UI second.
- Keep private: no phone number in the repo. Public contacts only: LinkedIn `linkedin.com/in/eduard-smilyi`, GitHub `github.com/EduardSmilyi`, email from CV.

## Profile (for tone/copy)
11+ yrs, games & interactive apps (PC, mobile, AR/VR, consoles). Tech lead/mentor; architecture (ECS DOTS, Entitas, DI, MVP/MVVM), asset streaming/pipelines/tooling, CI/CD (Jenkins, TeamCity, GitLab, GitHub Actions), AI tooling (Claude Code, MCP, Ollama). Tagline: "Every project I developed and delivered with reliability, care and precision."
Projects: Echoes of the Sun, WWE Generations, Rogue Carrier (DevOps), Enklu Verse, Transfr Train, Hexagonium, Undertale 3D Remake, Iron Rage, Cloud Farm, Mars Marine (UE5, github.com/EdwardBrave/mars_marine). Each: title, platforms, one-line pitch, role, bullets with real metrics, link.
Tone: confident, concise, first-person, outcome-focused.

## Stack & constraints
- **Astro 7** static site (`output: 'static'`), Node 24 (`.nvmrc`; engines >=22.23.4), npm. Zero client JS by default; add islands/scripts only when needed. No UI framework or extra npm deps without approval.
- Commands: `npm ci` · `npm run dev` · `npm run build` (→ `dist/`) · `npm run preview`. Build must pass before any commit.
- Deploy: GitHub Actions `.github/workflows/deploy.yml` on push to `main` (withastro/action → deploy-pages). Settings → Pages → Source must be **GitHub Actions**. Never commit `dist/`.
- `public/.nojekyll` ships in the artifact; add `public/404.html` or `src/pages/404.astro`. `site` is set in `astro.config.mjs`; no `base` (root domain). Use Astro URL helpers/absolute `/` paths. Limits: 1 GB site, 100 GB/mo; publish delay up to ~10 min.
- Quality bar: responsive (mobile-first), dark/light via `prefers-color-scheme`, semantic HTML, a11y (alt text, contrast, keyboard focus), Lighthouse ≥ 95, images via `astro:assets` (webp, lazy), no layout shift, SEO/OG meta tags.
- Layout: `src/{pages,layouts,components,styles,data}`, `public/` (static files, favicon), `astro.config.mjs`.

## Git
- Work on `dev`; `main` is what Pages deploys. Merge via PR. Small, focused commits, imperative messages.
- Never commit secrets, `.env`, or the CV phone number.

## Workflow: Claude plans, `/local-agent` implements
- **Claude (this chat/model):** architecture, design decisions, content curation/copywriting, task breakdown, review of local-agent output, tricky bugs.
- **`/local-agent` (local LLM):** high-effort/low-skill work — scaffolding, boilerplate HTML/CSS, converting CV text → JSON, repetitive per-project sections, image conversion/optimization scripts, renaming/refactors, lint/format fixes, README, favicon/meta tags, accessibility sweeps.
- Delegate with a self-contained brief: exact files to touch, acceptance criteria, constraints from this file, "do not touch" list. One task per agent; no two agents on the same files.
- Always review the diff and open the page before accepting; local-agent output is unverified until checked.
- Keep tasks small enough for a local model; split anything needing cross-file design judgment and keep that part in Claude.

## Done = 
`npm run build` passes, renders locally (`npm run preview`) with no console errors, responsive at 375/768/1280px, links valid, content matches sources, committed on `dev`.
