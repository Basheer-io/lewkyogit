# Architecture (proposed)

**Stack:** SvelteKit 2, Svelte 5 runes, TypeScript, Vite, adapter-node, plain CSS variables.

## Frontend
`src/routes/` pages; `src/lib/components/` shared pieces; `src/lib/readme.ts` template-to-Markdown; templates as structured config objects, not duplicated markup.

## Server
`src/lib/server/github.ts`: fetch with optional `GITHUB_TOKEN` via `$env/dynamic/private`; 10-minute in-memory Map cache; max 5 repo pages; partial flag; no retry on 403/429; typed failure kinds.

## Data flow
Browser → `/preview/[username]` load (server) → GitHub REST → normalized `ProfileData` → page → `buildReadme(data, options)` → Markdown.

## Security boundaries
Tokens and OAuth secrets only in server modules. Publishing runs server-side on an explicit POST by a signed-in user. Validate usernames before any request. No credentials in logs or docs.

## Database needs [P]
None today. Later: users/sessions (OAuth), saved drafts, community templates and likes, marketplace listings and orders. Pick SQLite or Postgres only when a phase needs it.

## Deployment
`npm run build` then `node build` on a Node host. Not static hosting. Cache is per process, so multiple instances do not share it.

## Unknown
How GitSkins implements any of this is UNKNOWN; this design is ours.
