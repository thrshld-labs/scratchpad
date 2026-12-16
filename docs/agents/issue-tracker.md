# Issue tracker: Linear

Issues for this repo live in the **Thrshold** Linear workspace, team `THR`, using the `linear` CLI (`brew install linear-cli`; binary at `/opt/homebrew/bin/linear`). Project config lives in `.linear.toml` at the repo root (`workspace = "thrshold"`, `team_id = "THR"`, `issue_sort = "manual"`).

## Authentication

OAuth credential stored by `linear auth login` (done once per machine). If commands fail with "No credentials configured", run `linear auth login` interactively — it opens a browser. A `LINEAR_API_KEY` env var also works for non-interactive contexts.

## Conventions

- **Create an issue**: `linear issue create --title "..." --description "..."` (use `--team THR` if no `.linear.toml` is present; prefer running from the repo root so config is picked up).
- **List your issues**: `linear issue mine`. **Query across filters**: `linear issue query --status ... --label ...`.
- **Read an issue**: `linear issue view <KEY>` (e.g. `THR-12`).
- **Update**: `linear issue update <KEY> --title/--description/--state/--assignee/--label`.
- **Comment**: `linear issue comment <KEY> --body "..."`.
- **Labels**: `linear label list` / `linear label create -n <name> -c <color> -y`.
- **Unknown syntax**: `linear <subcommand> --help` first; the CLI was built for agent use (`linear skill` prints agent guidance).

Issue keys follow `THR-<n>`. Reference issues by key in commits and PRs.

## Pull requests as a triage surface

**PRs as a request surface: no.** PRs live on GitHub (`thrshld-labs/scratchpad`) and are not part of the triage queue.

## Mapping to other skills

- `to-tickets` writes issues with `linear issue create`, applying labels from `docs/agents/triage-labels.md`.
- `triage` reads unlabelled/new issues (`linear issue query`) and applies the five triage labels with `linear issue update <KEY> --label`.
- `to-spec` / `implement` resolve an issue key to full context with `linear issue view <KEY>`.
