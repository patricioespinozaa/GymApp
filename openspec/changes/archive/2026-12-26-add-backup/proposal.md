# Proposal

Tracked by the feature record [F0006](../../../docs/features/F0006-export-and-import.md).

## Why

The data lives only on one phone (ADR-0003). Losing the phone, or changing it, loses every workout.

## What Changes

- "Ajustes", opened from the top of "Hoy", with the backup.
- "Exportar todo" writes routines, exercises and workouts to one file and opens the share sheet of Android, where the user chooses where to send it.
- "Importar una copia" reads a file, says what it has and, after a confirmation, replaces what is in the app. It takes files of older versions.

This change adds one view, "Ajustes", and a button in "Hoy".

**Out of scope:** automatic copies, a server, joining two copies, reading files of other apps, and other settings such as the theme or the plates.

## Capabilities

### New Capabilities

- `backup`: taking everything out of the phone and back.

### Modified Capabilities

None.

## Impact

- New feature `src/features/backup/` and migration 3, with a table for settings.
- New dependencies: `expo-sharing` and `expo-file-system` (ADR-0006). Expo Go has both.
- The file leaves the phone only when the user sends it.
