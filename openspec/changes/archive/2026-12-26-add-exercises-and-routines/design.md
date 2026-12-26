# Design

## Context

See `proposal.md` for the motivation. The app has a design system (F0001) and no storage. ADR-0003 chose SQLite on the phone.

## Goals / Non-Goals

**Goals:** a database that later features extend; routines that are quick to write on a phone.

**Non-Goals:** a general layer over SQL; sync between phones.

## Decisions

| folder | owns | imports |
|---|---|---|
| `src/shared/platform/` | opening the database, migrations, telling the views that something changed | `expo-sqlite`, `shared/ui` |
| `src/features/exercises/` | the library: rules in `domain/`, SQL in `data/`, list and form in `ui/` | `shared/` |
| `src/features/routines/` | routines and goals, in the same three folders | `shared/`, `features/exercises` |
| `src/app/` | tabs and addresses | the `index.ts` of each feature |

- **Synchronous calls to SQLite.** When a function that writes returns, the data is on the phone, and no other write can slip into its transaction. The usual objection is that a long query stops the screen: these read tens of rows. A slow one, if it comes, can use the asynchronous call.
- **Every write goes through `write()`**, which runs it in a transaction and then tells the views to read again. `useStored()` is the reading side. There is no copy of the data in memory to keep in step, and no state library.
- **All the migrations are in one numbered list**, in `shared/platform/migrations/`, because the database has one version. A migration is never edited once released.
- **The first exercises are part of the first migration**, so that they are added once and the user can delete them.
- **A goal is a range, not a list of sets.** "3 × 8 a 12" is how these routines are written. What was done in each set belongs to the workout.
- **An exercise in use cannot be deleted**, instead of leaving the routines silently. The database refuses it too.
- **Buttons to move an exercise**, not dragging: they work with a screen reader and need no library.
- **Time of a routine:** 4 seconds for each repetition, at the middle of the range, twice if it is one side at a time, plus the rest after each set. It is rounded up to 5 minutes.
- **`Tabs` from `expo-router/js-tabs`** with the tab bar of the design system.

### User Experience

- **Views:** "Rutinas", the routine, "Editar rutina", "Añadir ejercicios", the goal of an exercise, "Ejercicios" and the form of an exercise.
- **Components:** Button, IconButton, ListRow, SearchField, Chip, ValueField, NumberPad and TabBar. New ones: ScreenHeader, TextField, SelectRow and EmptyState, and ValueField gets a smaller size.
- **Empty:** without routines, "Rutinas" says how to start. A routine without exercises offers to add them. A search without results offers to create the exercise.
- **Error:** the forms say what to change next to the field. If a change cannot be saved, a dialog says so and the view stays as it was. If the database does not open, one screen says so and offers to try again.
- **Loading, offline, permission denied:** N/A, everything is read from the phone at once.
- Forms are saved with a button. Going back leaves them as they were.

### Data and Migrations

Migration 1 creates `exercise`, `routine` and `routine_exercise`. Weights are in kilograms and rests in seconds. Deleting a routine deletes its `routine_exercise` rows. Tests run the real SQL on the SQLite of Node.

### Permissions and Privacy

No permission. The data does not leave the phone, and `allowBackup` is off since the first version.

### Offline Behavior

There is no network call.

### Android Versions

The ones that Expo SDK 58 supports. SQLite is inside `expo-sqlite`, so it is the same in all of them.

## Risks / Trade-offs

- [The tests use another build of SQLite than the phone] → the SQL is plain, and the flow has to be tried on a phone.
- [There is no copy of the data outside the phone] → export comes with the settings, see issue #3.
