# AGENTS.md

Repo-specific guidance for AI coding agents working on the Ethereal Technologies corporate site. Keep this file concise and avoid duplicating generic web guidance covered by global plugins.

## Overview & Repo Layout

- **Git root:** `etherealtechnologies/` (the parent `corporate-site/` directory is a local wrapper folder, not the git repo).
- **Stack:** SolidJS 2.0 SSG (`solid-js`, `@solidjs/router`, `@solidjs/meta`), Vite 8, Tailwind CSS v4, `@oddbird/popover-polyfill`, and Vitest (`jsdom`).
- **Hosting & IaC:** Static build (`build/`) deployed to Google Cloud Storage (`ethereal-technologies-corporate-site`) behind a Cloudflare Worker (`ethereal-gcs-proxy`), managed with Terraform and SOPS under `terraform/` and deployed via `.github/workflows/deploy.yml`.
- **State & forms:** Static and cookie-free. Theme preference uses `localStorage` (`color-scheme`) in `src/utils/theme.ts`; `/contact` compiles a `mailto:` draft with client-side validation.

## Verification Gate

Run inside `etherealtechnologies/` before finishing code or copy changes:

```bash
pnpm run typecheck && pnpm test && pnpm run build
```

This checks strict TypeScript compilation, runs the Vitest suite (routing, theme, contact form/mailto, SEO/JSON-LD, and em-dash checks), builds client/server bundles, and runs `scripts/prerender.mjs` (`assertHtmlContract`, `/404.html`, and `sitemap.xml`).

## Global Skill Routing & Plugin Boundaries

Route generic platform work directly to global plugins instead of adding local duplicates:

- **HTML/CSS, Tailwind v4 patterns, popovers, dark mode, semantic HTML, forms:** `modern-web-guidance`
- **LCP / Core Web Vitals & live browser QA (`pnpm dev` / `pnpm preview`):** `debug-optimize-lcp` and `chrome-devtools-plugin`
- **Accessibility audits (ARIA, keyboard nav, contrast):** `a11y-debugging`
- **SolidJS 2.0, Vite 8, Tailwind v4 API docs:** `context7`
- **GCP / GCS CLI operations:** `google-cloud-developer` / `gcloud` (after `gcp-use ethereal-technologies`)

Do **not** apply or route to:

- **`firebase`, `gemini-api`, `cad`, `cookie-debugging`:** This site has no backend, no auth, no AI SDK, no CAD files, and no cookies. References to Firebase and `HttpOnly` cookies in `src/data/` and `public/llms*.txt` describe Agora and Benchfolio only.
- **`stitch`:** Keep off by default; use on-demand only for major visual redesigns.
- **`.agents/skills/`:** Keep empty unless a recurring, repo-specific multi-step runbook genuinely warrants one. Any future skill must include `Don't use for...` negative triggers in its description, a `Degrees of Freedom` block, and stay under 150 lines.

## Route, SEO & AEO Parity Contract

When adding, renaming, or removing a route or product page, update all of the following together:

1. `src/router.tsx` (`routes`)
2. `scripts/prerender.mjs` (`ROUTES` and `assertHtmlContract`)
3. `src/data/site.ts` (`NAV_LINKS`, JSON-LD graph builders & `SCHEMA_IDS`) and `src/components/SeoHead.tsx` (if meta/head fields change)
4. `public/llms.txt` and `public/llms-full.txt`
5. `src/__tests__/pages.test.tsx`
6. `README.md` (prerendered routes list)

## Copy & Brand Guardrails

- Write in UK English.
- Use zero em-dashes in site copy, metadata, `public/llms*.txt`, and docs. (Automated Vitest checks enforce this across rendered routes, data exports, and JSON-LD graphs.)
- Keep Agora and Benchfolio technical claims factual and consistent across pages, JSON-LD graphs, and `public/llms*.txt`.

## Infrastructure & Secrets Guardrails

- Switch GCP context with `gcp-use ethereal-technologies` before running `gcloud` commands.
- Decrypt `terraform/secrets.yaml` via SOPS into environment variables only. Never commit `terraform/secrets.dec.yaml` or `ethereal-technologies-key.json`.
- Always run `terraform plan` before applying changes under `terraform/` (GCS, Cloudflare DNS, and `terraform/worker.tf`).

## Degrees of Freedom

- **Low:** `scripts/prerender.mjs` HTML/JSON-LD contracts, `terraform/` and SOPS secret handling, `src/data/site.ts` canonical URLs and entity IDs, zero em-dash policy, and UK legal metadata (company/VAT numbers).
- **Medium:** SolidJS components, Tailwind v4 frosted-glass styling (`src/styles/app.css`), and Vitest specs.
- **High:** Copywriting, positioning, and visual layout exploration (use `stitch` on-demand for major redesigns).
