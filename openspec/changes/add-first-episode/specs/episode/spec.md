## ADDED Requirements

### Requirement: Drawings stay hidden until asked for
An episode page SHALL hide the starter drawing and others' drawings until the visitor chooses to see them.

#### Scenario: Opening an episode
- **WHEN** a visitor opens an episode page
- **THEN** no drawing is shown until they press the reveal button

### Requirement: Only consented drawings are published
The build SHALL fail if a listed drawing has no recorded parent consent.

#### Scenario: Missing consent
- **WHEN** a drawing is listed without consent
- **THEN** the check fails and names the file
