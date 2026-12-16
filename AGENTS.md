# Scratchpad

Scratch repo for Threshold experiments, prototypes, and one-off analysis. Not the product repo; expect throwaway code. Domain language and ADRs still apply to anything that graduates.

## Agent skills

### Issue tracker

Issues are tracked in Linear (Thrshold workspace, team `THR`) via the `linear` CLI; repo config in `.linear.toml`. See `docs/agents/issue-tracker.md`.

### Triage labels

Five canonical triage labels (`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`), created as Linear workspace labels. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: root `GLOSSARY.md` + `docs/adr/`, created lazily by `/domain-modeling`. See `docs/agents/domain.md`.
