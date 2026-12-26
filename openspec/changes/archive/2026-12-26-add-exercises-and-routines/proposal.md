# Proposal

Tracked by the feature record [F0002](../../../docs/features/F0002-exercises-and-routines.md).

## Why

The person who asked for the app trains with four home routines, the most that the free plan of their current app allows. The app needs a place for exercises and routines before it can record a workout.

## What Changes

- A library that starts with common exercises and accepts new ones, found by name or muscle.
- Any number of routines. Each exercise of a routine has its sets, a range of repetitions or seconds, a weight and a rest.
- Everything is saved on the phone, in a database whose shape can change later without losing data.
- The app opens on "Rutinas". The screen of examples stays at the address `/components`, without a button, until every component is used in a view.

This change adds views: "Rutinas", the routine and its editing, "Ejercicios" and the form of an exercise.

**Out of scope:** recording a workout, "Hoy", history, supersets, sorting by dragging, sorting the list of routines, export and import.

## Capabilities

### New Capabilities

- `storage`: how the data of the app is kept on the phone.
- `exercises`: the library of exercises.
- `routines`: lists of exercises with their goals.

### Modified Capabilities

None.

## Impact

- New code in `src/features/exercises/`, `src/features/routines/`, `src/shared/platform/` and `src/shared/ui/`.
- New dependency: `expo-sqlite`, decided in ADR-0003.
