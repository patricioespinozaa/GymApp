# Spec Delta

## MODIFIED Requirements

### Requirement: Theme of the phone
R-01: Unless the user chose a theme (R-37), the app SHALL use its dark theme when the phone uses dark mode and its light theme otherwise, and SHALL change while it is open.

#### Scenario: The phone changes to dark mode
- **WHEN** the app is open in light mode and the phone changes to dark mode
- **THEN** the screen and the system bars change to the dark theme without a restart
