# ADR-0005 — System navigation bar styled with expo-navigation-bar

| field | value |
|---|---|
| **Status** | `accepted` |
| **Date** | 2026-12-26 |
| **Author** | patricioespinozaa |
| **Origin** | [F0001](../features/F0001-design-system.md) |

## Context

The app draws behind the Android navigation bar and changes its theme while it is open. `expo-status-bar` only styles the top bar, so the back and home buttons keep the color of the old theme and can disappear against the screen.

## Decision

We use `expo-navigation-bar`, the module of Expo for this bar, with the style that follows the phone. Its `enforceContrast` option is off, as its documentation asks for the style to have an effect.

## Alternatives considered

| alternative | for | against |
|---|---|---|
| Leave the bar as it starts | nothing to install | the buttons can be unreadable after a theme change |
| Restart the screen on a theme change | no dependency | a workout in progress would close |
| Own native module | no dependency | native code to maintain for one call |

## Consequences

- **Positive:** both system bars follow the theme.
- **Costs:** one more native module. Each screen has to keep its controls above the bar, which has no background of its own.
