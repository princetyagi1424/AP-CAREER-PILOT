# Implementation status

Updated: 19 December 2026

## Implemented in this feature branch
- Local-first dashboard, master profile, education/projects, manual opportunity tracker, cover-letter draft, interview practice, roadmap and portfolio-copy generator.
- Ten-company MNC Playbook with official career portals and company-specific public-source guidance links.
- Resume Studio with text-first preview, separate Education/Projects/Experience/Skills/Certifications sections, named local versions, version selection/deletion, print-to-PDF, plain text and Word-compatible RTF export.
- Resume quality checklist for contact, headline, summary, education dates, projects, skills, links and evidence.
- Curated technical-skill comparison against pasted job descriptions, with profile matches, potential gaps, and simple extraction of required/preferred/eligibility sentences.
- Expanded static validation for inline JavaScript syntax, required features, unique IDs and research-integrity notice.
- Local JSON backup/restore and browser-local storage.

## Important limits
- PR #1 is still the integration route to main; production has not changed until it is merged and the hosting provider deploys main.
- Static JavaScript syntax was checked using V8 compilation in this work session; the GitHub Actions run must still be checked after the latest commit.
- No browser visual QA, mobile-device QA, accessibility audit or end-to-end test has been completed.
- Print-to-PDF uses the browser print dialog. RTF is Word-compatible but is not native DOCX. PDF/DOCX import and native DOCX export are not implemented.
- JD comparison uses a curated skill taxonomy and simple sentence rules. It can miss synonyms, negation, context, seniority and eligibility nuances; it is not semantic matching or an ATS parser.
- ATS readiness is a local heuristic, not a vendor score or selection predictor.
- No automated job feed, live job freshness checks, auto-apply, LinkedIn/GitHub import or candidate-resume dataset is implemented.
- Supabase Google OAuth is a configuration/sign-in foundation only; cloud sync and protected cloud records are not implemented. Never expose service-role keys or OAuth client secrets in browser code.
- Stay on Free tiers. No billing upgrade or paid API is part of the implementation.

## Verification still required
1. Confirm GitHub Actions static validation is green for the latest main-bound PR commit.
2. Test navigation, profile CRUD, resume preview, version save/load/delete, JD analysis, RTF, PDF print, backup/restore and mobile layout in real browsers.
3. Inspect RTF in Word/LibreOffice and extract text from a sample PDF to verify reading order.
4. Add browser-based regression tests and accessibility checks.
5. Only then describe the release as fully browser-tested.
