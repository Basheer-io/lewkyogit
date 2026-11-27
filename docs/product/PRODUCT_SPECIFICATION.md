# Product specification (draft)

Evidence base: GitSkins landing page text only (see docs/reverse-engineering/). Items tagged **[V]** are claims seen on that page, not tested behaviour. Items tagged **[P]** are proposed product decisions.

## Vision [P]
Turn a public GitHub username into a polished profile README and, later, a portfolio, with real data, live preview and explicit one-click publishing. Open source, self-hostable.

## Target users [P]
Developers (students, job seekers, open-source maintainers) who want a better GitHub profile without hand-writing Markdown.

## Feature inventory
| Feature | Source | Status in our app |
|---|---|---|
| Username lookup and preview, no sign-in | [V] | Stage B (untested) |
| README templates, switchable, real numbers | [V] (54 claimed) | 2 templates, Stage B |
| Portfolio templates and preview | [V] (15 claimed) | not started |
| Publish README as PR on profile repo | [V] | not started, needs OAuth |
| Publish portfolio to a link | [V] | not started, hosting model unknown |
| Live stat cards | [V] | not started |
| Community templates, likes, credit | [V] | not started, needs DB + auth |
| Marketplace (paid templates) | [V] | not started, needs payments |
| Pricing: Free / Pro / Annual / one-time README | [V] | not started |
| AI README agent | [V] | not started, provider unknown |
| Wrapped, avatar, visualizer, daily card, extension | route names only | not investigated |
| Template search, ⌘K | [V] | not started [P] low |

## User journeys
1. [V] Enter username, preview, pick template, copy or download Markdown.
2. [V] Sign in with GitHub, publish as pull request, approve on GitHub.
3. [P] Choose template via URL parameter and share the link.

## Functional requirements
- FR1 Validate username by GitHub rules; clear error text.
- FR2 Fetch profile and up to 500 repos server-side; flag partial data.
- FR3 Render same data in multiple template configs; toggles update output live.
- FR4 Copy and download Markdown.
- FR5 Publishing only after explicit user action and GitHub sign-in.
- FR6 Show rate-limit reset time; never retry 403/429.

## Non-functional requirements
Accessibility (keyboard, focus, 44px targets, reduced motion); responsive 375 to 1440px; no secrets in browser code; works without GITHUB_TOKEN; Node server via adapter-node; per-process 10-minute cache.

## MVP scope [P]
Stage B hardened + 4 to 6 README templates as config + template URL param + docs. Excludes portfolio, marketplace, payments, AI.

## Priorities [P]
P0 stabilize Stage B. P1 more templates. P2 portfolio preview. P3 OAuth + PR publishing. P4 stat-card endpoint. P5 community. P6 marketplace/pricing/AI.

## Dependencies
P3 needs a GitHub OAuth app. P5 needs accounts + database. P6 needs payments + provider choice.

## Acceptance criteria (MVP)
- `npm run check` and `npm run build` pass.
- Valid, invalid and nonexistent usernames each show the right state.
- Every template and toggle changes the Markdown; copy and download produce the same text.
- App runs with no GITHUB_TOKEN; rate-limit error shows reset time.
- Keyboard-only use works at 375px and 1440px.
