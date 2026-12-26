# Proposal

Tracked by the feature record [F0007](../../../docs/features/F0007-settings.md).

## Why

The app shows kilograms, starts each new exercise with 1:30 of rest and follows the theme of the phone. None of them can be changed.

## What Changes

- "Unidad de peso": kg or lb, for every weight that is shown or typed.
- "Descanso entre series": the rest of the exercises that are added from then on.
- "Tema": as the phone, light or dark.

This change adds one view for each setting and a section in "Ajustes".

**Out of scope:** the plates of the user, which have issue #16; changing the rest of the exercises that are already in a routine.

## Capabilities

### New Capabilities

- `settings`: what the user can change in the app.

### Modified Capabilities

- `design-system`: the theme follows the phone only if the user did not choose one.
- `routines`: the weight of a goal is in the unit of the user.

## Impact

- New feature `src/features/settings/`. "Ajustes" moves there from `backup`, which keeps its section.
- No new dependencies and no migration: the table `setting` exists since F0006.
