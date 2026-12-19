# AP CareerPilot

A zero-required-spend, local-first career workspace for students and early-career applicants.

## Features
- Master profile for contact details, education, skills, experience and projects
- Resume Studio with a text-first preview, job-specific metadata and local named versions
- Browser print-to-PDF, plain-text and Word-compatible RTF export
- Resume content-quality checklist (not an ATS score)
- Free public Jobicy remote-jobs feed with APAC/region filters, source attribution, checked timestamps, duplicate prevention and explainable eligibility heuristics
- Job-description comparison using a curated technical-skill list and simple required/preferred/eligibility phrase detection
- Transparent ATS-readiness checklist and keyword-overlap heuristic
- Timed aptitude, DSA and core-CS practice tests with 5 questions per 10-minute attempt, answer explanations and local score history
- Public-source MNC playbook for Google, Microsoft, Amazon, Meta, Apple, NVIDIA, Adobe, Salesforce, IBM and Atlassian
- Manual job/opportunity capture and application pipeline
- Evidence-grounded cover-letter draft, interview practice, roadmap and portfolio-copy generator
- Local JSON backup/restore, optional Google sign-in and manual Supabase cloud backup/restore with user-scoped Row Level Security

## Privacy and cost
- Core features run in the browser and do not require an AI API, paid service, billing upgrade or account.
- Resume and profile content stays in browser local storage unless the user explicitly configures an external service.
- Job descriptions and resume text are analysed locally in the browser; no third-party AI request is made by these features.
- Local storage is device/browser-specific. Export a JSON backup before clearing browser data or changing devices. Cloud backup is a separate manual copy and does not replace local export.
- Supabase cloud backup is optional and manual: sign in, upload this device's full workspace, or restore the account's backup on another device. Local edits are not auto-synced, and upload/restore require explicit user action.
- The AP CareerPilot Supabase project is preconfigured with its public project URL and publishable key. Google OAuth must be enabled in Supabase Auth and the deployed site origin added to the redirect allowlist before sign-in works.
- Cloud backups use the career_profiles table with user_id ownership and RLS. The publishable key is safe for browser use only because RLS is enabled; never expose a service-role/secret key.
- No paid AI API, auto-apply service or unauthorized job scraping is used. Jobicy's public remote feed is accessed only on user request; no paid API key is used.

## Research integrity
- Company playbook uses public career/interview guidance, not private successful-candidate resumes or unpublished recruiter scorecards.
- Hiring processes vary by role, location, level and date. The live job description and recruiter instructions take precedence.
- JD matching and ATS readiness are deterministic heuristics, not commercial ATS parsing, ranking, qualification checks or hiring predictions.
- Missing keywords must never be added unless the applicant can substantiate them.
- Do not fabricate skills, internships, awards, certifications, metrics, users or project impact.

## Run locally
Run `python -m http.server 4173` and open http://localhost:4173.

## Cloudflare Pages Free deployment
See [docs/cloudflare-pages-deploy.md](docs/cloudflare-pages-deploy.md). For the Git-connected static deployment use production branch `main`, Framework preset **None**, no build command, and repository root as the output directory. Keep the Cloudflare account on Free; if the dashboard asks for a paid upgrade or payment method, stop.

## Validation
Run `node scripts/check-app.mjs`, `node scripts/test-analysis.mjs`, and `node scripts/test-state.mjs`. GitHub Actions also runs `scripts/browser-smoke.mjs` with Playwright/Chromium to exercise profile, resume, ATS, job tracking, cover letter, interview practice, roadmap, portfolio, persistence, backup import, mocked Supabase sign-in/upload/restore, storage quota handling and mobile navigation. The cloud flow is tested with a mock client; real Google OAuth still requires provider setup. This is a smoke suite, not exhaustive cross-browser, accessibility or document-rendering certification. Inspect generated RTF/PDF output in Word/LibreOffice and complete manual mobile/accessibility review before describing the release as fully production-tested.

See the [five-phase master platform roadmap](docs/master-platform-roadmap.md), [opportunity feed integration notes](docs/opportunity-feed.md), [Google OAuth setup](docs/google-oauth-setup.md), [MNC interview research](docs/mnc-resume-research.md), [research decisions](docs/research-and-decisions.md), and [implementation status](docs/implementation-status.md).
