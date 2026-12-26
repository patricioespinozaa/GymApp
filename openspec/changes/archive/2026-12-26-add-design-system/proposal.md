# Proposal

Tracked by the feature record [F0001](../../../docs/features/F0001-design-system.md).

## Why

The app has no look of its own, so each screen would invent colors, sizes and controls. The workflow asks for a design system before the first view, and the views of the first version are next.

## What Changes

- Tokens for color, type, spacing, corners and sizes, with a dark and a light theme.
- Barlow and Barlow Condensed ship inside the app.
- The components that the first views need: Button, IconButton, SetRow, ValueField, NumberPad, PlateStack, RestTimer, ListRow, SearchField, Chip, Stat and TabBar.
- A temporary start screen, "Componentes", that shows them all so they can be checked on a phone.

This change adds views: the components and the gallery.

**Out of scope:** the screens of the app, storage, the countdown itself, working out which plates to load, a logo.

## Capabilities

### New Capabilities

- `design-system`: how the app looks and how its shared controls behave, in both themes and with any text size.

### Modified Capabilities

None.

## Impact

- New code in `src/shared/theme/`, `src/shared/ui/`, `src/shared/lib/` and `src/features/component-gallery/`.
- New dependencies: `react-native-svg`, `lucide-react-native` and two font packages. See `design.md` and ADR-0004.
- `app.json` follows the theme of the phone again.
