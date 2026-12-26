# Documentation

**Building a feature?** Start with [`workflow.md`](workflow.md). The code is explained in
[`architecture.md`](architecture.md).

Single index of documents. Each PR that creates a document adds its row here.

| folder | contents | prefix | template |
|---|---|---|---|
| `features/` | record of each feature; the design goes in OpenSpec | `F0001` | [template](features/_TEMPLATE.md) |
| `fixes/` | correction of wrong behavior already in `main` | `B0001` | [template](fixes/_TEMPLATE.md) |
| `adr/` | decisions that affect the whole project | `ADR-0001` | [template](adr/_TEMPLATE.md) |
| `research/` | questions answered before building something | `R0001` | [template](research/_TEMPLATE.md) |
| `audits/` | reviews with a defined scope | `A0001` | [template](audits/_TEMPLATE.md) |

**Numbering:** each prefix has its own sequence. The next number is the highest in its
table plus one, and numbers are never reused.

**What to create** (everything starts with an issue):

- Something new the app will do? → OpenSpec change and its record in `features/`.
- Something it already does, but wrong? → fix (if trivial, the commit is enough).
- Not sure whether or how it can be done? → research, then feature.
- A rule that affects all the code? → ADR.

## Features

| ID | title | status | folder |
|---|---|---|---|
| [F0001](features/F0001-design-system.md) | Design system | implemented | `src/shared/` |
| [F0002](features/F0002-exercises-and-routines.md) | Exercises and routines | implemented | `src/features/exercises/`, `src/features/routines/` |
| [F0003](features/F0003-recording-a-workout.md) | Recording a workout | implemented | `src/features/workouts/` |
| [F0004](features/F0004-warm-look.md) | Warm look | implemented | `src/shared/`, `src/features/` |
| [F0005](features/F0005-history-and-progress.md) | History and progress | implemented | `src/features/workouts/` |
| [F0006](features/F0006-export-and-import.md) | Export and import | implemented | `src/features/backup/` |
| [F0007](features/F0007-settings.md) | Unit, rest and theme | implemented | `src/features/settings/` |
| [F0008](features/F0008-plates.md) | Plates to load | implemented | `src/features/plates/` |

## Fixes

| ID | title | severity | status |
|---|---|---|---|
| — | — | — | — |

## ADRs

| ID | decision | status |
|---|---|---|
| [ADR-0001](adr/ADR-0001-feature-workflow.md) | One workflow for every feature, checked in CI | accepted |
| [ADR-0002](adr/ADR-0002-mobile-stack.md) | Expo and TypeScript, organized by feature | proposed |
| [ADR-0003](adr/ADR-0003-local-first-data.md) | Workouts live in a database on the phone | accepted |
| [ADR-0004](adr/ADR-0004-svg-icons.md) | Icons drawn with react-native-svg | accepted |
| [ADR-0005](adr/ADR-0005-navigation-bar.md) | System navigation bar styled with expo-navigation-bar | accepted |
| [ADR-0006](adr/ADR-0006-backup-files.md) | Backup as a file that the user sends | accepted |

## Research

| ID | question | status |
|---|---|---|
| — | — | — |

## Audits

| ID | title | date | status |
|---|---|---|---|
| — | — | — | — |
