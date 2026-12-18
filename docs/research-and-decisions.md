# Product research and architecture decisions

Research date: 18 December 2026.

## Competitor and feature research

| Product | Publicly described features | Pricing / limits signal | CareerPilot product decision |
|---|---|---|---|
| Jobscan | Resume builder, ATS scan, JD keyword matching, job tracker, resume manager, interview resources | Free plan lists 5 resume scans/month; advanced optimization and unlimited scans are paid | Keep our own explainable ATS checklist unlimited; never label it an actual ATS vendor score |
| Teal | Resume builder, multiple resume versions, job tracker, job-description keyword matching, resume analysis, cover letters | Core resume builder and job tracker are advertised as free; advanced analysis and design features are paid | Combine profile → resume → job → application workflow without paid gates |
| Huntr | Resume builder, job-tailored resumes, job matching/scoring, job tracker, document uploads | Basic tier has job tracking limits and limited tailored resumes; AI-heavy features are Pro | Provide unlimited local records within browser storage, with no AI-credit dependency |
| Simplify | Job discovery, job matching, application tracker, profile-based autofill, resume tailoring | Job search, matching, Copilot autofill and tracker are described as free; Autopilot is paid | Start with user-controlled manual job capture; no auto-submit or bulk applications |
| Career Copilot | Job URL intake, ATS matching, resume tailoring, interview preparation and application tracking | Public pricing shows credit packs and a small free allowance | Keep core tools available without credits |
| CareerCopilot.in | Resume analysis, JD matching and mock interviews | BYOK AI key is required for its AI features | Make offline/local mode the default; do not require a user API key |

Sources (product pages and public pricing/help pages, checked 18 Dec 2026):
- Jobscan pricing: https://app.jobscan.co/plan
- Jobscan resume scanner: https://www.jobscan.co/resume-scanner
- Jobscan resume builder: https://www.jobscan.co/resume-builder
- Teal pricing: https://www.tealhq.com/pricing
- Teal resume builder: https://www.tealhq.com/tools/resume-builder
- Huntr plan comparison: https://help.huntr.co/en/articles/10714568-plan-types-and-pricing
- Simplify: https://simplify.jobs/
- Career Copilot: https://www.career-copilot.in/
- CareerCopilot.in: https://www.careercopilot.in/

These pages describe vendors' own products and claims; they are not independent evidence of hiring outcomes or product quality. Do not copy their code, brand assets, testimonials, or performance claims.

## Zero-spend platform decision

### Cloudflare Pages Free
- Current documentation lists up to 500 builds/month on Free.
- Static asset delivery is free; Functions count against Workers quotas.
- Workers Free currently lists a daily request quota; avoid paid Workers features or upgrades.
- https://developers.cloudflare.com/pages/platform/limits/
- https://developers.cloudflare.com/pages/functions/pricing/
- https://developers.cloudflare.com/workers/platform/limits/

### Supabase Free (optional)
- Current pricing lists $0 Free plan, 500 MB database, 1 GB file storage, 5 GB egress and 50,000 MAU.
- Free projects may pause after one week of inactivity; the Free plan allows two active projects.
- Do not create a project if doing so requires payment. Do not reuse unrelated existing projects without permission.
- https://supabase.com/pricing
- https://supabase.com/kb/faqs/platform/free-postgres-for-side-projects

### Vercel
- Hobby is free but restricted to personal/non-commercial use. Not the default hosting target.
- https://vercel.com/docs/plans/hobby
- https://vercel.com/legal/terms

## Data and AI decisions
- Local-first storage is the default. Core tools work without account, AI key or hosted AI service.
- No resume/profile data is sent to an AI vendor by default.
- First release uses deterministic templates and heuristics. Optional local inference can be added without a hosted API bill.
- Generated resume content must be grounded in user-provided facts. Never invent employers, dates, credentials, metrics, projects or skills.
- ATS output is a transparent checklist and keyword-overlap estimate, not a proprietary ATS score or hiring probability.
- Job data is manually entered in this release. Future feeds must use documented APIs/feeds, comply with terms, deduplicate, preserve apply URLs and show last-verified timestamps.
- No automated applications.

## Security
- Never expose Supabase service-role or secret keys in a browser.
- Google OAuth requires provider configuration and an allowlisted redirect URL.
- User-owned database tables use RLS and ownership predicates.
- The included migration is optional and has not been applied to any database.
- Google OAuth UI is a configuration foundation only; cloud record sync and protected-route enforcement are not implemented in this first release.
