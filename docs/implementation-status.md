# Implementation status

Updated: 19 December 2026

## Implemented and verified
- Responsive dashboard and navigation
- Local master profile with education, projects, skills, experience and certifications
- Editable resume draft and browser print-to-PDF
- MNC playbook for 10 target employers with official career portal links
- Company/role-targeted resume tailoring with pasted job-description keyword comparison
- Multiple locally saved resume versions, selectable layout preference and plain-text export
- Heuristic ATS checklist and JD keyword overlap
- Manual job/opportunity entry, search, filters and status board
- Cover-letter draft generation from user-provided evidence
- Interview question practice and local answer history
- Target-role roadmap checklist
- Portfolio copy generator
- Local JSON export/import and delete controls
- Supabase project created in AP PROJECTS, Mumbai region, Free plan intent
- Initial database migration applied successfully
- RLS enabled on career profile, resume, opportunity and practice tables
- App preconfigured with project URL and publishable key
- Google OAuth entry point, session restoration and profile JSON cloud backup/sync code
- Offline app-shell cache
- Static JavaScript syntax validation

## Requires owner configuration / external deployment
- Google OAuth Client ID and Client Secret must be created in the owner's Google Cloud Console and entered in Supabase Auth provider settings.
- Cloudflare Pages Git integration must be connected by the owner in Cloudflare dashboard.
- Verify live OAuth redirect URL after Pages deploy.

## Not yet implemented
- Automated job feeds / company career-page connectors
- Company intelligence and verified company research profiles
- LinkedIn profile import/analyzer
- GitHub project/repository analyzer
- Resume PDF/DOCX import and DOCX export
- DOCX import/export and advanced visual resume templates
- Interview scoring / audio-video simulation
- Admin dashboard, analytics and production observability
- Normalized cloud CRUD for the resumes, opportunities and interview history tables (current profile sync uses one RLS-protected JSONB profile row)

## Next implementation order
1. Finish Google OAuth provider setup and verify real sign-in.
2. Connect GitHub repository to Cloudflare Pages Free and verify production deploy.
3. Add permitted job feeds with attribution, deduplication and last-verified timestamps.
4. Add company research, GitHub public profile analysis and manual LinkedIn analysis.
5. Add resume import/export, multiple templates, versioning and job-specific tailoring.
6. Add interview feedback and role-specific skill-gap analysis.
7. Add automated end-to-end, accessibility and mobile tests.

No paid provider is required. Do not enable billing or upgrade a service to overcome a free-tier limit.


## MNC resume research
- See [docs/mnc-resume-research.md](mnc-resume-research.md) for source-linked company guidance, scope and integrity rules.
