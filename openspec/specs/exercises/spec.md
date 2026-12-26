# exercises Specification

## Purpose

The library of exercises that routines and workouts are made of.

## Requirements

### Requirement: Starting library
R-10: The library SHALL have common exercises for every muscle group the first time the app opens.

#### Scenario: First start
- **WHEN** the app is opened for the first time
- **THEN** "Ejercicios" lists exercises of each muscle group

### Requirement: Finding an exercise
R-11: The user SHALL be able to filter the library by text and by muscle group. The text SHALL ignore capitals and accents, and match its words in any order.

#### Scenario: Text without accents
- **WHEN** the user types "triceps copa"
- **THEN** "Copa de tríceps" is in the list

#### Scenario: Nothing matches
- **WHEN** no exercise matches
- **THEN** the list says so and offers to create an exercise with the text that was typed

### Requirement: Own exercises
R-12: The user SHALL be able to create and change exercises, each with a name, a muscle group, whether it is measured in repetitions or seconds, whether it is done one side at a time and whether its plates go on a bar, on one dumbbell, on two or nowhere. Two exercises SHALL NOT have the same name. The measure SHALL NOT change while a routine or a workout uses the exercise, because its numbers would mean something else.

#### Scenario: Name in use
- **WHEN** the user saves an exercise named "pullover" and "Pullover" exists
- **THEN** it is not saved and the form says "Ya tienes un ejercicio con ese nombre"

#### Scenario: Measure in use
- **WHEN** the user opens an exercise that a routine or a workout uses
- **THEN** the form says how it is measured and that it cannot be changed

#### Scenario: Starting library
- **WHEN** the user opens "Press de banca con barra", which comes with the app
- **THEN** its plates go on a bar

### Requirement: Deleting an exercise
R-13: The user SHALL be able to delete an exercise after confirming it. The app SHALL NOT delete one that a routine or a workout uses.

#### Scenario: In use
- **WHEN** the user deletes an exercise of the routine "Torso"
- **THEN** it stays and the app says that it is in "Torso"

#### Scenario: With recorded sets
- **WHEN** the user deletes an exercise that is in a workout
- **THEN** it stays and the app says that it has recorded sets
