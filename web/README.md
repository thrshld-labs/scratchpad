# Web

Threshold frontend foundations: a fixture-backed Next.js app used to validate UI journeys before the engine exists.

## Run

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm ladle      # component workshop
pnpm design     # same as dev; /design is the live gallery
```

## Checks

```bash
pnpm lint
pnpm typecheck
pnpm test          # unit + component + story smoke
pnpm ladle:build   # verifies every story compiles
pnpm build
```

Ladle is invoked through `tsx` (see `docs/adr/0002`) because Node 26 will not strip types inside `node_modules`.

## Structure

- `src/app` — routes: shell (`/`), design gallery (`/design`), dev login (`/dev/login`)
- `src/components/ui` — shadcn primitives
- `src/components/threshold` — product primitives: `StatusBadge`, `ThresholdMeter`, `Doorway`
- `src/lib/api` — the adapter seam; the only place that knows where data comes from
- `src/lib/fixtures` — domain-shaped fixture data
- `.ladle` — workshop config and provider

## Data

Components never import fixtures directly; they call `@/lib/api`. When the engine ships, `lib/api` swaps to REST and the fixtures are deleted. Shapes follow the domain glossary: Event, Proposal, Venue, Member, Pledge status.

## Deploy

Vercel, Root Directory `web`. Preview per PR, production from `main`. No environment variables required yet (`.env.example` lists future ones).
