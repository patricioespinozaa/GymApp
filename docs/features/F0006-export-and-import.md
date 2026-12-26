# F0006 — Export and import

| field | value |
|---|---|
| **Status** | `in progress` |
| **Author** | patricioespinozaa |
| **Created** | 2026-12-26 |
| **Modules** | `src/features/backup/`, `src/shared/platform/` |
| **OpenSpec change** | [`add-backup`](../../openspec/changes/add-backup/) |
| **Views** | "Ajustes" |
| **Issue** | [#13](https://github.com/patricioespinozaa/GymApp/issues/13) |
| **PR** | pending |
| **Related** | [ADR-0003](../adr/ADR-0003-local-first-data.md), [ADR-0006](../adr/ADR-0006-backup-files.md) |

## Summary

The user takes everything out of the phone in one file, and puts it back on this phone or on another one.

## Problem and evidence

The data lives only on one phone. It is the last group of issue #3.

## Success metrics

| metric | today | target | how it is measured |
|---|---|---|---|
| Sets lost by moving to another phone | all | 0 | exporting, importing on another phone and comparing "Historial" |

## Specification

- **Scope:** [`proposal.md`](../../openspec/changes/add-backup/proposal.md)
- **Requirements and scenarios:** [`specs/`](../../openspec/changes/add-backup/specs/)
- **Design and decisions:** [`design.md`](../../openspec/changes/add-backup/design.md)
- **Tasks and tests:** [`tasks.md`](../../openspec/changes/add-backup/tasks.md)

## Outcome

Pending.

## History

| date | author | change |
|---|---|---|
| 2026-12-26 | patricioespinozaa | created |
