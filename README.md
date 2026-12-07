# Compare Internships on Cynbit Careers
An unofficial standalone assessment prototype. It does not modify Cynbit’s website or collect applications.
## Run locally
Use Node.js 20.9 or newer and npm. From the project directory:
```sh
npm ci
npm run dev
```
Open http://localhost:3000. Choose Full Stack and Backend, then select **Compare (2)**. Clear your choice and compare Backend with QA.
## Build and test
```sh
npm test
npm run build
```
The build writes the static site to `out/`. Deploy that folder on a static host, or import the project into a Next.js-compatible host. Submit a publicly accessible URL only after you verify the deployed site in a signed-out browser. Do not publish candidate portal URLs or personal details.
## Design
- `app/roles.mjs`: a small catalog with official source links and a pure selection function.
- `app/page.js`: selection cards and accessible comparison table.
- `app/style.css`: responsive styles.
- `REPORT.md`: short technical report draft. Add your actual demo URL and your own before/after screenshots or test observations.
No API, database, login or real application submission. Role titles and summarized qualifications are from Cynbit’s public listings checked December 7, 2026. See the links on each role.
