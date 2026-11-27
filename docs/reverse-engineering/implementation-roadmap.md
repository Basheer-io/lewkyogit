# Implementation roadmap (recommended, based on partial evidence)

1. Stabilize Stage B (npm run check/build, browser tests).
2. Full REA + Playwright investigation; replace these docs.
3. More README templates as structured config (reuse buildReadme); template-by-URL query param.
4. Portfolio preview from the same ProfileData.
5. GitHub OAuth + explicit "open PR" publish (needs GITHUB_CLIENT_ID/SECRET).
6. Optional later: live stat-card image endpoint, community gallery, marketplace (needs DB/payments), AI features (needs provider).
Dependencies: 5 depends on OAuth; 6 depends on accounts and persistence.
