# ADR-0002 — Expo and TypeScript, organized by feature

| field | value |
|---|---|
| **Status** | `proposed` |
| **Date** | 2026-12-26 |
| **Author** | patricioespinozaa |
| **Origin** | project setup |

## Context

The app is for Android and records gym workouts: mostly forms, lists, a rest timer and
charts. One person maintains it with AI assistants. An iPhone version is not planned.

## Decision

We use React Native with Expo, Expo Router and TypeScript in strict mode. The code follows
the layers in [`architecture.md`](../architecture.md).

## Alternatives considered

| alternative | for | against |
|---|---|---|
| Kotlin with Jetpack Compose | direct access to everything in Android; best for widgets and watches | needs Android Studio to build and try changes; no path to iPhone |
| Flutter | consistent drawing, one codebase | another language (Dart) and ecosystem |
| Installable website | no store | limited timers, notifications and storage |

## Consequences

- **Positive:** changes can be tried on a phone without Android Studio, and
  an iPhone version stays possible.
- **Costs:** Expo publishes several versions a year, and each one asks for an update.
- **Review it if** a watch app or home screen widgets become central.
