# F0007 — Unit, rest and theme

| field | value |
|---|---|
| **Status** | `implemented` |
| **Author** | patricioespinozaa |
| **Created** | 2026-12-26 |
| **Modules** | `src/features/settings/`, `src/shared/` |
| **OpenSpec change** | [`add-settings`](../../openspec/changes/archive/2026-12-26-add-settings/) |
| **Views** | "Ajustes", "Unidad de peso", "Descanso entre series", "Tema" |
| **Issue** | [#15](https://github.com/patricioespinozaa/GymApp/issues/15) |
| **PR** | [#17](https://github.com/patricioespinozaa/GymApp/pull/17) |
| **Related** | [F0006](F0006-export-and-import.md) |

## Summary

The user chooses the unit of the weights, the rest of new exercises and the theme.

## Problem and evidence

The app decides all three. They are in the design that was chosen for "Ajustes".

## Success metrics

| metric | today | target | how it is measured |
|---|---|---|---|
| Weights that change when the unit changes | – | 0 | recording a set, changing the unit twice and comparing |

## Specification

- **Scope:** [`proposal.md`](../../openspec/changes/archive/2026-12-26-add-settings/proposal.md)
- **Requirements and scenarios:** [`specs/`](../../openspec/changes/archive/2026-12-26-add-settings/specs/)
- **Design and decisions:** [`design.md`](../../openspec/changes/archive/2026-12-26-add-settings/design.md)
- **Tasks and tests:** [`tasks.md`](../../openspec/changes/archive/2026-12-26-add-settings/tasks.md)

## Outcome

The three settings are in "Ajustes". The theme has not been seen on a phone yet.

## History

| date | author | change |
|---|---|---|
| 2026-12-26 | patricioespinozaa | created |
| 2026-12-26 | patricioespinozaa | implemented; weights are compared as they are shown after the code review |
