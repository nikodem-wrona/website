# Email Conversion Specification

## Purpose

Defines a direct, low-friction contact experience that lets qualified prospects use or copy the public email address without submitting personal data through a form.

## Requirements

### Requirement: Visible and consistent contact address
The public contact email address SHALL be displayed as text in the contact section and SHALL be identical wherever it is used by contact actions elsewhere on the page.

#### Scenario: Visitor looks for contact details
- **WHEN** a visitor reaches the contact section
- **THEN** the public email address is visible and can be manually selected even if scripts are unavailable

### Requirement: Native email-client action
The hero and contact areas SHALL provide email actions that use a valid `mailto:` destination for the configured public address.

#### Scenario: Visitor opens an email client
- **WHEN** a visitor activates an "Email Nikodem" or "Open email client" action
- **THEN** the browser invokes the operating system's registered email handler with the configured public address as the recipient

### Requirement: Copy-email interaction
The contact area SHALL provide a keyboard-operable control that attempts to copy only the configured email address to the clipboard and reports the result without changing page location.

#### Scenario: Clipboard copy succeeds
- **WHEN** a visitor activates "Copy email" and clipboard access succeeds
- **THEN** the configured email address is placed on the clipboard and a visible, programmatically announced success message is shown

#### Scenario: Clipboard copy fails
- **WHEN** a visitor activates "Copy email" and clipboard access is unavailable or denied
- **THEN** the page preserves the visible address and displays a programmatically announced message telling the visitor to copy it manually

### Requirement: No contact form
The V1 page SHALL NOT collect or submit prospect details through an on-site contact form.

#### Scenario: Visitor chooses how to make contact
- **WHEN** a visitor reviews the contact section
- **THEN** the available paths are direct email actions and the visible address rather than form fields or a form submission workflow
