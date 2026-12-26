# F0002 — Exercises and routines

| field | value |
|---|---|
| **Status** | `implemented` |
| **Author** | patricioespinozaa |
| **Created** | 2026-12-26 |
| **Modules** | `src/features/exercises/`, `src/features/routines/`, `src/shared/platform/` |
| **OpenSpec change** | [`add-exercises-and-routines`](../../openspec/changes/archive/2026-12-26-add-exercises-and-routines/) |
| **Views** | "Rutinas", the routine, its editing, "Ejercicios" and the form of an exercise |
| **Issue** | [#5](https://github.com/patricioespinozaa/GymApp/issues/5) |
| **PR** | [#6](https://github.com/patricioespinozaa/GymApp/pull/6) |
| **Related** | [F0001](F0001-design-system.md), [ADR-0003](../adr/ADR-0003-local-first-data.md) |

## Summary

A library of exercises and any number of routines made with them, saved on the phone. It is the base for recording a workout.

## Problem and evidence

The person who asked for the app has four routines, the most that the free plan of their current app allows (issue #3).

## Success metrics

| metric | today | target | how it is measured |
|---|---|---|---|
| Routines that can be saved | 0 | no limit | the four home routines and a fifth are written on the phone |

## Specification

- **Scope:** [`proposal.md`](../../openspec/changes/archive/2026-12-26-add-exercises-and-routines/proposal.md)
- **Requirements and scenarios:** [`specs/`](../../openspec/changes/archive/2026-12-26-add-exercises-and-routines/specs/)
- **Design and decisions:** [`design.md`](../../openspec/changes/archive/2026-12-26-add-exercises-and-routines/design.md)
- **Tasks and tests:** [`tasks.md`](../../openspec/changes/archive/2026-12-26-add-exercises-and-routines/tasks.md)

## Outcome

- **Delivered:** the library, the routines with their goals, and the database that keeps them. The app opens on "Rutinas".
- **Differences from the plan:** after the review, an exercise that a routine uses keeps its measure, and a dialog says when a change cannot be saved.
- **Evidence:** 119 tests, some of them through the real screens and a real SQLite database. The whole flow was seen in a browser at 360 and 430 dp, in both themes and with large text.
- **Pending debt:** nobody has tried it on a phone yet. The keyboard, the system bar and the dialogs need one. The steps are in the pull request.

## History

| date | author | change |
|---|---|---|
| 2026-12-26 | patricioespinozaa | created |
| 2026-12-26 | patricioespinozaa | implemented |
