# F0001 — Design system

| field | value |
|---|---|
| **Status** | `in progress` |
| **Author** | patricioespinozaa |
| **Created** | 2026-12-26 |
| **Modules** | `src/shared/theme/`, `src/shared/ui/`, `src/features/component-gallery/` |
| **OpenSpec change** | [`add-design-system`](../../openspec/changes/add-design-system/) |
| **Views** | the components, shown in the "Componentes" screen |
| **Issue** | [#2](https://github.com/patricioespinozaa/GymApp/issues/2) |
| **PR** | pending |
| **Related** | [ADR-0004](../adr/ADR-0004-svg-icons.md) |

## Summary

The look of the app and the controls that its screens share: matte greys with one yellow accent, large figures and buttons that can be used with one hand between two sets.

## Problem and evidence

The app has no colors, type or components. `docs/workflow.md` asks for a design system before the first view.

## Success metrics

| metric | today | target | how it is measured |
|---|---|---|---|
| Colors or sizes written outside the tokens in a view | no views | 0 | code review of each view |

## Specification

- **Scope:** [`proposal.md`](../../openspec/changes/add-design-system/proposal.md)
- **Requirements and scenarios:** [`specs/`](../../openspec/changes/add-design-system/specs/)
- **Design and decisions:** [`design.md`](../../openspec/changes/add-design-system/design.md)
- **Tasks and tests:** [`tasks.md`](../../openspec/changes/add-design-system/tasks.md)

## Outcome

Pending.

## History

| date | author | change |
|---|---|---|
| 2026-12-26 | patricioespinozaa | created |
