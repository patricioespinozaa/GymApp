# F0008 — Plates to load

| field | value |
|---|---|
| **Status** | `implemented` |
| **Author** | patricioespinozaa |
| **Created** | 2026-12-26 |
| **Modules** | `src/features/plates/`, `src/features/exercises/` |
| **OpenSpec change** | [`add-plates`](../../openspec/changes/archive/2026-12-26-add-plates/) |
| **Views** | "Mis discos", the form of a plate, "Anotar serie", the form of an exercise |
| **Issue** | [#16](https://github.com/patricioespinozaa/GymApp/issues/16) |
| **PR** | [#18](https://github.com/patricioespinozaa/GymApp/pull/18) |
| **Related** | [F0007](F0007-settings.md) |

## Summary

The app says which plates go on each side for the weight of a set, with the ones that the user has.

## Problem and evidence

The user trains with dumbbells that are loaded by hand, and has to work it out in each set. It is the last setting of the design that was chosen.

## Success metrics

| metric | today | target | how it is measured |
|---|---|---|---|
| Weights that the user works out by hand | all | 0 | one workout with loaded dumbbells |

## Specification

- **Scope:** [`proposal.md`](../../openspec/changes/archive/2026-12-26-add-plates/proposal.md)
- **Requirements and scenarios:** [`specs/`](../../openspec/changes/archive/2026-12-26-add-plates/specs/)
- **Design and decisions:** [`design.md`](../../openspec/changes/archive/2026-12-26-add-plates/design.md)
- **Tasks and tests:** [`tasks.md`](../../openspec/changes/archive/2026-12-26-add-plates/tasks.md)

## Outcome

"Anotar serie" shows the plates of each side. It has not been used in a workout yet.

## History

| date | author | change |
|---|---|---|
| 2026-12-26 | patricioespinozaa | created |
| 2026-12-26 | patricioespinozaa | implemented; sums in pounds and the warning before importing fixed after the code review |
