# ADR-0003 — Workouts live in a database on the phone

| field | value |
|---|---|
| **Status** | `accepted` |
| **Date** | 2026-12-26 |
| **Author** | patricioespinozaa |
| **Origin** | project setup |

## Context

Workouts are entered in a gym, often with a poor connection, and the history is what
gives the app its value. Losing one set in the middle of a workout is a serious failure.

## Decision

1. The phone holds the main copy, in SQLite (`expo-sqlite`). The first version has no
   account and no server.
2. Each set is written when it is entered. A workout in progress survives closing the app.
3. The shape of the database changes only through numbered migrations, which are never
   edited once released.
4. An export to a file ships early, because there is no copy outside the phone.

## Alternatives considered

| alternative | for | against |
|---|---|---|
| Server first (Firebase, Supabase) | several phones, automatic copy | account, cost and privacy duties from day one |
| Key-value storage | simpler | history and progress need queries over many sets |

## Consequences

- **Positive:** fast, private and usable without a connection.
- **Costs:** a lost phone loses the history unless it was exported. Sync needs its own ADR.
