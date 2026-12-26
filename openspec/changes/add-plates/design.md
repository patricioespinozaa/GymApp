# Design

## Context

See `proposal.md` for the motivation. PlateStack is in the design system since F0001 and no view used it.

## Goals / Non-Goals

**Goals:** never ask for more plates than the user has; show nothing to who does not load plates.

**Non-Goals:** a weight of the bar for each exercise.

## Decisions

| folder | owns | imports |
|---|---|---|
| `src/features/plates/domain/` | which plates give a weight | `exercises` for its type |
| `src/features/plates/data/` | the plates and the empty weights | the database |
| `src/features/plates/ui/` | "Mis discos", its forms, and the drawing for a weight | `shared/` |

- **The exercise says what is loaded.** Nothing else in the app tells a dumbbell from a machine, and the name is not enough: the user writes it. The starting library is filled in by name in the migration.
- **With two dumbbells there are four ends,** so each end can only have a quarter of the plates. The weight of the set is the one of each dumbbell, as it was until now.
- **All the sums are worked out,** from the heaviest plate, and the one with the fewest plates stays. Always taking the heaviest plate that fits is shorter, but misses weights: with 2 and 1,5, it does not find 3.
- **Weights are compared in grams, with 4 of margin.** A weight that was typed in pounds is not exact in kilograms. The plates are added without rounding, or the error would grow with each one.
- **The empty weights start at 0.** Some people count the bar and some do not. With 0, the weight is the one of the plates.
- **The plates are in the backup,** because they are the user's and not the phone's. The dialog that imports says so.

### User Experience

- **Views:** "Mis discos", the form of a plate, the ones of the empty weights, "Anotar serie" and the form of an exercise.
- **Components:** ScreenHeader, ListRow, Button, ValueField, NumberPad, FieldError, EmptyState, Chip and PlateStack, which now has the unit.
- **Loading:** N/A: it is worked out in less than a frame.
- **Error:** a plate without weight or quantity, or with a weight that is already in the list, says what to change.
- **Empty:** without plates, "Mis discos" explains what they are for, and "Anotar serie" shows nothing.
- **Offline:** nothing uses the network.
- **Permission denied:** N/A: it asks for none.

### Data and Migrations

Migration 4 adds `exercise.load`, which is `none` for the exercises of the user, and the tables `plate` and `empty_weight`. A test opens data of version 3.

### Permissions and Privacy

None.

### Offline Behavior

There is no network call.

### Android Versions

The ones that Expo SDK 58 supports.

## Risks / Trade-offs

- [An exercise of the user shows no plates until it is changed] → its form has the choice, and new ones ask for it.
- [Importing an old file, which has no plates, removes the ones of the phone] → the dialog says it before.
