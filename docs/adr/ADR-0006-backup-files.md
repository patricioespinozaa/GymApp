# ADR-0006 — Backup as a file that the user sends

| field | value |
|---|---|
| **Status** | `accepted` |
| **Date** | 2026-12-26 |
| **Author** | patricioespinozaa |
| **Origin** | [F0006](../features/F0006-export-and-import.md) |

## Context

ADR-0003 keeps the data on the phone and leaves its backup open. The user needs a way to take the data to another phone, without an account and without a server.

## Decision

We write everything to one JSON file and give it to the share sheet of Android. We use `expo-file-system` to write, pick and read the file, and `expo-sharing` to open the share sheet. Both are modules of Expo and work in Expo Go.

## Alternatives considered

| alternative | for | against |
|---|---|---|
| The automatic backup of Android | nothing to do | the user cannot see it, move it or trust that it is recent |
| A server with accounts | always up to date | cost, sign-in, and training data outside the phone |
| `Share` of React Native | no new module | on Android it only shares text, not a file |
| `expo-document-picker` | the usual module to pick a file | `expo-file-system` already picks one |

## Consequences

- **Positive:** the data can be read without the app, and moved to any place.
- **Costs:** one more native module, and `expo-file-system` becomes a direct dependency. The user has to remember to export.
- **What to update:** `docs/architecture.md`.
