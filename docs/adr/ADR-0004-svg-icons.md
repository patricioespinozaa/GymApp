# ADR-0004 — Icons drawn with react-native-svg

| field | value |
|---|---|
| **Status** | `accepted` |
| **Date** | 2026-12-26 |
| **Author** | patricioespinozaa |
| **Origin** | [F0001](../features/F0001-design-system.md) |

## Context

The design system uses Lucide icons, with a 2 dp stroke in the color of the text. The progress view will also need to draw a line chart. React Native cannot draw vector shapes by itself.

## Decision

We use `react-native-svg`, at the version that Expo recommends, and `lucide-react-native` for the icons. Expo Go includes the native part, so trying the app still needs no build.

## Alternatives considered

| alternative | for | against |
|---|---|---|
| Icon font (`@expo/vector-icons`) | no new native code | another drawing style; no use for charts |
| PNG images | nothing to install | several sizes per icon; charts still unsolved |
| `react-native-skia` | very fast drawing | much larger app for a few icons and one chart |

## Consequences

- **Positive:** the icons match the design, and charts need no other library.
- **Costs:** one more native module to update with each Expo version.
