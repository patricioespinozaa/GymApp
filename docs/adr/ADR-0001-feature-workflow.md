# ADR-0001 — One workflow for every feature, checked in CI

| field | value |
|---|---|
| **Status** | `accepted` |
| **Date** | 2026-12-26 |
| **Author** | patricioespinozaa |
| **Origin** | carried over from a previous project |

## Context

Written rules are easy to skip without noticing, for people and for AI assistants.

## Decision

1. Every feature follows [`docs/workflow.md`](../workflow.md).
2. The OpenSpec change is the source of truth for requirements, design and tasks. The
   document in `docs/features/` is a short record that links to it.
3. CI enforces what a script can check: types, lint, tests, imports between layers,
   OpenSpec, names and description of the PR, and that a code review was posted.
4. `main` is protected: those checks are required and review threads must be resolved.

## Alternatives considered

| alternative | for | against |
|---|---|---|
| Written rules only | nothing to maintain | easy to skip |
| Code review run by CI | does not depend on the author | needs an API key and has a cost per PR |

## Consequences

- **Positive:** a PR that skips a step fails with a message that says what is missing.
- **Costs:** more work per PR; small changes must state why they have no spec.
