# Proposal

Tracked by the feature record [F0005](../../../docs/features/F0005-history-and-progress.md).

## Why

Every workout is saved, but only the last three can be opened, and nothing shows whether the weights go up. Looking back is the reason to record.

## What Changes

- A new tab, "Historial", shows the days trained in each month and the workouts of that month.
- A finished workout can be deleted from its summary.
- Pressing an exercise opens its progress: the best weight, the best set, a chart and every session. The form to change it moves behind "Editar".

This change adds views: "Historial" and the progress of an exercise. It changes the summary, which gets "Eliminar entrenamiento".

**Out of scope:** changing the sets of a finished workout, charts of volume, choosing a range of dates, export and import.

## Capabilities

### New Capabilities

- `history`: looking up past workouts and the progress of an exercise.

### Modified Capabilities

None.

## Impact

- New code in `src/features/workouts/` and a chart in `src/shared/ui/`.
- The route `exercise/[id]` becomes the progress, and the form moves to `exercise/[id]/edit`.
- No new dependencies and no migration: everything is read from the tables of F0003.
