# history Specification

## Purpose

Looking up past workouts and how each exercise goes.

## Requirements

### Requirement: Workouts of a month
R-28: The app SHALL show, for each month, the days with a finished workout and the list of those workouts, and SHALL let the user move to the months that have older ones.

#### Scenario: Another month
- **WHEN** the user is in December and moves to the previous month
- **THEN** the app shows the days and the workouts of November

#### Scenario: Limits
- **WHEN** the current month is on screen and there are no older workouts
- **THEN** the user cannot move to the next month nor to the previous one

### Requirement: Deleting a workout
R-29: The user SHALL be able to delete a finished workout after confirming it.

#### Scenario: Confirmed
- **WHEN** the user deletes a workout and confirms it
- **THEN** it is no longer in "Historial", nor counts for the progress of its exercises

### Requirement: Progress of an exercise
R-30: The app SHALL show the best weight and the best set of an exercise, and each session with its marked sets, newest first. From a session the user SHALL be able to open its workout.

#### Scenario: Never trained
- **WHEN** the user opens an exercise without recorded sets
- **THEN** the view says that its progress will be there after the first workout

### Requirement: Chart of an exercise
R-31: With two sessions or more, the app SHALL draw the best weight of each session over time, leaving out the ones without weight. Until two sessions have weight, it SHALL draw the most repetitions or seconds of all of them. The chart SHALL have a text that says the first and the last value with their dates.

#### Scenario: Weight that goes up
- **WHEN** the best weights of two sessions are 4 kg and 5,5 kg
- **THEN** the line goes up from 4 to 5,5 and a screen reader says both with their dates
