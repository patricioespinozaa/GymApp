# F0005 — History and progress

| field | value |
|---|---|
| **Status** | `implemented` |
| **Author** | patricioespinozaa |
| **Created** | 2026-12-26 |
| **Modules** | `src/features/workouts/`, `src/shared/ui/`, `src/shared/lib/` |
| **OpenSpec change** | [`add-history`](../../openspec/changes/archive/2026-12-26-add-history/) |
| **Views** | "Historial", the progress of an exercise |
| **Issue** | [#11](https://github.com/patricioespinozaa/GymApp/issues/11) |
| **PR** | [#12](https://github.com/patricioespinozaa/GymApp/pull/12) |
| **Related** | [F0003](F0003-recording-a-workout.md), [F0004](F0004-warm-look.md) |

## Summary

The user looks up any past workout by month, and sees how the weight of each exercise goes.

## Problem and evidence

Workouts are saved since F0003, but only the last three can be opened. It is the third group of issue #3.

## Success metrics

| metric | today | target | how it is measured |
|---|---|---|---|
| Presses from the start of the app to a workout of last month | not possible | 3 | the views |

## Specification

- **Scope:** [`proposal.md`](../../openspec/changes/archive/2026-12-26-add-history/proposal.md)
- **Requirements and scenarios:** [`specs/`](../../openspec/changes/archive/2026-12-26-add-history/specs/)
- **Design and decisions:** [`design.md`](../../openspec/changes/archive/2026-12-26-add-history/design.md)
- **Tasks and tests:** [`tasks.md`](../../openspec/changes/archive/2026-12-26-add-history/tasks.md)

## Outcome

- **Delivered:** the workouts of each month, deleting one, and the progress of each exercise with its chart.
- **Metric:** "Historial", "Mes anterior" and the workout: 3 presses.
- **Evidence:** 206 tests, and the web export seen at 360 and 430 dp in both themes, with workouts of three months.
- **Pending debt:** nobody has tried it on a phone yet.

## History

| date | author | change |
|---|---|---|
| 2026-12-26 | patricioespinozaa | created |
| 2026-12-26 | patricioespinozaa | implemented |
