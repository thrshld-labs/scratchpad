# Design pack tokens carried into shadcn semantic tokens

The design pack's palette (ink `#171512`, panel `#211E19`, parchment `#EFE7D8`, brass `#E3A24C`, teal `#6E9B8B`) and fonts (Fraunces, IBM Plex Sans) become CSS custom properties mapped onto shadcn's semantic layer, plus `--status-pending`, `--status-confirmed`, `--status-cancelled` for the pledge lifecycle. Components reference semantic tokens only.

**Considered Options:**
- Port the pack's raw class names and hex values — fast, but drift and no theming.
- Build a parallel token system beside shadcn — duplicate vocabularies.
- Map pack values into shadcn semantics — one vocabulary, themeable, components stay portable.

**Rationale:** Tokens are the contract between design intent and implementation. shadcn already consumes semantic variables, so mapping into them avoids a second system while preserving the pack's identity.

**Consequences:**
- Changing the brand is a token edit, not a component sweep.
- Dark mode works by overriding semantics only.
- `--status-*` keeps pledge states consistent across pages and future widgets.
- Components must not use raw hex or arbitrary values; the `/design` route is where drift becomes visible.
