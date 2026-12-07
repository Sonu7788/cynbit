# Technical Report: Compare Internships on Cynbit Careers
## Problem
The Cynbit Careers page lists internships as separate cards and links to separate detail pages. A student comparing Full Stack and Backend needs to move between postings to check which responsibilities and skills differ.

## Improvement
Add a two-role comparison to the Careers listing. Select two role cards to see focus, work mode, skills, and responsibilities in one table. Keep direct links to the original postings so visitors can still read the full requirements.

## Technical choices
Next.js App Router serves both the React UI and dynamic API Route Handlers (`/api/roles` and `/api/compare`), backed by **Mongoose** and MongoDB. Role documents are stored using a Mongoose schema (`lib/models/Role.js`) with a cached database connection (`lib/mongodb.js`) and idempotent, race-safe seeding (`lib/seedRoles.js`) so the initial three Cynbit roles are populated automatically on first read. The UI fetches openings from `GET /api/roles` and loads side-by-side comparisons from `GET /api/compare?ids=...`, using native checkboxes, a semantic table, and moving focus to the result heading when opened. The app is configured with `render.yaml` and a `next start` script for Node Web Service hosting on Render.

## Validation
The Next.js production build (`npm run build`) succeeded, registering `/api/roles` and `/api/compare` as dynamic routes. All eight automated unit tests (`npm test` in `roles.test.mjs`) passed, covering the two-role selection limit, immutability, unknown-role handling, role field/URL validation, and comparison ID parsing/ordering helpers. For the walkthrough, answer “Which role explicitly involves building React interfaces?” First use the [original Careers page](https://www.cynbit.in/careers), then compare the same two roles in the prototype. Record the steps for both. Also check keyboard operation, a narrow mobile viewport, and the deployed URL in a signed-out browser.

## Scope and limitations
The prototype seeds MongoDB with three sample listings based on public postings and does not include user accounts, application forms, or analytics tracking. A production integration could point the `Role` collection directly at the live Careers CMS or database.

## Submission
- Repository: add the public or evaluator-accessible GitHub URL.
- Live demo: add the hosted URL after checking it.
- Evidence: add your before/after screenshots and observed results.
