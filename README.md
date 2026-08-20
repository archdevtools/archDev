# ArchDevTools (Astro)

Community-driven directory of self-hosted alternatives and open-source tools,
for tech leads, architects, and the self-hosting community. Dark theme first,
purple → cyan gradient accents, built with Astro + Tailwind.

## What's in here so far

```
src/content/tools/        26 tools across 10 categories (content collection)
src/content/best-tools/   6 deep-dive reviews with ratings
src/content/blog/         empty — add posts here as .md files
src/pages/                index, tools/, best-tools/ (blog/community/about/
                           newsletter/donate pages not yet built)
```

## 1. Install and run locally

Requires Node.js 18+.

```bash
npm install
npm run dev
```

Open `http://localhost:4321`.

## 2. Add content

**A tool:** copy any file in `src/content/tools/` and edit the frontmatter —
`selfHosted`, `openSource`, `categories`, `pricing`, etc. are all validated
against the schema in `src/content/config.ts`, so a typo in a required field
will fail the build with a clear error rather than silently breaking.

**A best-tools review:** copy any file in `src/content/best-tools/`. The
`tool` field is matched against the tools directory by slugifying the name —
keep it consistent with the tool's `title` so the "back to tool" link resolves.

**A blog post:** create a `.md` file in `src/content/blog/` with `title`,
`description`, `date`, `tags`. The blog index/detail pages aren't built yet —
see "Still to build" below.

## 3. Build and deploy

```bash
npm run build      # outputs to dist/
npm run preview    # serve the production build locally
```

Push to `main` and the included `.github/workflows/deploy.yml` builds with
the official `withastro/action` and deploys to GitHub Pages automatically.
In the repo: **Settings → Pages → Source → GitHub Actions**.

`public/CNAME` is already set to `archdevtools.dev`. Point your domain at
GitHub Pages the same way as any GitHub Pages custom domain — four A records
(`185.199.108.153` / `.109.153` / `.110.153` / `.111.153`) plus a `www` CNAME
to `<username>.github.io`, set in Namecheap's Advanced DNS tab.

## Still to build

Per the site's context doc, not yet implemented:
- `/blog/` index + post pages (layout exists at `src/layouts/BlogLayout.astro`, pages don't)
- `/community/` page
- `/about/` page
- `/newsletter/` page
- `/donate/` page
- Individual tool logos (currently text-only cards)

## Design tokens

Everything visual is Tailwind config + `src/styles/global.css`. Colors,
fonts, and the gradient are defined once in `tailwind.config.mjs` — change
them there rather than hunting through components.
