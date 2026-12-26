# Spec Delta

## MODIFIED Requirements

### Requirement: Goal of an exercise
R-17: Each exercise of a routine SHALL have a number of sets, a range of repetitions or seconds, an optional weight in the unit of the user and a rest. The app SHALL NOT save a goal without sets, without repetitions or whose range goes backwards.

#### Scenario: Weight with decimals
- **WHEN** the user saves 3 sets of 8 to 12 with 5,5 kg and 120 seconds of rest
- **THEN** the routine shows "3 × 8 a 12 · descanso 2:00" and "5,5 kg"

#### Scenario: Range that goes backwards
- **WHEN** the user saves from 12 to 8 repetitions
- **THEN** it is not saved and the view says what to change
