# workouts Specification

## Purpose

Recording what the user does in the gym, set by set, without losing any.

## Requirements

### Requirement: Starting a workout
R-19: The user SHALL be able to start a workout from a routine or without one, and add exercises to it. There SHALL be one workout in progress at most.

#### Scenario: From a routine
- **WHEN** the user starts "Torso", which has 3 sets of "Pullover" with 7,5 kg
- **THEN** the workout has "Pullover" with 3 sets to do, filled in with 7,5 kg

#### Scenario: One in progress
- **WHEN** a workout is in progress and the user opens a routine
- **THEN** its button says "Seguir entrenando" and opens the workout in progress

### Requirement: The last time in sight
R-20: Each set SHALL show what was done in the same set of the last finished workout with that exercise, and SHALL come filled in with it. An exercise that appears more than once SHALL keep each appearance apart.

#### Scenario: Second workout
- **WHEN** the last time the first set of "Pullover" was 7,5 kg for 12 repetitions
- **THEN** the first set shows "7,5 × 12" as the last time and is filled in with 7,5 kg and 12

### Requirement: No set is lost
R-21: The app SHALL save each set when it is marked or changed, and SHALL keep the workout in progress after being closed.

#### Scenario: Closed in the middle
- **WHEN** the app is closed after two sets are marked and is opened again
- **THEN** "Hoy" offers to go on with the workout, and both sets are marked

### Requirement: Recording a set
R-22: The user SHALL be able to change the weight and the repetitions or seconds of a set, add sets and remove them. A new weight SHALL pass to the sets still to do that come after it in the exercise and had the same weight. A set without repetitions or seconds SHALL NOT be marked. The app SHALL ask before removing a marked set.

#### Scenario: More weight
- **WHEN** three sets have 5 kg and the user records the first one with 5,5 kg
- **THEN** that set is marked and the other two are filled in with 5,5 kg

### Requirement: Rest between sets
R-23: After a set is marked, the app SHALL count the rest of its exercise. The user SHALL be able to add or take away 15 seconds and to skip it. The count SHALL be right after leaving the app, and the phone SHALL vibrate when it ends with the workout on screen. Unmarking or removing the set that started the rest SHALL stop it.

#### Scenario: Leaving the app
- **WHEN** a rest of 90 seconds starts, the user leaves the app for 60 seconds and comes back
- **THEN** 30 seconds are left

### Requirement: Finishing a workout
R-24: The user SHALL be able to finish the workout, which keeps the marked sets, and to discard it. The app SHALL ask before leaving out sets that are not marked and before discarding.

#### Scenario: Sets left to do
- **WHEN** the user finishes with 2 sets not marked and confirms it
- **THEN** the workout is saved without them

#### Scenario: Nothing marked
- **WHEN** the user finishes without any marked set
- **THEN** the app offers to discard it, and does not save an empty workout

### Requirement: Summary
R-25: A finished workout SHALL show its time, its sets, its volume and the marked sets of each exercise. It SHALL show a new mark when the best set of an exercise, by weight and then by repetitions or seconds, is better than all the earlier ones.

#### Scenario: New mark
- **WHEN** the best set until now was 5,5 kg for 10 and the user records 5,5 kg for 11
- **THEN** the summary shows it as a new mark

#### Scenario: First time
- **WHEN** an exercise is done for the first time
- **THEN** there is no mark for it

### Requirement: What comes next
R-26: "Hoy" SHALL offer the routine that follows the last one trained, in the order of the list, the days trained this week and the last three workouts.

#### Scenario: After the last routine
- **WHEN** the last workout was the last routine of the list
- **THEN** "Hoy" offers the first one
