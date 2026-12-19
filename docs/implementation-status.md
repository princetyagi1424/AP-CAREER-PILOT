# Implementation status

Updated: 19 December 2026

## Implemented

- Student-first dashboard with a dynamic next-best-action panel, placement profile snapshot, deadline/follow-up summary and clearer typography/navigation.
- Structured student profile fields: university, degree, branch, current year, expected graduation, CGPA, backlogs, internship/placement preference and preferred locations.
- Local-first dashboard, master profile, education/projects, manual opportunity tracker, cover-letter draft, interview practice, roadmap and portfolio-copy generator.
- Ten-company MNC Playbook with official career portals and public-source preparation guidance.
- Company practice mode with tailored mock prompts for Google, Microsoft, Amazon, Meta, Apple, NVIDIA, Adobe, Salesforce, IBM and Atlassian. Prompts are practice material, not actual or leaked interview questions.
- Resume Studio with text-first preview, Education/Projects/Experience/Skills/Certifications sections, named local versions, print-to-PDF, plain-text and Word-compatible RTF export.
- Timed aptitude, DSA and core-CS practice assessments (5 questions / 10 minutes) with answer explanations, local score history and average-score tracking; all runs in the browser.
- Resume content-quality checklist, curated technical-skill comparison, required/preferred/eligibility phrase extraction and transparent ATS-readiness checklist.
- Opportunity intelligence increment: free public Jobicy remote feed, APAC/region selection, keyword query, cursor pagination, 60-second session cache, one-request-per-second throttle, source attribution, publication/last-checked metadata and duplicate prevention.
- India student opportunity source directory: AICTE National Internship Portal, National Career Service, AICTE Career Portal, Naukri internships, LinkedIn internships and Internshala. These open at the source; no scraping is performed.
- Explainable technical skill fit using the existing curated skill taxonomy, plus editable opportunity records that preserve external source IDs and attribution.
- Explainable academic eligibility hints for explicitly detected opportunity type, graduation cohort, CGPA, backlog and degree requirements. Unknown requirements remain manual review; badges are not employer decisions.
- On-demand Jobicy batch availability checks (up to 100 saved IDs per request) store `active`, `closed` or `unknown` and a checked timestamp separately from the student's application stage; failed checks do not mark listings closed.
- Opportunity editor reliability: opening a new record resets stale form values, closing resets the form, and editing preserves the original saved date and provider attribution.
- Application deadlines, follow-up dates and notes are captured; upcoming actions appear on the dashboard and application pipeline.
- Opportunity filters cover application stage, opportunity type and provider availability (active/closed/unknown/not checked).
- Local browser reminders: explicit notification permission plus user-triggered seven-day deadline/follow-up checks. These are not background push notifications.
- iCalendar (`.ics`) export includes saved opportunity deadlines and follow-up dates for import into a calendar app.
- Browser-local persistence, JSON backup/restore and schema normalization for legacy or malformed backups.
- Optional Google sign-in and manual cloud backup/restore using the existing AP CareerPilot Supabase project. Full workspace snapshots are stored in career_profiles; local Supabase settings are excluded from the cloud payload.
- Supabase project verified in AP PROJECTS on the Free plan, region ap-south-1, status ACTIVE_HEALTHY. Four public career tables exist with RLS enabled and user_id ownership policies; current table row counts are zero.
- Imported URL validation: only HTTP(S) links are retained; unsafe javascript: links are removed.
- PWA app-shell caching with network-first updates, v4 cache version and local app icon pre-cache.
- Keyboard focus styling, reduced-motion support, accessible live announcements and mobile navigation state.
- Cloudflare Pages _headers security policy with CSP, MIME protection, referrer policy, frame protection and restricted browser permissions.
- GitHub Actions checks for embedded JavaScript syntax, unique IDs, research/privacy safeguards, JD analysis, local-state normalization, security headers and Playwright browser smoke workflows, including mocked Supabase auth/upload/restore.

## Five-phase master roadmap

See [master-platform-roadmap.md](master-platform-roadmap.md). Phase 1 (Student foundation & experience) is complete on main. Phase 2 (Opportunity intelligence & application operations) is complete within its documented scope: Jobicy remote feed, direct trusted India portal directory, source/freshness labels, deduplication, explainable academic eligibility and skill-fit hints, provider availability checks, application-stage/type/availability filters, reliable tracker editing, deadlines/follow-ups, local browser reminders and `.ics` calendar export. Phase 2 is 100%; Phase 3 is 50%; weighted overall product-scope completion is 66.5%. Phases 3–5 remain in progress.

## Automated test coverage

- scripts/check-app.mjs: inline JavaScript syntax, required modules, unique IDs, privacy/sign-in disclosures, accessibility hooks, PWA cache and Cloudflare security headers.
- scripts/test-analysis.mjs: evidence-backed skill matching, C/C++ boundary handling, required/preferred extraction and eligibility phrases.
- scripts/test-state.mjs: default/legacy/malformed state handling, typed fields, safe URL normalization and backup data integrity.
- scripts/browser-smoke.mjs: Chromium checks for profile, academic/placement fields, dashboard snapshot and next action, deadline/follow-up visibility, Jobicy feed import and batch availability check (mocked), local reminder permission/check flow, `.ics` calendar export content and date coverage, availability filtering, eligibility hints, technical skill-fit calculation, India source directory, source-ID deduplication, opportunity edit/date preservation, editor reset, opportunity-type filtering, education/projects, resume preview/RTF download, ATS, pipeline movement, cover letters, company interview practice, timed assessment start/answer/submit/scoring/history, roadmap, portfolio, persistence, backup import, unsafe links and mobile navigation.

GitHub Actions validates the current main commit with static checks, JD analysis tests, state/backup tests, Playwright Chromium smoke tests (including mocked Supabase sign-in/upload/restore and storage-quota handling), and Cloudflare Pages security-header checks. Check the repository Actions tab for the current commit's pass/fail result. A successful Chromium smoke suite is not a substitute for exhaustive cross-browser or manual document-rendering review.

## Explicit product limits

- Google OAuth must be enabled in the Supabase Auth provider settings and the deployed site origin added to the redirect allowlist. The repo cannot supply a Google OAuth client secret; do not put it in frontend code or GitHub.
- Resume/JD analysis is deterministic heuristic logic, not semantic matching, commercial ATS parsing, qualification verification or hiring prediction.
- Print-to-PDF uses the browser print dialog. RTF is Word-compatible but is not native DOCX. PDF/DOCX import and native DOCX export are not implemented.
- Job discovery includes an on-demand Jobicy remote feed and direct links to AICTE, NCS, AICTE Career Portal, Naukri, LinkedIn and Internshala. India portals are not scraped or automatically aggregated; no official third-party listing API was documented in the reviewed source material. No auto-apply, LinkedIn/GitHub account import or candidate-resume dataset is implemented. Provider availability checks and browser reminders are user-triggered; reminders do not run in the background.
- Manual cloud upload/restore is implemented against career_profiles. The other three normalized tables (career_resumes, career_opportunities and career_practice_sessions) are provisioned with RLS but are not individually populated; the current backup uses one JSONB workspace snapshot.
- Cloud upload/restore is manual, not continuous sync. The browser smoke test uses a mocked Supabase client; a real Google OAuth session and real Data API round-trip still require the provider setup and deployed redirect URL.
- No paid API, billing upgrade or paid hosting feature is required by the repository.

## Manual verification still required

1. Inspect generated RTF in Microsoft Word or LibreOffice and inspect a sample browser-generated PDF for page breaks, text extraction and reading order.
2. Complete manual accessibility review (keyboard-only navigation, screen-reader labels, zoom/reflow and contrast) and real-device testing across Chrome, Firefox, Safari and mobile browsers.
3. Confirm the Cloudflare Pages project is connected to this exact GitHub repository, uses production branch main, and completes a production deployment. GitHub Actions validation does not deploy to Cloudflare.
4. Confirm the live pages.dev URL and test deployed caching, security headers and offline behaviour.

Do not describe the app as cloud-synced, automatically discovering live jobs, or fully cross-browser certified until those capabilities have actually been implemented and verified.
