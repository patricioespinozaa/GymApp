# design-system Specification

## Purpose

How the app looks and how its shared controls behave, so that it can be read and used with one hand in a gym, in both themes and with any text size.

## Requirements

### Requirement: Theme of the phone
R-01: The app SHALL use its dark theme when the phone uses dark mode and its light theme otherwise, and SHALL change while it is open.

#### Scenario: The phone changes to dark mode
- **WHEN** the app is open in light mode and the phone changes to dark mode
- **THEN** the screen and the system bars change to the dark theme without a restart

### Requirement: Readable text
R-02: Text SHALL have a contrast of at least 4.5:1 with its background in both themes, and the edges of controls at least 3:1. A button, chip or key that shows its own text or icon needs no edge: that text or icon SHALL meet the contrast instead.

#### Scenario: Secondary text on a finished set
- **WHEN** a finished set shows the previous result in secondary color
- **THEN** its contrast with the background of the row is at least 4.5:1 in both themes

### Requirement: Fonts without a connection
R-03: The app SHALL show its own fonts without a connection, and SHALL still open if they fail to load.

#### Scenario: First start in airplane mode
- **WHEN** the installed app is opened for the first time in airplane mode
- **THEN** the texts use the fonts of the app

#### Scenario: A font cannot be read
- **WHEN** loading the fonts fails
- **THEN** the app opens with the font of the phone

### Requirement: Reachable controls
R-04: Every control SHALL have an accessible name, state its role and have a touch area of at least 48 × 48 dp.

#### Scenario: Screen reader on a check box
- **WHEN** a screen reader reaches the check box of the third set, not done
- **THEN** it announces "Serie 3 hecha" as an unchecked check box

### Requirement: States of a set
R-05: A set row SHALL tell apart pending, current, done and failed without relying on color alone.

#### Scenario: A set could not be saved
- **WHEN** a set is in the failed state
- **THEN** its box is unchecked, its values stay visible and the row says "No se guardó. Toca la casilla para reintentar."

#### Scenario: The next set
- **WHEN** a set is the current one
- **THEN** its row starts with a bar and a screen reader says "Serie 3, en curso"

### Requirement: Typing a number
R-06: The number pad SHALL accept digits, one decimal comma with up to two decimals where decimals are allowed, and SHALL ignore any key that would leave a value that is not valid.

#### Scenario: Weight with decimals
- **WHEN** the user presses 7, comma, 5
- **THEN** the value is "7,5"

#### Scenario: Second comma
- **WHEN** the value is "7,5" and the user presses the comma
- **THEN** the value is still "7,5"

#### Scenario: Repetitions
- **WHEN** the pad is used for repetitions
- **THEN** it has no comma key

### Requirement: Large system text
R-07: Controls SHALL grow with the text size of the phone without cutting their labels.

#### Scenario: Text at twice the size
- **WHEN** the phone uses its largest text size
- **THEN** the label of a button is shown whole and the button is taller
