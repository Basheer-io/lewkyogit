# Foldmark

Open-source GitHub profile README and portfolio generator, built with SvelteKit 2 and Svelte 5.
Independent project, not affiliated with GitHub or GitSkins. The repository is named `wreckyogit`; `Foldmark` is the working product name (`src/lib/config.ts`).

## Status
All code was written without being compiled or run. First step after cloning: `npm run check` and `npm run build`, then fix what they report.

| Feature | Route | Status |
|---|---|---|
| Landing page, username validation | `/` | written, untested |
| GitHub lookup (REST, 10-minute cache, rate-limit info) | server | written, untested |
| Pinned repos and contributions (GraphQL, needs token) | server | written, untested |
| README builder: 2 templates, toggles, copy, download | `/preview/[username]` | written, untested |
| Portfolio builder: 5 templates, editor, live preview, URL-encoded settings, JSON export | `/portfolio/[username]` | written, untested |
| Template gallery: search, category filter, live preview | `/templates` | written, untested |
| Server-side saving, accounts, publishing, deployment | none | not built |
| Community submissions, paid marketplace, pricing | none | not built |

## Requirements
Node.js 20+. Uses `@sveltejs/adapter-node`, so it needs a Node server and cannot be hosted on GitHub Pages.

## Develop
```bash
npm install
cp .env.example .env
npm run dev
```

## Check and build
```bash
npm run check
npm run build
node build        # production start
```
Commit `package-lock.json` after the first `npm install`; CI uses `npm ci`.

## Environment
| Variable | Required | Purpose |
|---|---|---|
| `GITHUB_TOKEN` | no | Higher rate limit; enables pinned repos and contribution counts. Server-only. |

## Behaviour notes
- GitHub data is cached in memory for 10 minutes, per process.
- Repositories are capped at five pages (500); partial results are flagged.
- 403 and 429 from GitHub are never retried; the reset time is shown.
- Language figures count non-fork repos by primary language, not lines of code.
- Portfolio settings live in the URL. Nothing is stored on a server.
- Fonts are system fonts only. Proprietary fonts are not included.

## Layout
```
src/
  app.html  app.d.ts  app.css
  lib/
    config.ts  types.ts  username.ts  readme.ts  templates.ts  portfolio.ts
    server/github.ts
    components/templates/{Minimal,Terminal,Retro,Editorial,Experimental}.svelte
    components/widgets/{Stats,Languages,Badges,RepoCard,Socials}.svelte
  routes/
    +layout.svelte  +page.svelte
    preview/[username]/
    portfolio/[username]/
    templates/
docs/   reverse-engineering (draft, one page of evidence), product, architecture, development
```

## License
MIT. See [LICENSE](LICENSE).
"# lewkyogit" 
