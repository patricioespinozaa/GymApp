# Design

## Context

See `proposal.md` for the motivation. The first look came with F0001. The design of the second version, with 13 views, was approved by the owner; the first one is kept outside the repository and in the history of `tokens.ts`.

## Goals / Non-Goals

**Goals:** the approved look in every view that exists; the next step readable at arm's length.

**Non-Goals:** choosing between both looks in the app; changing what the app does.

## Decisions

| folder | owns | imports |
|---|---|---|
| `src/shared/theme/` | the new tokens, the colors of the lit panel and `LitContext` | React Native |
| `src/shared/ui/` | `Panel`, `LitPanel`, `ProgressStrip`, `CurrentSet` and the restyled controls | `theme/`, `lib/` |
| `src/features/routines/ui/` | `RoutineFacts`, used by "Hoy" too | `shared/` |
| `src/features/workouts/ui/` | which routine is due, given to "Rutinas" by its route | `shared/`, `features/routines` |

- **Same token names, new values.** Views keep asking for `accent` or `surface`, so the change stays in `theme/` and `ui/`.
- **`LitPanel` changes the secondary color of what is inside it** through a context. The light makes its ground clearer, and the usual secondary color would drop below 4.5:1 there. No view has to remember it.
- **The gradients are drawn with `react-native-svg`**, which is already in the app. `expo-linear-gradient` has no radial gradient and would be one more native module.
- **One lit panel per view.** If everything is lit, nothing is.
- **The current set has a button instead of a check box.** It is the main action of the view, so it takes the whole width. The other sets keep their check box, to mark them out of order or to undo.
- **The route of "Rutinas" passes the routine that is due.** `workouts` uses `routines`, so `routines` cannot ask it.
- **Weights 300 to 600, one file each.** Six files instead of four, about 90 KB more.

### User Experience

- **Views:** all that exist: "Hoy", the workout, "Anotar serie", the summary, routines, a routine, exercises and their forms.
- **Components:** new: Panel, LitPanel, ProgressStrip and CurrentSet. Restyled: Button, Chip, TabBar, RestTimer, NumberPad, ValueField, SearchField, TextField, SetRow, ScreenHeader and Stat. SetHeader goes away.
- **Error:** a current set that cannot be saved says "No se guardó. Toca «Marcar serie» para reintentar." in its panel. The other rows keep their message.
- **Empty, loading, offline, permission denied:** the same as before.

### Data and Migrations

N/A: nothing that is stored changes.

### Permissions and Privacy

N/A.

### Offline Behavior

The fonts are in the bundle.

### Android Versions

The glow around the strip of light is a shadow, which Android draws from version 9 on. Below it, the strip has no glow and nothing else changes.

## Risks / Trade-offs

- [A thin weight can be hard to read] → it is only used from 60 dp up, and captions are 500.
- [The other sets show less at once than the table] → they say the same in one line, and the current one is read from further away.
