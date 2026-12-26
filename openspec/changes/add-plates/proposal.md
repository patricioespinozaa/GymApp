# Proposal

Tracked by the feature record [F0008](../../../docs/features/F0008-plates.md).

## Why

With a bar or dumbbells that are loaded by hand, the user has to work out the plates of each weight, with the ones that they have.

## What Changes

- "Mis discos" in "Ajustes": the plates of the user, how many of each, and what the empty bar and the empty dumbbell weigh.
- Each exercise says if it is loaded on a bar, on one dumbbell or on two. The ones of the starting library come with it.
- "Anotar serie" draws the plates of each side for the weight that is typed, or says which weights are the closest.

This change adds the views "Mis discos" and its forms, and changes "Anotar serie" and the form of an exercise.

**Out of scope:** suggesting a weight; weights that are not loaded with plates, such as machines or fixed dumbbells.

## Capabilities

### New Capabilities

- `plates`: which plates to load.

### Modified Capabilities

- `exercises`: an exercise says what its plates go on.

## Impact

- New feature `src/features/plates/`, used by `workouts` and `settings`.
- Migration 4: two tables and a column in `exercise`. Files that were exported before can still be imported.
- No new dependencies.
