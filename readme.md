# Label Mail

**A rule-based Gmail organization tool built with C++, Node.js, and JavaScript.**

Label Mail helps users organize their Gmail inbox by automatically categorizing and applying labels to emails based on customizable rules. The application follows a metadata-focused approach to email classification, avoiding the need to read email bodies.

**Version:** v1.0.0  
**Status:** Single-User MVP — Open for Testing and Feedback

---

## Features

- Google OAuth 2.0 authentication.
- Rule-based email categorization using a C++ engine.
- Custom rules with multiple conditions.
- AND/OR logical operations.
- Sender and subject-based classification.
- Automatic Gmail label creation and application.
- Configurable batch email processing.
- Gmail API pagination.
- Create, view, edit and delete rules.
- Persistent JSON-based rule storage.
- Email processing statistics.
- Lightweight browser-based interface.

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | HTML, CSS, JavaScript |
| Backend | Node.js, Express.js |
| Rule Engine | C++ |
| Authentication | Google OAuth 2.0 |
| Email Integration | Gmail API |
| Storage | JSON |
| Communication | REST API and JSON |

## System Architecture

```text
             Frontend
        HTML / CSS / JavaScript
                 |
              REST API
                 |
         Node.js / Express
                 |
     +-----------+-----------+
     |           |           |
  Gmail API   C++ Engine   JSON Storage
     |           |           |
  Metadata    Rule         User-defined
  & Labels    Matching     Rules
```

The Node.js backend handles authentication, Gmail API communication, rule management and email processing. The C++ engine independently evaluates email metadata against user-defined rules and returns matching categories.

## Prerequisites

Ensure the following are installed on your system:

- Node.js 20 or later
- npm
- Git
- A C++ compiler with C++17 support
- Visual Studio Code (recommended)
- Live Server extension for Visual Studio Code
- A Google account

The current version has primarily been developed and tested on Windows.

## Installation and Setup

### 1. Clone the Repository

Clone this repository using its GitHub clone URL:

```bash
git clone https://github.com/mbharatula/label-mail
cd label-mail
```

### 2. Install Backend Dependencies

Navigate to the Node.js gateway:

```bash
cd backend/node-gateway
npm install
```

### 3. Set Up the C++ Rule Engine

The backend communicates with the compiled C++ rule engine through standard input and output using JSON.

Ensure that the compiled executable is available at:

```text
backend/cpp-engine/build/email_engine.exe
```

If the executable is not included in the repository, compile the C++ engine using the project's build configuration and place the resulting executable at the specified location.

For Linux or macOS, compile the engine for your operating system and update the executable path in the Node.js engine bridge accordingly.

### 4. Configure Google OAuth

Each user must create their own Google OAuth credentials to connect Label Mail to their Gmail account.

1. Visit the [Google Cloud Console](https://console.cloud.google.com/).
2. Create a new Google Cloud project.
3. Navigate to **APIs & Services → Library**.
4. Search for the **Gmail API** and enable it.
5. Configure the OAuth consent screen.
6. Set the application's audience to **External** and keep it in Testing mode.
7. Add your Gmail account under **Test Users**.
8. Create an OAuth 2.0 Client ID compatible with the application's local authentication flow.
9. Download the OAuth client credentials JSON file.
10. Rename the downloaded file to `credentials.json`.

Place the credentials file in the location expected by the backend's `auth.js` configuration.

The application uses the following Gmail OAuth scope:

```text
https://www.googleapis.com/auth/gmail.modify
```

This permission is required to apply labels to individual Gmail messages.

**Important:** Do not share or commit your OAuth credentials or generated authentication tokens.

### 5. Configure Rule Storage

Ensure the following file exists:

```text
backend/node-gateway/rules/rules.json
```

If it does not exist, create it with the following content:

```json
[]
```

This file stores the rules created through the frontend.

### 6. Start the Backend

From the `backend/node-gateway` directory, run:

```bash
node src/server.js
```

The backend should start at:

```text
http://localhost:3000
```

To verify that the backend is running, visit:

```text
http://localhost:3000/api/health
```

Expected response:

```json
{
    "status": "ok"
}
```

### 7. Start the Frontend

1. Open the project folder in Visual Studio Code.
2. Install the Live Server extension if it is not already installed.
3. Navigate to `frontend/index.html`.
4. Right-click the file and select **Open with Live Server**.

The frontend should be accessible at:

```text
http://127.0.0.1:5500
```

The frontend and backend run independently and communicate through REST APIs.

### 8. Authorize Gmail Access

When processing emails for the first time, the application will initiate the Google OAuth authorization flow.

- Sign in using the Gmail account added as a test user.
- Review and grant the requested permissions.
- Complete the authorization process.

The backend will generate and store an authentication token for subsequent requests.

If authentication fails after a period of inactivity, delete the generated `token.json` file and repeat the authorization process.

OAuth refresh tokens issued to external applications in Testing mode may expire after seven days.

## How to Use Label Mail

### Creating Rules

1. Open the application.
2. Navigate to the Rules section.
3. Click **Add Rule**.
4. Enter a rule name and category.
5. Select the logical operation: AND or OR.
6. Add one or more conditions.
7. Click **Save Rule**.

The category represents the Gmail label that will be applied to matching emails.

### Supported Fields

| Field | Description |
|---|---|
| `sender` | Sender name or email address |
| `subject` | Email subject |
| `has_attachment` | Whether an email contains an attachment (experimental) |

### Supported Operators

| Operator | Description |
|---|---|
| `contains` | Checks whether a value contains the specified text |
| `equals` | Checks for equality |
| `starts_with` | Checks whether a value begins with the specified text |
| `ends_with` | Checks whether a value ends with the specified text |
| `regex` | Matches a regular expression |

### Logical Operations

- **AND:** All conditions must be satisfied.
- **OR:** At least one condition must be satisfied.

### Example Rule

The following rule categorizes LinkedIn emails containing the word "job" in their subject under the Job Alerts label.

```json
{
    "name": "LinkedIn Jobs",
    "category": "Job Alerts",
    "logic": "AND",
    "conditions": [
        {
            "field": "sender",
            "operator": "contains",
            "value": "linkedin"
        },
        {
            "field": "subject",
            "operator": "contains",
            "value": "job"
        }
    ]
}
```

Unique rule IDs are automatically generated and managed by the backend.

### Editing and Deleting Rules

Existing rules can be modified or deleted directly from the frontend.

Editing or deleting a rule affects subsequent email processing. It does not automatically remove labels previously applied to Gmail messages.

### Processing Emails

1. Enter the number of emails to process.
2. Click **Process Emails**.
3. Complete Gmail authentication if required.
4. Wait for the processing operation to finish.
5. Review the processing statistics.
6. Open Gmail to verify the applied labels.

It is recommended to start with a small batch of 5–10 emails before processing larger batches.

### Processing Statistics

| Statistic | Description |
|---|---|
| Total | Number of emails retrieved for processing |
| Processed | Number of processing attempts completed |
| Matched | Number of emails successfully matched against rules |
| Failed | Number of emails that encountered processing errors |

## Project Structure

```text
label-mail/
|
|-- frontend/
|   |-- index.html
|   |-- style.css
|   `-- app.js
|
|-- backend/
|   |
|   |-- cpp-engine/
|   |   `-- build/
|   |       `-- email_engine.exe
|   |
|   `-- node-gateway/
|       |-- src/
|       |   |-- server.js
|       |   |-- auth.js
|       |   |-- gmail_client.js
|       |   |-- categorizer.js
|       |   |-- label_manager.js
|       |   |-- process_email.js
|       |   |-- process_messages.js
|       |   `-- rule_store.js
|       |
|       |-- config/
|       |-- rules/
|       |   `-- rules.json
|       |-- tests/
|       `-- package.json
|
`-- README.md
```

## REST API Reference

The backend exposes the following endpoints:

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check backend availability |
| GET | `/api/rules` | Retrieve all rules |
| POST | `/api/rules` | Create a new rule |
| PUT | `/api/rules/:id` | Update an existing rule |
| DELETE | `/api/rules/:id` | Delete an existing rule |
| POST | `/api/process` | Process a specified number of emails |

### Example Processing Request

```json
{
    "limit": 50
}
```

### Example Processing Response

```json
{
    "total": 50,
    "processed": 50,
    "matched": 32,
    "failed": 0
}
```

The actual response also includes individual processing results.

## Privacy and Security

Label Mail is designed with a metadata-focused approach to email organization.

- Email classification primarily uses sender and subject metadata.
- Email bodies and attachment contents are not intentionally retrieved for classification.
- Rules are evaluated using the local C++ engine.
- Emails are not permanently stored in an application database.
- OAuth credentials and authentication tokens remain local to the user's installation.
- Gmail labels are applied directly through the Gmail API.

The application currently requires the `gmail.modify` OAuth scope, which grants broader Gmail access than the classification engine itself requires. The application is designed to use only the operations necessary for its functionality, but the OAuth permission does not technically restrict access to metadata and labeling alone.

Version 1 is intended for local testing and is not designed to be exposed as a public backend service.

## Known Limitations

- Supports a single user per local installation.
- Requires manual Google OAuth configuration.
- Email processing must be initiated manually.
- Rules are stored in a local JSON file rather than a database.
- Backend rule validation is limited.
- Attachment-based classification is experimental and may not work reliably.
- Processing statistics are displayed after the operation completes.
- Concurrent rule modifications are not fully protected.
- Gmail messages remain in their existing folders after labels are applied.
- The application has not undergone a production security audit.

## Future Roadmap

### Version 2

- [ ] React and Vite-based frontend.
- [ ] Landing, login, dashboard and account pages.
- [ ] Database-backed persistent storage.
- [ ] Multi-user authentication and authorization.
- [ ] Individual rule storage for each user.
- [ ] Secure OAuth token management.
- [ ] Comprehensive backend rule validation.
- [ ] Improved attachment detection.
- [ ] Real-time email processing progress.
- [ ] Processing history and user settings.
- [ ] Improved error handling and security.
- [ ] Public deployment and OAuth verification.

### Future Enhancements

- [ ] Automatic processing of incoming emails.
- [ ] Incremental email processing using Gmail History API.
- [ ] Scheduled or event-driven email categorization.
- [ ] Additional email providers.
- [ ] Advanced rule management and classification features.

## Testing and Feedback

Label Mail v1.0 is currently being shared for early testing and feedback.

Feedback is particularly welcome regarding:

- Installation and setup experience.
- Google OAuth authentication.
- Rule creation and management.
- Classification accuracy.
- Gmail label application.
- Processing performance.
- User interface and usability.
- Bugs and unexpected behavior.
- Suggestions for additional features.

Please report issues through the GitHub Issues section of this repository.

When reporting an issue, include your operating system, relevant error messages and steps to reproduce the problem.

**Never include OAuth credentials, authentication tokens or private email information in issue reports.**

---

**Label Mail — Organize your inbox, your way.**