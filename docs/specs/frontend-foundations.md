## Problem Statement

Frontend technology decisions are settled (Next.js + React + shadcn/ui + Tailwind + design tokens) and a design pack exists, but there is nothing runnable. Journey thinking for organisers, venue operators, and backers needs a live, deployable UI in a real browser before any backend work starts. Without it, design stays in Figma/HTML and assumptions about the journeys go untested.

## Solution

A fixture-backed Next.js application in the `scratchpad` repo (`web/`), gated by CI and deployed continuously to Vercel (preview per PR, production on main). The app renders the design pack's visual language as a token system plus reusable primitives, driven by fixture data behind a single adapter seam, so journeys can be clicked through before an engine exists. When the engine lands, fixtures are swapped for real REST calls at that seam with no UI rewrites.

## User Stories

1. As the founder, I want a preview URL for every PR, so that I can review the UI on my phone without running anything locally.
2. As the founder, I want production to deploy automatically from main, so that the latest reviewed UI is always shippable.
3. As the founder, I want the design pack's palette and typography expressed as semantic tokens in code, so that what I designed and what I see match.
4. As the founder, I want pledge-lifecycle status to have its own tokens, so that pending/confirmed/cancelled states are visually consistent everywhere.
5. As the founder, I want a reusable threshold meter, so that campaign progress is legible at a glance in every context.
6. As the founder, I want a doorway component as the product's recurring visual motif, so that the pledge mechanic has a consistent identity.
7. As the founder, I want a `/design` gallery of every primitive in every state, so that I can compare variants without a Storybook workflow.
8. As the founder, I want Ladle stories for each primitive, so that components can be developed in isolation.
9. As the founder, I want fixture data shaped like the real domain (events, pledges, proposals, venues, members), so that screens look and behave like the eventual product.
10. As the founder, I want a single API adapter boundary, so that swapping fixtures for real HTTP later touches one module, not every component.
11. As the founder, I want a fake dev session, so that authenticated-looking screens work in previews without real identity infrastructure.
12. As the founder, I want CI to block merges on lint, typecheck, tests, story rendering, and build failures, so that previews are always trustworthy.
13. As the founder, I want CI to cancel superseded runs and cache dependencies, so that feedback stays fast as the UI grows.
14. As the founder, I want docs-only changes to skip heavy CI, so that non-code commits are cheap.
15. As the founder, I want commit history to follow a predictable convention, so that history stays readable without tooling hooks.
16. As the founder, I want branch protection on main, so that nothing lands unverified.
17. As a future implementer, I want the app's structure and decisions written down (ADRs, README), so that the engine integration starts from known ground.
18. As a future implementer, I want the adapter interfaces typed against domain vocabulary, so that the REST implementation is contract-driven.
19. As a future implementer, I want no real secrets or environment dependencies in the build, so that clones and CI work out of the box.
20. As a reviewer, I want the app limited to shell + primitives (no journey pages yet), so that journey design remains an explicit next step rather than accidental product.

## Implementation Decisions

- **Repo layout**: app lives at `web/` in `scratchpad`; single package, no pnpm workspace (YAGNI). Room reserved for an engine module later.
- **Framework**: latest stable Next.js, App Router, TypeScript strict mode, `src/` directory, Tailwind v4 (CSS-first `@theme`), ESLint flat config.
- **Toolchain**: Node 26.15.1, pnpm 12, pinned via `packageManager`/`engines`; same versions in CI.
- **Components**: shadcn/ui initialized via CLI; base primitives Button, Input, Label, Card, Badge, Separator. Custom primitives: `StatusBadge` (pledge lifecycle), `ThresholdMeter` (pledged vs threshold, brass/teal), `Doorway` (simplified SVG placeholder).
- **Tokens**: design pack palette (ink `#171512`, panel `#211E19`, parchment `#EFE7D8`, brass `#E3A24C`, teal `#6E9B8B`) and fonts (Fraunces headings, IBM Plex Sans body) mapped into shadcn semantic variables; added `--status-pending`, `--status-confirmed`, `--status-cancelled`. No hardcoded values in components.
- **Pages now**: `/` shell (token swatches, doorway placeholder) and `/design` live gallery. No journey pages.
- **Fixture adapter**: `lib/api` exposes typed interfaces returning domain-shaped data; `lib/fixtures` supplies modules for event, pledge, proposal, venue, member. Components consume the adapter, never fixtures directly.
- **Auth stub**: fake session cookie via a dev-login route, mirroring the previous portal's dev escape hatch; no Stytch, no real secrets.
- **Env**: no environment variables required; `.env.example` holds commented placeholders only; `.env.local` ignored.
- **CI**: one GitHub Actions workflow, five parallel jobs (lint, typecheck, test, ladle-render, build), pnpm store caching, per-PR concurrency cancellation, path filter `web/**`.
- **Deploy**: Vercel GitHub integration; Root Directory `web`; personal scope `seanalexanderharris-6358`; preview per PR, production from `main`; `vercel.json` committed for framework pinning.
- **Governance**: conventional commit messages, no commitlint hook; branch protection configured manually in GitHub UI (required checks: lint, typecheck, test, ladle-render, build; squash merges; no direct pushes).
- **Documentation**: ADR 0001 frontend-first with fixtures; ADR 0002 CI gates in Actions, deploy on Vercel; ADR 0003 design pack tokens carried into shadcn semantics; `web/README.md` for run/scripts/deploy; root README for repo purpose.

## Testing Decisions

- **Good tests** assert external behaviour only: what a component renders and what the adapter returns, never internal structure, styling implementation, or private helpers.
- **Seam 1 — adapter contract**: tests call the adapter and assert returned objects match the fixture domain shapes (event with threshold and pledge deadline, pledge with authorisation status, proposal lifecycle states). This is the only place API shape changes will need test updates.
- **Seam 2 — component render**: Vitest + Testing Library renders each primitive and asserts accessible roles, labels, and state text (e.g. status badge announces pending/confirmed/cancelled; threshold meter exposes pledged-of-threshold text).
- **Story smoke**: every Ladle story module is imported and rendered in jsdom; failure to render fails CI. Stories double as the component variant catalogue.
- **No Playwright yet**: browser E2E is deferred until real journeys and an engine exist.
- **Build as a gate**: `next build` runs in CI so type, route, and Tailwind compilation errors block merge.
- **Prior art**: the previous portal used table-driven tests with in-memory fakes at its handler seam; same principle here, applied at the adapter and render seams rather than HTTP handlers.

## Out of Scope

- Engine, REST API, OpenAPI contract, and any server-side business logic.
- Real Stytch authentication and session verification.
- Journey pages (organiser, venue operator, backer) and public event page.
- Embeddable widget.
- Playwright E2E and post-deploy smoke checks.
- Charts, tables, and complex forms.
- Domain glossary and bounded-context layout (created lazily when terms are resolved).
- Vercel preview protection configuration.

## Further Notes

- Design pack (`Threshold Events — Design Pack.html`) remains the visual source; Figma is for exploration only, code is the source of truth.
- The adapter seam is deliberately the highest possible boundary: when the Go engine exposes REST, only `lib/api` changes, plus the removal of the dev-login stub.
- Tokens are the contract between design intent and implementation; the `/design` gallery exists so drift is visible in one screen.
- Project uses Linear (team `THR`) as issue tracker; this issue should carry the `ready-for-agent` label.
