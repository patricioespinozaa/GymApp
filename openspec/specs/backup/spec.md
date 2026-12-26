# backup Specification

## Purpose

Taking everything out of the phone, and putting it back.

## Requirements

### Requirement: Exporting everything
R-32: The user SHALL be able to export every exercise, routine and workout to one file and choose where to send it. The app SHALL NOT send it anywhere by itself. It SHALL show when the last file was created.

#### Scenario: Export
- **WHEN** the user presses "Exportar todo"
- **THEN** Android asks where to send a file with the date in its name, and "Ajustes" says that the last file was created today

### Requirement: Importing a file
R-33: The user SHALL be able to replace what is in the app with an exported file. The app SHALL first say what the file has and what will be lost, and ask. If anything fails, what was in the app SHALL stay as it was.

#### Scenario: A new phone
- **WHEN** the user imports a file with 2 routines and 30 workouts, and confirms it
- **THEN** the app has those routines and workouts, with the same sets, and nothing else

#### Scenario: Another file
- **WHEN** the user picks a file that this app did not write
- **THEN** the app says so and changes nothing

### Requirement: Files of other versions
R-34: The app SHALL import files written by older versions of itself. It SHALL refuse a file written by a newer one, and say that the app has to be updated.

#### Scenario: Older file
- **WHEN** the user imports a file of the first version of the database, which had no workouts
- **THEN** its exercises and routines are in the app, and a workout can be recorded
