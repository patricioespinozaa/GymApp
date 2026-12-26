# Design

## Context

See `proposal.md` for the motivation. ADR-0003 keeps the data on the phone and leaves the backup to a later change, which is this one.

## Goals / Non-Goals

**Goals:** no import can leave the data half written; a file exported today can be imported by any later version.

**Non-Goals:** encryption; joining the data of two phones.

## Decisions

| folder | owns | imports |
|---|---|---|
| `src/features/backup/domain/` | the shape of the file and reading it | nothing |
| `src/features/backup/data/backup-store.ts` | taking the tables out and putting them back | `shared/platform` |
| `src/features/backup/data/backup-file.ts` | writing, sharing and picking the file | `expo-file-system`, `expo-sharing` |
| `src/features/backup/ui/` | "Ajustes" | `shared/` |
| `src/shared/platform/open-database.ts` | a database in memory, to bring old files up to date | `expo-sqlite` |

- **JSON with the rows of each table,** not a copy of the database file. Anyone can open it and take their data elsewhere, and the tests can check it without a phone.
- **The file says which version of the database wrote it.** An older one is loaded in memory at that version, goes through the same migrations as the app, and only then replaces the data. There is no second way to convert old data.
- **The replacement is one transaction.** If a row does not fit, everything stays as it was.
- **All the rows of a table go in one statement.** One for each row takes seconds with years of workouts.
- **A file has to be whole.** It is refused if it lacks a table or a column that its version has.
- **The tables are read from the database,** so a new one is in the backup without remembering it. `setting` is left out: it belongs to the phone.
- **Import replaces, it does not join.** Joining needs a rule for each conflict, and the case to solve is a new phone. The dialog says how much there is on each side.
- **Any type of file can be picked,** because some apps lose the type of a JSON file. The content is checked instead.
- **"Último archivo creado"** and not "last copy": Android does not say if the user sent the file. The date is saved after the share sheet closes without an error.

### User Experience

- **View:** "Ajustes".
- **Components:** ScreenHeader, ListRow with an icon of its own, and AppText.
- **Loading:** the row that was pressed says that it is creating the file or importing. Another press does nothing until it ends.
- **Error:** a dialog says that the file could not be created, that it is not from this app, that a newer version wrote it, or that it could not be read. It always says that nothing changed.
- **Empty:** without workouts, it can be exported all the same.
- **Offline:** creating and reading the file needs no connection.
- **Permission denied:** N/A: the system picker and the share sheet need no permission.

### Data and Migrations

Migration 3 creates `setting`, a list of names and values, and an index on the set that started the rest of a workout. The existing rows do not change. A test opens data of version 2, and another imports a file of version 1.

### Permissions and Privacy

The file has every workout, without encryption. "Ajustes" says that it goes where the user sends it. The app sends nothing by itself.

### Offline Behavior

There is no network call.

### Android Versions

The ones that Expo SDK 58 supports. Nothing depends on the version.

## Risks / Trade-offs

- [Importing the wrong file replaces good data] → the dialog compares both sides and asks first.
- [A file is only as recent as the last time] → "Ajustes" says when it was. Reminders can come later.
