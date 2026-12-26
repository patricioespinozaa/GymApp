# Design

## Context

See `proposal.md` for the motivation. The table `setting` belongs to the phone and is left out of the backup (F0006).

## Goals / Non-Goals

**Goals:** changing a setting never changes what was recorded.

**Non-Goals:** a unit for each exercise.

## Decisions

| folder | owns | imports |
|---|---|---|
| `src/shared/lib/weight.ts` | showing kilograms in a unit and reading them back | `shared/lib` |
| `src/shared/platform/settings.ts` | the settings, their options and saving them | the database |
| `src/shared/ui/chosen-theme.tsx` | telling the phone which theme to use | React Native |
| `src/features/settings/ui/` | "Ajustes" and the view of each setting | `shared/`, `backup` |

- **Weights are always saved in kilograms.** The unit is applied when showing and typing, so changing it touches no data and a backup means the same in every phone.
- **A weight that was not touched is not converted back.** 5,5 kg is shown as 12,13 lb, which is 5,502 kg. If the text is the one that was shown, the saved weight stays. Otherwise opening a set and saving it would change it, and could even show a new mark.
- **The settings live in `shared/platform`,** because routines, workouts and the root of the app read them.
- **Two weights that are shown the same count as the same.** 12,13 lb is 5,502 kg, and it is not a new mark over 5,5 kg. Marks compare the two decimals that are shown.
- **The theme goes to our views and to the phone.** Our views take it from the setting, so that the first one is already right. `Appearance.setColorScheme` changes the dialogs, the keyboard and the system bars, a moment later.
- **A value that is not in the options is read as the default one.** A newer version may have saved it.
- **The rest is chosen from a list,** which is faster than typing it. The exact rest of an exercise can still be typed in its routine.

### User Experience

- **Views:** "Ajustes", "Unidad de peso", "Descanso entre series" and "Tema".
- **Components:** ScreenHeader, ListRow and AppText. SelectRow gets a round mark for lists where only one can be chosen.
- **Loading:** N/A: it is read from the phone at once.
- **Error:** the usual dialog if a setting cannot be saved. The mark stays where it was.
- **Empty:** N/A: every setting has a default value.
- **Offline:** nothing uses the network.
- **Permission denied:** N/A: it asks for none.

### Data and Migrations

No migration. New names in the table `setting`: `weight_unit`, `rest_seconds` and `theme`.

### Permissions and Privacy

None.

### Offline Behavior

There is no network call.

### Android Versions

The ones that Expo SDK 58 supports.

## Risks / Trade-offs

- [With a theme other than the one of the phone, the system bars can take a moment to change when the app opens] → it has to be seen on a phone.
- [A weight in kilograms has decimals in pounds] → it is what was lifted. New weights are typed in pounds and shown as typed.
