# Domain docs

This repository uses a single-context layout: root `GLOSSARY.md` and `docs/adr/`.

## Before exploring domain concepts or recording decisions

- Follow the website context-loading instructions in `AGENTS.md`, including the existing harness.
- Read root `GLOSSARY.md` if it exists, and any ADRs in `docs/adr/` relevant to the work.
- Read existing architectural decisions in `harness/DECISIONS.md`. Keep those entries authoritative; reference them from new ADRs rather than maintaining duplicate decisions.

If the glossary or ADR directory does not exist, proceed silently. Create domain documentation lazily when terms or new decisions are resolved through domain modeling; setup does not create placeholder glossaries or ADRs.

## Vocabulary and conflicts

Use glossary terms consistently in issues, proposals, tests, and code. If a concept is missing, reconsider whether it belongs to the domain or record the gap for domain modeling.

Surface conflicts with existing ADRs or harness decisions explicitly before proposing an alternative. Record material new architectural decisions in the harness as required by `AGENTS.md`; a harness entry may link to a detailed ADR.
