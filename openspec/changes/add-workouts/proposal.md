# Proposal

Tracked by the feature record [F0003](../../../docs/features/F0003-recording-a-workout.md).

## Why

Routines can be written but not trained. What was lifted in each set is the reason for the app to exist.

## What Changes

- A workout starts from a routine or from nothing. Its sets come filled in with what was done the last time.
- Each set is saved when it is marked, and a workout goes on after closing the app.
- A rest timer starts after each set.
- A summary closes the workout, with its new marks.
- "Hoy" is the first view: the routine that comes next, the days trained this week and the last workouts. "Rutinas" moves to its own tab.

This change adds views: "Hoy", the workout, "Anotar serie" and the summary. It changes the routine, which gets "Empezar".

**Out of scope:** a notification when the rest ends with the app closed, the whole history, charts, changing a finished workout, a weekly goal, plates to load.

## Capabilities

### New Capabilities

- `workouts`: recording what is done in each set.

### Modified Capabilities

- `exercises`: an exercise with recorded sets cannot be deleted either.

## Impact

- New code in `src/features/workouts/`. The library in "Añadir ejercicios" becomes a component that routines and workouts share.
- Migration 2 of the database. There are no new dependencies.
