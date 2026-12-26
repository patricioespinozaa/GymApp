# Design

## Context

See `proposal.md` for the motivation. There is no code besides an empty route. The visual reference is the GymApp design system that the owner keeps; its values are copied in `src/shared/theme/tokens.ts`, which is the source for the code.

## Goals / Non-Goals

**Goals:** one place for each value; components that receive data and callbacks and decide no rule of the app; everything can be tried in the gallery.

**Non-Goals:** a component library for other apps; themes chosen by the user.

## Decisions

| folder | owns | imports |
|---|---|---|
| `src/shared/theme/` | tokens, fonts and `useTheme` | React Native |
| `src/shared/ui/` | components, and the shell that loads the fonts and gives the theme | `theme/`, `lib/` |
| `src/shared/lib/` | formatting and typing of numbers | nothing |
| `src/features/component-gallery/ui/` | the temporary "Componentes" screen | `shared/` |
| `src/app/` | root layout and the route of the gallery | the feature's `index.ts`, `ui/app-shell` |

- **Plain `StyleSheet` and a `useTheme` hook**, not a styling library. Two themes and a dozen components do not pay for another dependency.
- **Numbers are kept as the text the user typed** ("7,") until they are saved. A pure function applies each key, so the rules are tested without a screen.
- **Own number pad**, not the system keyboard: it keeps the previous result in sight and its keys are 60 dp high.
- **`lucide-react-native` with `react-native-svg`** for icons. Each icon is imported from its own file, so the bundle has only the ones in use. ADR-0004 compares the alternatives.
- **`@expo-google-fonts/barlow` and `-condensed`** hold the font files. Only four are imported.
- **`expo-navigation-bar`** gives the Android buttons at the bottom the theme of the phone. `expo-status-bar` only reaches the top bar. ADR-0005 has the reasons.
- **The largest styles have a limit when the text of the phone grows.** The value being typed keeps its 72 dp, figures and the columns of a set stop at 1.3 times and titles at 1.5: beyond that "12,25" would not fit. The rest has no limit.
- **Android only.** The web export is used to look at the screens while there is no emulator, so `app.json` exports it as a single page, without a server.

### User Experience

- **View:** "Componentes", one scrolling screen with every component and its states. It is replaced by "Hoy" when that view exists.
- **Components:** all of them.
- **Empty, loading, error, offline, permission denied:** N/A, the screen has fixed content. The failed state of a set is one of the examples. While the fonts load, the splash screen stays.

### Data and Migrations

N/A: nothing is stored.

### Permissions and Privacy

N/A: no permission and no personal data.

### Offline Behavior

Fonts and icons are in the bundle. There is no network call.

### Android Versions

The ones that Expo SDK 58 supports. No API depends on the version.

## Risks / Trade-offs

- [The values live in the design and in the code] → `tokens.ts` says where they come from, and a test checks the contrast.
- [The gallery could reach users] → it is the start screen only until "Hoy" replaces it, and nothing is released before.
