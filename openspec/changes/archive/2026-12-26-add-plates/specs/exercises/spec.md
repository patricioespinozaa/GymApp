# Spec Delta

## MODIFIED Requirements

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
