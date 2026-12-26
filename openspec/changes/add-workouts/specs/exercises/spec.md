# Spec Delta

## MODIFIED Requirements

### Requirement: Own exercises
R-12: The user SHALL be able to create and change exercises, each with a name, a muscle group, whether it is measured in repetitions or seconds and whether it is done one side at a time. Two exercises SHALL NOT have the same name. The measure SHALL NOT change while a routine or a workout uses the exercise, because its numbers would mean something else.

#### Scenario: Name in use
- **WHEN** the user saves an exercise named "pullover" and "Pullover" exists
- **THEN** it is not saved and the form says "Ya tienes un ejercicio con ese nombre"

#### Scenario: Measure in use
- **WHEN** the user opens an exercise that a routine or a workout uses
- **THEN** the form says how it is measured and that it cannot be changed

### Requirement: Deleting an exercise
R-13: The user SHALL be able to delete an exercise after confirming it. The app SHALL NOT delete one that a routine or a workout uses.

#### Scenario: In use
- **WHEN** the user deletes an exercise of the routine "Torso"
- **THEN** it stays and the app says that it is in "Torso"

#### Scenario: With recorded sets
- **WHEN** the user deletes an exercise that is in a workout
- **THEN** it stays and the app says that it has recorded sets
