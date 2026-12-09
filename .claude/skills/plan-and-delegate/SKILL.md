---
name: plan-and-delegate
description: Run a complex portfolio task end to end. The current model plans, designs and reviews; the local LLM (/local-agent) does the high-effort, low-expertise work (searching, reading, coding from a spec, configs, boilerplate, content conversion). Use for any multi-file feature, section, refactor or setup task in this repo.
user-invocable: true
---

# Plan with Claude, implement with local-agent

Task: `$ARGUMENTS`. Follow `CLAUDE.md` rules throughout. Use the `local-agent` skill for every delegation; its flags, brief and cleanup rules apply.

## 1. Understand (you)
Restate the goal and "done" in 2-3 lines. If a decision is truly the user's (design direction, content choice), ask once; otherwise pick a default and say so. Offload broad search or reading to a read-only local worker, not your own context.

## 2. Plan (you, never delegated)
Decide architecture, data shape, component boundaries, copy and acceptance criteria. Split into small tasks and write the plan as a table:

| # | Task | Files | Owner | Depends on |
|---|------|-------|-------|------------|

Owner rule:
- **Local:** searching/reading/summarizing, boilerplate, `.astro`/CSS/JS written from an exact spec, CV text to `src/data/*.json`, repetitive per-project pieces, image/asset scripts, config files, README, lint/format fixes, a11y sweeps.
- **You:** architecture, design/UX choices, copywriting and curation, security, git, `npm install`/build/preview (local workers get no shell), final review, anything that failed twice.

Show the plan briefly, then proceed unless the user must decide something.

## 3. Brief (you)
One scratchpad file per task, referenced by full long path. Include: goal and done criteria; exact files in scope; "do not touch" list (`package.json`, lockfile, `CLAUDE.md`, `.git`, other tasks' files); exact specs/snippets, not vague intent; relevant `CLAUDE.md` rules (Astro 7 static, no extra deps, relative-friendly paths, a11y); end with "reply with files changed and anything unsure".

## 4. Dispatch (local-agent)
- Read-only tasks: investigation flags. Edit tasks: edit flags with the named files only. No shell/git for workers.
- Run independent tasks in parallel only if their file sets are disjoint; otherwise sequentially.
- Run in the background; do planning/review work meanwhile.

## 5. Review (you, every task)
- `git status` and `git diff`: nothing outside the brief, no invented facts (check content against the CV/portfolio sources).
- `npm run build` must pass; for UI, `npm run preview` and look at it at 375/768/1280 px.
- Fix small issues yourself. If a worker fails the same task twice, take it back.

## 6. Report
Summarize what changed, what was verified, and what was not. Do not commit, push or deploy unless the user asks. Stop any attached worker sessions you started.
