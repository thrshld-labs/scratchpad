# Frontend-first: fixture-backed Next.js app, engine deferred

The `web/` Next.js app is built and deployed before any engine exists. Components read domain-shaped data through a single adapter (`lib/api`) backed by fixtures (`lib/fixtures`); when the engine lands, only the adapter changes, not the UI.

**Considered Options:**
- Build the engine first, then the UI — delays journey validation until a server exists and forces design decisions to be made blind.
- Build static HTML prototypes — fast, but no real routing, state, or deployable feedback loop.
- Fixture-backed app — journeys are clickable and deployable immediately; one seam absorbs the eventual network switch.

**Rationale:** The design pack's journeys need browser feedback before backend investment. A typed adapter boundary keeps the fixture phase from leaking into components.

**Consequences:**
- Fixture data is shaped by domain vocabulary (Event, Proposal, Pledge states), so it doubles as a contract sketch.
- The dev-login route and fixtures must be removed or replaced when real identity and REST land.
- No environment variables or secrets are required to build or run.
