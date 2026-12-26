# plates Specification

## Purpose

Which plates to load on each side of a bar or a dumbbell, with the ones that the user has.

## Requirements

### Requirement: Plates of the user
R-38: The user SHALL be able to save which plates they have, how many of each weight, and what the empty bar and the empty dumbbell weigh. Two entries SHALL NOT have the same weight.

#### Scenario: Add plates
- **WHEN** the user adds 4 plates of 1,25 kg
- **THEN** "Mis discos" shows "1,25 kg" with "4 discos"

#### Scenario: Weight in the list
- **WHEN** the user adds plates of a weight that is already there
- **THEN** they are not saved and the form says so

### Requirement: Plates of a set
R-39: For an exercise that is loaded with plates, "Anotar serie" SHALL show the plates of each side for the weight that is typed, counting the empty bar or dumbbell and using no more plates than the user has. If the weight cannot be reached, it SHALL say the closest ones. It SHALL show nothing for the other exercises, nor without plates.

#### Scenario: Two dumbbells
- **WHEN** the user has 4 plates of 1,5 kg and 4 of 1,25 kg, and types 5,5 kg in an exercise with two dumbbells
- **THEN** it shows "Discos por lado: 1,5 + 1,25"

#### Scenario: Not enough plates
- **WHEN** the user has 2 plates of 5 kg and types 10 kg in an exercise with two dumbbells
- **THEN** it says that the weight cannot be reached with those plates

#### Scenario: Machine
- **WHEN** the exercise is not loaded with plates
- **THEN** no plates are shown
