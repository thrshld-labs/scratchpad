# CI gates in GitHub Actions, deploys on Vercel

Pull requests must pass five parallel GitHub Actions jobs (lint, typecheck, test, Ladle build, Next build). Vercel deploys previews per PR and production from `main` via its GitHub integration; CI does not deploy.

**Considered Options:**
- Vercel-only — fewer moving parts, but no protected required checks and no place for story-render or build caching control.
- Actions-only with custom deploys — duplicates what Vercel does better and holds deploy credentials in the repo.
- Actions gates + Vercel deploys — each tool does what it is best at.

**Rationale:** Required checks make previews trustworthy. Keeping deploy outside Actions keeps credentials out of the repo and rollbacks instant.

**Consequences:**
- Branch protection on `main` requires the CI jobs; direct pushes are blocked.
- CI is path-filtered to `web/**` so docs-only changes stay cheap.
- Ladle must be invoked through `tsx` because Ladle ships TypeScript entrypoints that Node 26 refuses to strip inside `node_modules`.
