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
    ├── platform/         database connection, notifications and other phone services
    └── lib/              small helpers in plain TypeScript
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

## Example: saving a set

1. `src/app/workout/[id].tsx` reads the id and shows `WorkoutScreen` from
   `features/workouts`.
2. `ui/workout-screen.tsx` collects weight and repetitions.
3. `domain/set.ts` checks the values and says whether it is a personal record.
4. `data/workouts-store.ts` writes the set to the database at once.

Weights are stored in kilograms and converted only when shown.

## Decisions still open

Each one gets an ADR when the first feature needs it, not before: shared state, backup or sync
between phones, sign-in, Health Connect, languages.
