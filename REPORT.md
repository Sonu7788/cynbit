# Technical Report: Compare Internships on Cynbit Careers
## Problem
The Cynbit Careers page lists internships as separate cards and links to separate detail pages. A student comparing Full Stack and Backend needs to move between postings to check which responsibilities and skills differ.
## Improvement
Add a two-role comparison to the Careers listing. Select two role cards to see focus, work mode, skills, and responsibilities in one table. Keep direct links to the original postings so visitors can still read the full requirements.
## Technical choices
Next.js serves a static page and React manages a short-lived selection. Local role data is sufficient for a prototype: there are no accounts, forms collecting personal data, or server-side writes. The comparison uses native checkboxes, a semantic table, and focus moves to the result heading when opened.
## Validation
The production build succeeded. All six automated tests passed. A rendered-DOM test also confirmed the two-role limit, result focus, official posting links, switching pairs, and clearing the selection. For the walkthrough, answer “Which role explicitly involves building React interfaces?” First use the [original Careers page](https://www.cynbit.in/careers), then compare the same two roles in the prototype. Record the steps for both. Also check keyboard operation, a narrow mobile viewport, and the deployed URL in a signed-out browser.
## Scope and limitations
The prototype uses three sample listings based on public postings. It does not measure business impact or track user behavior. A production integration could read these fields from the same role data source that powers Careers.
## Submission
- Repository: add the public or evaluator-accessible GitHub URL.
- Live demo: add the hosted URL after checking it.
- Evidence: add your before/after screenshots and observed results.
