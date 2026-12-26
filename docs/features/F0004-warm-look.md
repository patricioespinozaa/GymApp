# F0004 — Warm look

| field | value |
|---|---|
| **Status** | `implemented` |
| **Author** | patricioespinozaa |
| **Created** | 2026-12-26 |
| **Modules** | `src/shared/theme/`, `src/shared/ui/`, `src/features/` |
| **OpenSpec change** | [`restyle-views`](../../openspec/changes/archive/2026-12-26-restyle-views/) |
| **Views** | all that exist |
| **Issue** | [#9](https://github.com/patricioespinozaa/GymApp/issues/9) |
| **PR** | [#10](https://github.com/patricioespinozaa/GymApp/pull/10) |
| **Related** | [F0001](F0001-design-system.md), [F0003](F0003-recording-a-workout.md) |

## Summary

The second look of the app: dark wood and matte black, with a warm light on what to do now.

## Problem and evidence

The owner asked for a more modern look, or one with the colors of their desk, compared both designs and chose the second one.

## Success metrics

| metric | today | target | how it is measured |
|---|---|---|---|
| The current set is found at a glance | not measured | from one meter away | with the phone on the floor, during a workout |

## Specification

- **Scope:** [`proposal.md`](../../openspec/changes/archive/2026-12-26-restyle-views/proposal.md)
- **Requirements and scenarios:** [`specs/`](../../openspec/changes/archive/2026-12-26-restyle-views/specs/)
- **Design and decisions:** [`design.md`](../../openspec/changes/archive/2026-12-26-restyle-views/design.md)
- **Tasks and tests:** [`tasks.md`](../../openspec/changes/archive/2026-12-26-restyle-views/tasks.md)

## Outcome

- **Delivered:** the approved look in every view, in both themes.
- **Differences from the design:** the plates to load, the options of an exercise and the days since each routine are not there yet, because they need settings or history.
- **Evidence:** 188 tests, and the web export seen at 360 and 430 dp in both themes. Large text was simulated there.
- **Pending debt:** nobody has tried it on a phone yet. The icon of the app is still the one of the template.

## History

| date | author | change |
|---|---|---|
| 2026-12-26 | patricioespinozaa | created |
| 2026-12-26 | patricioespinozaa | implemented |
