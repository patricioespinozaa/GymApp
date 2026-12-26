# Design

## Context

See `proposal.md` for the motivation. The tables of F0003 already hold what is needed, and the second look of the views (F0004) includes both screens.

## Goals / Non-Goals

**Goals:** any past workout is two presses away; one look tells whether an exercise improves.

**Non-Goals:** statistics that need an explanation, such as an estimated maximum.

## Decisions

| folder | owns | imports |
|---|---|---|
| `src/features/workouts/domain/progress.ts` | what the chart shows and the marks of its axis | nothing |
| `src/features/workouts/data/history-store.ts` | workouts of a time span and sessions of an exercise | `shared/platform` |
| `src/features/workouts/ui/` | "Historial", its calendar and the progress | `shared/`, `features/exercises` |
| `src/shared/ui/line-chart.tsx` | drawing points in time | `react-native-svg` |
| `src/shared/lib/dates.ts` | months | nothing |

- **It lives in `workouts`,** not in a feature of its own. It reads the same tables and uses the same texts and rules, and would have to import almost all of it.
- **The chart shows the best weight of each session.** Until two sessions have weight, it shows the best repetitions or seconds instead. A session without weight among the others is left out, because as 0 kg it would look like a drop. It is what the marks of the summary compare, so both agree.
- **An own chart with `react-native-svg`.** One line with four marks on its axis does not pay for a library.
- **The distance between points is the time between sessions,** so a pause is seen as a pause.
- **The calendar is only read.** The list below it opens the workouts, with rows that are easier to press than a day.
- **A session joins every appearance of the exercise in the same workout.**

### User Experience

- **Views:** "Historial" and the progress of an exercise.
- **Components:** new: LineChart. Used: LitPanel, Stat, ListRow, IconButton, Button, EmptyState, ScreenHeader and TabBar.
- **Empty:** a month without workouts says so. An exercise without sessions says what will be there. The chart needs two sessions.
- **Error:** if a workout cannot be deleted, a dialog says that it was not saved, as in the rest of the app.
- **Loading, offline:** N/A, everything is on the phone.
- **Permission denied:** N/A.

### Data and Migrations

N/A: the shape of the data does not change.

### Permissions and Privacy

N/A: nothing leaves the phone.

### Offline Behavior

There is no network call.

### Android Versions

The ones that Expo SDK 58 supports. Nothing depends on the version.

## Risks / Trade-offs

- [Years of sessions in one chart] → the points are drawn only when they are few, and the line stays. A range of dates can come later.
- [Deleting a workout can take away a mark] → the app asks first, and the marks are always calculated from what is left.
