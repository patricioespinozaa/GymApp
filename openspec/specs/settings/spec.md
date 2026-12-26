# settings Specification

## Purpose

What the user can change in the app: the unit of the weights, the rest and the theme.

## Requirements

### Requirement: Weight unit
R-35: The user SHALL be able to see and type every weight in kilograms or in pounds. Changing the unit, or saving a set or a goal without changing its weight, SHALL NOT change the weight that was saved.

#### Scenario: Pounds
- **WHEN** the user chooses pounds and records a set with 45
- **THEN** the set shows "45" and the summary and the progress are in pounds

#### Scenario: Going back to kilograms
- **WHEN** a set was recorded with 5,5 kg, the user changes to pounds, opens the set and saves it, and goes back to kilograms
- **THEN** the set still has 5,5 kg

### Requirement: Rest of new exercises
R-36: The user SHALL be able to choose the rest that an exercise gets when it is added to a routine or to a workout. It SHALL NOT change the exercises that were already there.

#### Scenario: Two minutes
- **WHEN** the user chooses 2:00 and adds an exercise to a routine
- **THEN** the exercise has 2:00 of rest, and the ones that were there keep theirs

### Requirement: Theme
R-37: The user SHALL be able to choose the light or the dark theme, or to follow the phone. The choice SHALL stay after closing the app.

#### Scenario: Always dark
- **WHEN** the user chooses the dark theme, closes the app and opens it with the phone in light mode
- **THEN** the app is dark
