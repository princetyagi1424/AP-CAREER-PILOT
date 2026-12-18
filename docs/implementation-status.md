# Implementation status

Updated: 18 December 2026

## Working in the current static release
- Responsive dashboard and navigation
- Local master profile with education, projects, skills, experience and certifications
- Editable resume draft and browser print-to-PDF
- Heuristic ATS checklist and JD keyword overlap
- Manual job/opportunity entry, search, filters and status board
- Cover-letter draft generation from user-provided evidence
- Interview question practice and local answer history
- Target-role roadmap checklist
- Portfolio copy generator
- Local JSON export/import and delete controls
- Optional Google OAuth handoff configuration
- Offline app-shell cache

## Not yet implemented
- Google-authenticated protected routes and cloud data synchronization
- Automated job feeds / company career-page connectors
- Company intelligence and verified company research profiles
- LinkedIn profile import/analyzer
- GitHub project/repository analyzer
- Resume PDF/DOCX import and DOCX export
- Multiple resume templates, versions and per-job tailoring workflow
- Interview scoring / audio-video simulation
- Admin dashboard, analytics and production observability

## Next implementation order
1. Decide whether a dedicated Supabase Free project can be provisioned. The account currently has two active Supabase projects; do not reuse them without approval.
2. Finish Google auth, protected routing, RLS-backed sync and account deletion.
3. Add resume import, structured sections, templates, versioning and DOCX export.
4. Add permitted job-source connectors with source attribution, deduplication and last-verified timestamps.
5. Add company research, GitHub public profile analysis and manual LinkedIn analysis.
6. Add tailored resume workflow, interview feedback and role-specific skill-gap analysis.
7. Add automated tests, accessibility checks and production deployment.

No paid provider is required for the current release. Optional cloud services must remain on a confirmed $0 tier; stop rather than upgrade if a quota is exceeded.
