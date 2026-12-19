# AP CareerPilot — Master University Career Platform Roadmap

Updated: 19 December 2026

## Product outcome

Build AP CareerPilot into a free-first, privacy-conscious university student career platform covering the full internship and placement journey: student profile → opportunity discovery → eligibility checks → application execution → preparation → interview → offer tracking → career growth.

Hard constraints:
- Keep the core product usable without sign-in or paid AI APIs.
- Use Cloudflare Pages Free for the public site (pages.dev); preserve the existing Workers deployment.
- Keep Supabase on Free with no billing upgrade. Do not introduce paid data feeds, scraping services, or hidden paid dependencies.
- Do not fabricate job listings, company policies, placement statistics, student achievements, interview questions, or eligibility decisions.
- Label heuristic scores and user-submitted opportunity data honestly. Display source and last-verified time for sourced opportunities.

## Five phases — exactly

| Phase | Scope | Weight | Current completion | Exit criteria |
|---|---|---:|---:|---|
| 1. Student foundation & experience | Student-first dashboard, structured academic/profile data, placement preferences, consistent responsive UI, navigation, accessible controls, local-first data model and backup foundation. | 20% | 100% | Student profile fields persist and restore; dashboard gives useful next actions; responsive navigation and core journeys pass browser tests. |
| 2. Opportunity intelligence & application operations | Source-attributed internship/job discovery, trusted India portal directory, source/freshness labels, search and filters, explainable academic eligibility and skill gap hints, saved opportunities, provider availability checks, deadlines, local reminders, calendar export, application stages and follow-up notes. | 25% | 100% | No fabricated/live-claim listings; imported results have source and checked date; trusted India sources open directly; eligibility is explainable; availability filters, deadlines, reminders and calendar export pass browser tests. |
| 3. Placement preparation suite | Resume versions per role, reliable PDF/DOCX export/import where feasible without paid services, JD-to-resume tailoring, transparent ATS checks, aptitude/technical/DSA practice, company preparation, mock interviews, answer feedback rubrics and progress tracking. | 25% | 50% | Complete preparation flow from a selected opportunity to a tailored resume and practice plan; exports verified in common office readers; practice progress persists. |
| 4. Career growth & student portfolio | Skill-gap plans, semester-wise learning roadmap, project/achievement evidence bank, portfolio builder, GitHub/LinkedIn profile checklist, networking/referral tracker, campus placement readiness and certificates/activities management. | 15% | 35% | Student can maintain evidence-backed career assets and a realistic skill-development plan; no invented claims or automated social scraping. |
| 5. Production, integrations & reliability | Real Google OAuth and Supabase round-trip verification, safe cross-device backup/sync decisions, notifications/reminders/calendar, analytics, security/privacy review, accessibility and cross-browser QA, PWA/offline checks, Cloudflare Pages deployment and launch documentation. | 15% | 25% | Live pages.dev production deployment verified; real auth/data flow tested; reminders and privacy controls tested; release checklist passes on mobile and desktop. |

## Progress estimate

Overall project completion at the start of this roadmap: **30%**. This is a product-scope estimate, not a code-line percentage. Existing working features count as partial progress; mocked cloud tests do not count as real OAuth verification, and manually added jobs do not count as live discovery.

Targeted completion after Phase 1 foundation/UI work: **35%**. Phase weights are 20%, 25%, 25%, 15% and 15%. After the first Phase 2 increment (public remote feed, deduplication, explainable eligibility checks and deadline/follow-up tracking), the weighted overall estimate was **55%**. With Phase 2 complete, the weighted overall estimate was **65.25%**. The first Phase 3 increment adds timed aptitude, DSA and core-CS practice sets with local score history, moving Phase 3 from 45% to **50%** and overall completion to **66.5%** (20% + 25% + 12.5% + 5.25% + 3.75%). Phase 1 and Phase 2 are complete within their documented scope; Phases 3–5 remain in progress.

## Existing capabilities confirmed in the repository

- Dashboard, master profile, education and projects.
- Resume Studio with local versions, browser print-to-PDF, text and RTF export.
- Timed aptitude, DSA and core-CS practice assessments (5 questions / 10 minutes) with answer explanations, score history and average-score tracking; all runs locally.
- JD keyword/skill comparison and transparent readiness checklist.
- Ten-company public-source interview playbook and company practice prompts.
- Manual job/opportunity capture and application kanban.
- Cover-letter drafting, interview answer practice, learning roadmap and portfolio-copy generator.
- Local JSON backup/restore, optional Google OAuth client flow and manual Supabase backup/restore implementation.
- PWA app shell, Cloudflare security headers and automated static/state/analysis/Chromium smoke tests.

## Major remaining gaps

- No automatic India-wide on-site/campus listing aggregation; AICTE/NCS and other India sources are direct links because no official third-party listing API was documented in the reviewed source material. Jobicy remains the only automatically imported provider and is remote-focused.
- No scheduled/background expiry checks, push/email reminders, automatic calendar sync or advanced application analytics. Jobicy status checks, browser notifications and calendar export are user-triggered/local.
- Aptitude/DSA/core-CS practice now has a starter bank of timed 5-question, 10-minute assessments with local score history; a broad question bank, difficulty progression, full mock tests and structured interview scoring rubric remain.
- No native DOCX export/import; current PDF is browser print and RTF is Word-compatible, not DOCX.
- No real Google OAuth/Data API round-trip verified; current browser test mocks Supabase.
- No referral/networking workflow, semester-level development plan, certificate evidence tracker or campus placement coordinator view.
- No verified Cloudflare Pages production deployment, real-device accessibility/cross-browser certification or manual document rendering QA.

## Working rules

1. Work phase-by-phase in order; do not claim a phase is complete until its exit criteria and automated checks pass.
2. Push each completed feature increment directly to GitHub main, as requested, and verify the commit and GitHub Actions run.
3. If a feature depends on an external owner-only credential or dashboard action, implement the safe product-side work, document the exact remaining setup, and never invent a successful integration.
4. Keep the app useful with local data if optional cloud services are unavailable.
5. Recalculate the overall completion estimate at each phase exit using the same product-scope rubric.
