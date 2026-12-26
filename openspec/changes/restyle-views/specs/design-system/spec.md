# Spec Delta

## ADDED Requirements

### Requirement: What to do now
R-27: A view with a next step SHALL show it in a lit panel, and SHALL NOT have more than one. The panel SHALL also say in words what it is.

#### Scenario: The routine that is due
- **WHEN** the user opens "Hoy" with routines and no workout in progress
- **THEN** the lit panel says "Te toca", with the name of the routine and "Empezar"

#### Scenario: During a workout
- **WHEN** a workout has sets left to do
- **THEN** the current set is in the lit panel and the other sets are not

## MODIFIED Requirements

### Requirement: Readable text
R-02: Text SHALL have a contrast of at least 4.5:1 with its background in both themes, including the clearest part of the lit panel, and the edges of controls at least 3:1. A button, chip or key that shows its own text or icon needs no edge: that text or icon SHALL meet the contrast instead.

#### Scenario: Secondary text on a finished set
- **WHEN** a finished set shows the previous result in secondary color
- **THEN** its contrast with the background of the row is at least 4.5:1 in both themes

#### Scenario: Secondary text on the lit panel
- **WHEN** the current set shows the previous result in secondary color
- **THEN** its contrast with the clearest part of the panel is at least 4.5:1 in both themes

### Requirement: States of a set
R-05: The app SHALL tell apart a pending, current, done and failed set without relying on color alone.

#### Scenario: A set could not be saved
- **WHEN** a set is in the failed state
- **THEN** it is not marked, its values stay visible and it says "No se guardó" and what to press to try again

#### Scenario: The next set
- **WHEN** a set is the current one
- **THEN** it has a panel of its own that says "Serie 3 de 3" and a button "Marcar serie"
