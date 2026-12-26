# Proposal

Tracked by the feature record [F0004](../../../docs/features/F0004-warm-look.md).

## Why

The owner compared two designs of the views and chose the second one. It has the colors of the place where they train, and it makes the next step easier to see from a distance.

## What Changes

- New colors for both themes: ebony, dark chocolate and matte black, with one warm light.
- Saira and Saira Semi Condensed replace Barlow and Barlow Condensed.
- One panel with a strip of light says what to do now: the routine that is due, the current set, a new mark.
- The current set gets large figures and a button of its own, "Marcar serie". The other sets become short rows.
- The workout shows its running time and a strip with the progress of each exercise.
- The tab bar and the rest timer float above the bottom edge. Routines are panels and the days of the week are blocks.

This change alters every view that exists. It adds none.

**Out of scope:** history, progress and settings, which will be built with this look; the icon of the app.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `design-system`: the lit panel, and how the current set is told apart.

## Impact

- `src/shared/theme/`, `src/shared/ui/` and the views of `exercises`, `routines` and `workouts`.
- `@expo-google-fonts/saira` and `saira-semi-condensed` replace the two Barlow packages. No native code.
- The saved data does not change.
