# F0003 — Recording a workout

| field | value |
|---|---|
| **Status** | `in progress` |
| **Author** | patricioespinozaa |
| **Created** | 2026-12-26 |
| **Modules** | `src/features/workouts/`, `src/features/exercises/`, `src/shared/platform/` |
| **OpenSpec change** | [`add-workouts`](../../openspec/changes/add-workouts/) |
| **Views** | "Hoy", the workout, "Anotar serie" and the summary |
| **Issue** | [#7](https://github.com/patricioespinozaa/GymApp/issues/7) |
| **PR** | pending |
| **Related** | [F0002](F0002-exercises-and-routines.md), [ADR-0003](../adr/ADR-0003-local-first-data.md) |

## Summary

The user trains a routine and marks each set next to what they did the last time. Every set is saved at once, a rest timer runs between them and a summary shows the new marks.

## Problem and evidence

Routines can be written since F0002 but not trained. It is the second group of issue #3.

## Success metrics

| metric | today | target | how it is measured |
|---|---|---|---|
| Sets lost by closing the app | not recorded | 0 | tests, and closing the app during a workout on a phone |
| Presses to record a set that repeats the last one | not recorded | 1 | the view of the workout |

## Specification

- **Scope:** [`proposal.md`](../../openspec/changes/add-workouts/proposal.md)
- **Requirements and scenarios:** [`specs/`](../../openspec/changes/add-workouts/specs/)
- **Design and decisions:** [`design.md`](../../openspec/changes/add-workouts/design.md)
- **Tasks and tests:** [`tasks.md`](../../openspec/changes/add-workouts/tasks.md)

## Outcome

Pending.

## History

| date | author | change |
|---|---|---|
| 2026-12-26 | patricioespinozaa | created |
