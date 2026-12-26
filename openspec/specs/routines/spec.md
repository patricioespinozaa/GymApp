# routines Specification

## Purpose

Lists of exercises that the user repeats, with what to do in each one.

## Requirements

### Requirement: Routines without a limit
R-14: The user SHALL be able to create, rename, copy and delete routines, and the app SHALL NOT limit how many there are. Deleting SHALL ask for confirmation.

#### Scenario: Copy
- **WHEN** the user copies "Torso"
- **THEN** there is a "Torso (copia)" with the same exercises and goals, and changing one does not change the other

### Requirement: Adding exercises
R-15: The user SHALL be able to add several exercises at once to a routine. They SHALL go to the end, in the order in which they were chosen, with a goal to start from.

#### Scenario: Two at once
- **WHEN** the user chooses "Pullover" and then "Aperturas", and adds them
- **THEN** the routine ends with "Pullover" and "Aperturas", in that order

### Requirement: Order of the exercises
R-16: The user SHALL be able to move an exercise up and down in a routine, and to remove it.

#### Scenario: Move up
- **WHEN** the user moves the second exercise up
- **THEN** it is the first one, and it still is after opening the app again

### Requirement: Goal of an exercise
R-17: Each exercise of a routine SHALL have a number of sets, a range of repetitions or seconds, an optional weight in the unit of the user and a rest. The app SHALL NOT save a goal without sets, without repetitions or whose range goes backwards.

#### Scenario: Weight with decimals
- **WHEN** the user saves 3 sets of 8 to 12 with 5,5 kg and 120 seconds of rest
- **THEN** the routine shows "3 × 8 a 12 · descanso 2:00" and "5,5 kg"

#### Scenario: Range that goes backwards
- **WHEN** the user saves from 12 to 8 repetitions
- **THEN** it is not saved and the view says what to change

### Requirement: Size of a routine
R-18: A routine SHALL show how many exercises and sets it has and about how long it takes.

#### Scenario: Estimate
- **WHEN** a routine has 3 sets of 8 to 12 repetitions with 2 minutes of rest
- **THEN** it shows "1 ejercicio · 3 series · cerca de 10 min"
