# StackGuard Security Dashboard

StackGuard is a frontend implementation of a security dashboard focused on non-human identity exposure. The app covers the full flow from authentication to findings exploration and blast radius analysis.

This project was built as a frontend hiring assignment with emphasis on:

- Figma-to-UI accuracy
- responsive layouts
- reusable component architecture
- VCS findings workflows
- blast radius visualization from provider JSON

## What is included

- Functional login flow with validation, loading states, error states, and redirect
- Security overview dashboard
- VCS findings page with search, sort, filter, pagination-style page navigation, and workflow actions
- Blast Radius Insights view driven from real JSON payloads for:
  - SendGrid
  - Postman
  - OpenAI

## Tech stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- Recharts
- Lucide React

## Project structure

Key areas of the codebase:

- [src/app](/Users/adarshprakash/Documents/Project/stackguard/src/app)
  App routes and layouts
- [src/components](/Users/adarshprakash/Documents/Project/stackguard/src/components)
  Reusable UI for login, dashboard, findings, layout, and charts
- [src/context](/Users/adarshprakash/Documents/Project/stackguard/src/context)
  Auth context and shared app state
- [src/data](/Users/adarshprakash/Documents/Project/stackguard/src/data)
  Seed data, provider JSON, and blast radius normalization/risk logic
- [src/lib](/Users/adarshprakash/Documents/Project/stackguard/src/lib)
  Validation and mocked auth helpers

## Authentication flow

The login flow is mocked but fully functional from a UX point of view.

- Validation runs before submit
- Loading state is shown while login is in progress
- Auth errors are displayed inline
- Successful login stores a local session in `localStorage`
- Protected dashboard routes read auth state through context

Demo credentials:

- Email: `admin@stackguard.io`
- Password: `Password123`

Relevant files:

- [src/components/login/LoginPage.tsx](/Users/adarshprakash/Documents/Project/stackguard/src/components/login/LoginPage.tsx)
- [src/context/AuthContext.tsx](/Users/adarshprakash/Documents/Project/stackguard/src/context/AuthContext.tsx)
- [src/lib/auth-mock.ts](/Users/adarshprakash/Documents/Project/stackguard/src/lib/auth-mock.ts)
- [src/lib/validation.ts](/Users/adarshprakash/Documents/Project/stackguard/src/lib/validation.ts)

## Blast Radius design decisions

The blast radius feature was intentionally implemented as a data pipeline instead of static provider templates.

Pipeline:

`JSON -> normalize -> calculate risk -> derive impact -> render UI`

### Source-of-truth payloads

The blast radius page uses real provider JSON files:

- [src/data/sendgrid.json](/Users/adarshprakash/Documents/Project/stackguard/src/data/sendgrid.json)
- [src/data/postman.json](/Users/adarshprakash/Documents/Project/stackguard/src/data/postman.json)
- [src/data/openai.json](/Users/adarshprakash/Documents/Project/stackguard/src/data/openai.json)

### Why this approach

Instead of rendering raw JSON directly, the app normalizes each provider payload into a common UI-friendly model. This makes the view reusable while still keeping the output grounded in actual provider data.

### What is derived from JSON

- permission counts
- write capability
- restriction state
- affected assets
- attacker actions
- blast radius flow
- final risk score and risk label

### Provider-specific examples

- SendGrid:
  - `mail.send` becomes attacker action like sending phishing emails
  - API key and profile scopes contribute to risk and impact
- Postman:
  - roles and workspaces become reachable assets and permissions
- OpenAI:
  - endpoint scopes become actions like generating responses, uploading files, or reading model inventory

Relevant files:

- [src/data/blast-radius.ts](/Users/adarshprakash/Documents/Project/stackguard/src/data/blast-radius.ts)
- [src/components/findings/BlastRadiusPage.tsx](/Users/adarshprakash/Documents/Project/stackguard/src/components/findings/BlastRadiusPage.tsx)
- [src/data/vcs-findings.ts](/Users/adarshprakash/Documents/Project/stackguard/src/data/vcs-findings.ts)

## VCS findings data model

The findings page is powered by a seeded data source so the table stays stable across reloads while still looking realistic.

Each finding contains:

- severity
- detector type
- detector key
- provider payload
- git provider
- secret preview
- occurrence count
- workflow statuses

This lets the table page and blast radius detail page share the same data object.

Relevant files:

- [src/components/findings/VcsFindingsPage.tsx](/Users/adarshprakash/Documents/Project/stackguard/src/components/findings/VcsFindingsPage.tsx)
- [src/app/dashboard/findings/vcs/[findingId]/page.tsx](/Users/adarshprakash/Documents/Project/stackguard/src/app/dashboard/findings/vcs/[findingId]/page.tsx)
- [src/data/vcs-findings.ts](/Users/adarshprakash/Documents/Project/stackguard/src/data/vcs-findings.ts)

## Responsive behavior

The UI was tuned for:

- laptop/desktop layouts
- tablet stacking and layout compression
- mobile-friendly navigation and card-based findings display

Examples:

- dashboard cards stack progressively on smaller screens
- findings page switches from wide table to stacked cards on small screens
- blast radius flow keeps horizontal scrolling local to the flow section rather than the whole page

## How to run the project

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd stackguard
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

### 4. Open the app

Visit:

```bash
http://localhost:3000
```

You will be redirected to the login page first.

### 5. Login with demo credentials

- Email: `admin@stackguard.io`
- Password: `Password123`

### 6. Navigate through the app

Recommended flow:

1. Login
2. Dashboard
3. Findings for VCS
4. Click `Insights` on a finding

## Available scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
```

What they do:

- `npm run dev`
  Starts the local development server
- `npm run build`
  Creates a production build
- `npm run start`
  Runs the production build locally
- `npm run lint`
  Runs ESLint checks

## Notes

- Authentication is mocked intentionally for the assignment
- Provider payloads are local JSON fixtures used as source-of-truth for the blast-radius feature
- The app uses Google fonts through `next/font/google`, so a production build may need network access to fetch fonts the first time in some environments
 

