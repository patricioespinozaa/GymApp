# storage Specification

## Purpose

How the data of the app is kept on the phone, so that nothing the user wrote is lost.

## Requirements

### Requirement: Data on the phone
R-08: The app SHALL keep exercises and routines in a database on the phone, and SHALL read and change them without a connection. If a change cannot be saved, it SHALL say so and leave the data as it was.

#### Scenario: The app is closed
- **WHEN** the user creates a routine in airplane mode, closes the app and opens it again
- **THEN** the routine is there

#### Scenario: No free space
- **WHEN** saving a form fails
- **THEN** the app says "No se pudo guardar" and the form stays open with what was typed

### Requirement: Updates keep the data
R-09: When a new version changes the shape of the database, the app SHALL keep everything saved by an older version. If the change fails, it SHALL leave the database as it was and say so.

#### Scenario: Opening data of an older version
- **WHEN** the app opens a database with an older shape
- **THEN** the shape is updated and the saved routines are still there

#### Scenario: The database cannot be opened
- **WHEN** opening or updating the database fails
- **THEN** the app says "No se pudieron abrir tus datos", deletes nothing and offers "Reintentar"
