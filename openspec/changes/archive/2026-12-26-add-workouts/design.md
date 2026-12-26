# Design

## Context

See `proposal.md` for the motivation. F0002 brought the database, exercises and routines. This is used with one hand, between two sets, often without a connection.

## Goals / Non-Goals

**Goals:** marking a set takes one press when nothing changes; no set is ever only in memory.

**Non-Goals:** changing a finished workout; working with the app closed.

## Decisions

| folder | owns | imports |
|---|---|---|
| `src/features/workouts/domain/` | volume, marks, next routine, days of the week, reading a set | types of `features/exercises`, `shared/lib` |
| `src/features/workouts/data/` | workouts, their exercises and sets | `shared/platform`, `features/routines` |
| `src/features/workouts/ui/` | "Hoy", the workout, "Anotar serie", the summary and the start button | `shared/`, both features |
| `src/features/exercises/ui/` | the list to choose several exercises, now shared | `shared/` |
| `src/shared/lib/dates.ts` | dates and times in Spanish | nothing |

- **The workout in progress is a row like any other**, without an end time. There is nothing to restore after closing the app.
- **The sets are created when the workout starts**, filled in from the last time or from the goal. Marking one only writes the time it was done.
- **The rest is saved as the time it ends**, not as a counter. Leaving the app does not stop it, and there is no process in the background.
- **The rest belongs to the set that started it.** Unmarking or removing that set stops it, and no other does.
- **An exercise can appear twice in a workout.** `turn` tells each appearance apart, so that a heavy block and a light one keep their own last time. The mark is one for the exercise.
- **A workout keeps the name of its routine**, so renaming or deleting the routine does not change the past. It also keeps whether each exercise was done one side at a time, which counts for the volume.
- **A route puts "Empezar" in the routine.** `workouts` uses `routines`, so `routines` cannot import it back.
- **Best set:** the heaviest one and, with the same weight, the one with more repetitions or seconds. It needs no formula and the user can check it.
- **Volume** is weight by repetitions, twice for one side at a time. Sets without weight or in seconds add nothing.
- **Next routine:** the one after the last trained, in the order of the list. It needs no calendar and is right after missing a day.

### User Experience

- **Views:** "Hoy", the workout, "Anotar serie", adding exercises to the workout and the summary.
- **Components:** SetHeader, SetRow, RestTimer, ValueField, NumberPad, Stat, ListRow, SelectRow, Button, EmptyState, ScreenHeader and TabBar.
- **Empty:** without routines, "Hoy" offers to create one or to train without it. A workout without exercises offers to add them.
- **Error:** if a set cannot be saved, it stays not marked, says "No se guardó. Toca la casilla para reintentar." and keeps its values.
- **Loading, offline:** N/A, everything is on the phone.
- **Permission denied:** N/A, vibrating asks the user for nothing.
- One exercise is open at a time: the first with sets to do, or the one that is pressed.

### Data and Migrations

Migration 2 creates `workout`, `workout_exercise` and `workout_set`. Times are in milliseconds since 1970 and are shown in the time zone of the phone. The existing tables do not change. A test opens a database of version 1 with a routine and checks that it is still there.

### Permissions and Privacy

`VIBRATE`, which Android gives without asking. Workouts do not leave the phone.

### Offline Behavior

There is no network call.

### Android Versions

The ones that Expo SDK 58 supports. Nothing depends on the version.

## Risks / Trade-offs

- [With the app closed, nothing tells that the rest is over] → a notification needs a permission and a library, so it is its own change.
- [The clock of the phone can change during a rest] → it is rare, and the rest can be skipped.
- [A forgotten workout goes on for hours] → its time ends at the last marked set if it is finished more than an hour after it.
