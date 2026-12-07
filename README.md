# Compare Internships on Cynbit Careers
An unofficial standalone assessment prototype. It does not modify Cynbit’s website or collect applications.

## Run locally
Use Node.js 20.9 or newer and npm. From the project directory:
```sh
npm ci
```
Create `.env.local` (see `.env.local.example`) and set your MongoDB connection string:
```env
MONGODB_URI=mongodb://127.0.0.1:27017/cynbit_internships
```
Then start the development server:
```sh
npm run dev
```
Open http://localhost:3000. Choose Full Stack and Backend, then select **Compare (2)**. Clear your choice and compare Backend with QA.

## Backend & API
The app uses **Mongoose** with MongoDB and Next.js App Router Route Handlers:
- `GET /api/roles` — Lists internship roles from MongoDB (auto-seeds default roles if the collection is empty). Supports optional `?q=` search and `?mode=` work-mode filters.
- `POST /api/roles` — Upserts default roles when `{ "action": "seed" }` is sent, or creates a new role document.
- `GET /api/compare?ids=full-stack,backend` — Fetches and compares two distinct roles from MongoDB in the requested order.
- `POST /api/compare` — Accepts `{ "ids": ["full-stack", "backend"] }` and returns the same comparison payload.

## Build, test, and deploy
```sh
npm test
npm run build
npm start
```
The project includes `render.yaml` for deploying as a Node Web Service on Render (`buildCommand: npm install && npm run build`, `startCommand: npm start`). Set `MONGODB_URI` in your host’s environment variables and allow network access in MongoDB Atlas. Submit a publicly accessible URL only after verifying the deployed site in a signed-out browser. Do not publish candidate portal URLs or personal details.

## Architecture
- `lib/mongodb.js`: cached Mongoose connection helper (`MONGODB_URI`).
- `lib/models/Role.js`: Mongoose `Role` schema and model.
- `lib/seedRoles.js`: idempotent seeding (`ensureRolesSeeded` and `upsertDefaultRoles`).
- `lib/compareRoles.js`: comparison field definitions and ID parsing/ordering helpers.
- `app/api/roles/route.js` & `app/api/compare/route.js`: backend API route handlers.
- `app/roles.mjs`: initial seed catalog with official source links and pure selection helper.
- `app/page.js`: client UI fetching roles and comparisons from the API.
- `app/style.css`: responsive styles.
- `REPORT.md`: short technical report draft. Add your actual demo URL and your own before/after screenshots or test observations.

No login or real application submission. Role titles and summarized qualifications are from Cynbit’s public listings checked December 7, 2026. See the links on each role.
