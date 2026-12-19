# Implementation status

Updated: 19 December 2026

## Present in the feature branch (not yet production)
- Existing dashboard, profile, education/project capture, opportunity tracker, cover-letter draft, interview practice, roadmap and portfolio-copy modules.
- MNC Playbook for ten target employers, with official career portal links and public-source caveats.
- Resume Studio target-company/layout controls, JD term comparison, local named versions, live text-first preview, print-to-PDF, plain-text export and Word-compatible RTF export.
- Resume preview now renders separate Education, Projects, Experience, Skills and Certifications sections from profile data.
- Saved resume versions can be selected and deleted locally.
- Local JSON backup/restore and browser-local storage.
- Research notes cite public employer guidance and university career-centre ATS guidance.

## Important limits
- This is a feature-branch implementation. Pull request #1 is open and unmerged; production has not been updated by these commits.
- No browser-based visual QA, mobile-device QA, accessibility audit or end-to-end interaction test has been completed in this work session.
- GitHub Actions returned no workflow run for the latest commit when checked; do not treat static checks as passed until a run is visible and green.
- RTF is Word-compatible rich text, not a native DOCX file. PDF is generated through the browser print dialog.
- PDF/DOCX resume import and native DOCX export are not implemented.
- JD comparison is literal token overlap and can miss synonyms, context, seniority and eligibility requirements. It is not an ATS parser or hiring prediction.
- The ATS readiness number is a locally weighted checklist heuristic, not an ATS vendor score.
- No automated job feed, scraping, auto-apply, live role freshness check, LinkedIn import or GitHub profile analysis is implemented.
- Company cards do not represent private candidate resumes or unpublished recruiter preferences. The live role description overrides general notes.
- Cloud sync and Google OAuth require owner-side provider configuration and live verification. Do not put service-role keys or OAuth client secrets in browser code.
- Stay on free tiers; no billing upgrade or paid API is part of the implementation.

## Next verification sequence
1. Run the repository's static JavaScript check in GitHub Actions and confirm a green result.
2. Open the app locally and test profile editing, resume preview, saved versions, RTF, print-to-PDF, backup/restore and mobile navigation.
3. Inspect exported RTF in Word/LibreOffice and extract text from a sample PDF to verify reading order.
4. Add automated tests for import validation, escaping, version persistence and keyword extraction.
5. Complete owner-side OAuth setup and Cloudflare Pages deployment only after user approval.
6. Consider permitted job feeds and role eligibility checks only after identifying an official/free source and rate limits.

No feature should claim selection probability, ATS pass status, live job status or company policy without an authoritative source.
