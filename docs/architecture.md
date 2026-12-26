# Architecture

## Principle

The code is grouped by feature, and inside each feature the rules of the app are kept
apart from the phone. The screen, the storage or the API can change without touching the
rules, and the rules are tested without a phone.

```
src/
├── app/                  routes (Expo Router), nothing else
├── features/              workouts, exercises, routines, progress…
│   └── <feature>/
│       ├── index.ts      what the rest of the app can use
│       ├── domain/       types, rules and calculations, in plain TypeScript
│       ├── data/         database, API and sensors
│       └── ui/           screens, components and hooks
└── shared/
    ├── theme/            design system tokens
    ├── ui/               design system components
    ├── platform/         database, its migrations, notifications and other phone services
    ├── lib/              small helpers in plain TypeScript
    └── testing/          database for the tests, and the tests of whole flows
```

Imports go in one direction:

```
app ──▶ features/<feature>/index.ts ──▶ ui ──▶ data ──▶ domain
                                         └──────────────▶ domain
features ──▶ shared
```

## Layers

`.dependency-cruiser.js` enforces this table with `npm run arch`. If you change one,
change the other.

| folder | responsibility | must not |
|---|---|---|
| `app/` | routes, parameters, navigators | contain logic; import the inside of a feature |
| `features/*/domain/` | types, rules, calculations | import React, React Native, Expo, `data/`, `ui/` or anything of `shared/` except `lib/` |
| `features/*/data/` | read and write; turn outside data into `domain/` types | import `ui/` |
| `features/*/ui/` | show state and collect input | decide a rule of the app |
| `shared/` | what at least two features use | import a feature or `app/` |
| `shared/lib/` | helpers in plain TypeScript | import React, React Native or Expo |

A feature uses another one only through its `index.ts`, and never in a circle. Start a
feature with the folders it needs: one without storage has no `data/`.

## Data

The database has one version and one list of migrations, in `shared/platform/migrations/`.
The stores in each `data/` folder write through `write()`, which saves everything or nothing
and tells the views. A view reads with `useStored()`, so it never keeps a copy of its own.

`features/backup` takes every table out to a file and puts it back (ADR-0006). A new table is
in the file without doing anything. A setting of the phone goes in the table `setting`,
which is left out. A migration also has to work for the data of an old file.

What an exercise is loaded on is in the exercise (`load`). `features/plates` works out the plates
of a weight from it and from the ones of the user.

## Example: saving a set

1. `src/app/workout/[id]/index.tsx` reads the id and shows `WorkoutScreen` from
   `features/workouts`.
2. `ui/exercise-sets.tsx` shows the sets, and marks one when its box is pressed.
3. `data/workout-store.ts` writes the set to the database at once and starts the rest.
4. `domain/workout.ts` says, in the summary, whether a set is a new mark.

Weights are stored in kilograms and converted only when shown, with `shared/lib/weight.ts`.

What the user can choose is in `shared/platform/settings.ts`, with its options and default
values. A view reads it with `useSetting()`.

## Decisions still open

Each one gets an ADR when the first feature needs it, not before: sync between
phones, sign-in, Health Connect, languages.
