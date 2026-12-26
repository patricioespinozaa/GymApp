# F0001 — Design system

| field | value |
|---|---|
| **Status** | `implemented` |
| **Author** | patricioespinozaa |
| **Created** | 2026-12-26 |
| **Modules** | `src/shared/theme/`, `src/shared/ui/`, `src/features/component-gallery/` |
| **OpenSpec change** | [`add-design-system`](../../openspec/changes/archive/2026-12-26-add-design-system/) |
| **Views** | the components, shown in the "Componentes" screen |
| **Issue** | [#2](https://github.com/patricioespinozaa/GymApp/issues/2) |
| **PR** | [#4](https://github.com/patricioespinozaa/GymApp/pull/4) |
| **Related** | [ADR-0004](../adr/ADR-0004-svg-icons.md), [ADR-0005](../adr/ADR-0005-navigation-bar.md) |

## Summary

The look of the app and the controls that its screens share: matte greys with one yellow accent, large figures and buttons that can be used with one hand between two sets.

## Problem and evidence

The app has no colors, type or components. `docs/workflow.md` asks for a design system before the first view.

## Success metrics

| metric | today | target | how it is measured |
|---|---|---|---|
| Colors or sizes written outside the tokens in a view | no views | 0 | code review of each view |

## Specification

- **Scope:** [`proposal.md`](../../openspec/changes/archive/2026-12-26-add-design-system/proposal.md)
- **Requirements and scenarios:** [`specs/`](../../openspec/changes/archive/2026-12-26-add-design-system/specs/)
- **Design and decisions:** [`design.md`](../../openspec/changes/archive/2026-12-26-add-design-system/design.md)
- **Tasks and tests:** [`tasks.md`](../../openspec/changes/archive/2026-12-26-add-design-system/tasks.md)

## Outcome

- **Delivered:** the colors, type and sizes of both themes, and the controls for sets, numbers, rest, lists and navigation. "Componentes" shows them until "Hoy" exists.
- **Differences from the plan:** the review added a mark on the current set, an edge on the search field and `expo-navigation-bar`, so that the bottom bar of Android follows the theme.
- **Evidence:** 61 tests, and the web export seen at 360 and 430 dp in both themes. Large text was simulated there.
- **Pending debt:** nobody has tried it on a phone yet. The system bars, TalkBack and the largest text size need one. The steps are in the pull request.

## History

| date | author | change |
|---|---|---|
| 2026-12-26 | patricioespinozaa | created |
| 2026-12-26 | patricioespinozaa | implemented |
