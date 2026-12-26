# F0003 — Recording a workout

| field | value |
|---|---|
| **Status** | `implemented` |
| **Author** | patricioespinozaa |
| **Created** | 2026-12-26 |
| **Modules** | `src/features/workouts/`, `src/features/exercises/`, `src/shared/platform/` |
| **OpenSpec change** | [`add-workouts`](../../openspec/changes/archive/2026-12-26-add-workouts/) |
| **Views** | "Hoy", the workout, "Anotar serie" and the summary |
| **Issue** | [#7](https://github.com/patricioespinozaa/GymApp/issues/7) |
| **PR** | [#8](https://github.com/patricioespinozaa/GymApp/pull/8) |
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

- **Scope:** [`proposal.md`](../../openspec/changes/archive/2026-12-26-add-workouts/proposal.md)
- **Requirements and scenarios:** [`specs/`](../../openspec/changes/archive/2026-12-26-add-workouts/specs/)
- **Design and decisions:** [`design.md`](../../openspec/changes/archive/2026-12-26-add-workouts/design.md)
- **Tasks and tests:** [`tasks.md`](../../openspec/changes/archive/2026-12-26-add-workouts/tasks.md)

## Outcome

A workout is recorded from start to end, and closing the app in the middle loses nothing in the tests. It has not been used on a phone yet: the two metrics need that. The code review changed how a set finds what was done the last time, and tied the rest to the set that started it.

## History

| date | author | change |
|---|---|---|
| 2026-12-26 | patricioespinozaa | created |
| 2026-12-26 | patricioespinozaa | implemented |
