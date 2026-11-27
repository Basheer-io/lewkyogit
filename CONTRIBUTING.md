# Contributing

Thanks for helping out.

## Setup
```bash
npm install
cp .env.example .env   # GITHUB_TOKEN is optional
npm run dev
```

## Before opening a PR
```bash
npm run check
npm run build
```

## Rules
- Stack is fixed: SvelteKit 2, Svelte 5 runes, TypeScript, plain CSS. No Tailwind, React or UI libraries.
- Keep GitHub credentials server-side (`src/lib/server/`).
- No fake features: a route or button must do something real, or not exist.
- Do not add proprietary fonts, third-party images or assets copied from other sites.
- Do not commit secrets. Use `.env.example` for new variables.
- Keep PRs small and describe what you tested (desktop and mobile).

## Reporting bugs
Use the issue templates. Include steps to reproduce, browser, and whether `GITHUB_TOKEN` was set.
