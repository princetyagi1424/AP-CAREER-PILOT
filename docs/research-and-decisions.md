# Product research and architecture decisions

Research date: 18 December 2026.

## Product benchmark

| Benchmark | Publicly described capabilities | CareerPilot decision |
|---|---|---|
| Career Copilot (career-copilot.in) | Job URL intake, ATS matching, resume tailoring, interview preparation, application tracking; paid credit packs after a small free allowance | Build the workflow without credits or paid AI dependency |
| CareerCopilot.in | Resume analysis, job-description matching, mock interview practice; BYOK AI key | Keep core workflow deterministic and private; optional local AI may be added |
| Career Pilot open-source reference | Resume studio, interview simulation, job tracker, portfolio studio, career tools | Use categories as product benchmarks; do not copy code or brand assets |

Sources:
- https://www.career-copilot.in/
- https://www.careercopilot.in/
- https://github.com/anurag3407/career-pilot

Competitor websites are marketing material, not independently verified performance evidence. Do not repeat testimonials, user counts, ATS score claims, or hiring outcomes as facts.

## Zero-spend platform decision

### Cloudflare Pages Free
- Current documentation lists up to 500 builds/month on Free.
- Static asset delivery is free; Functions count against Workers quotas.
- Do not enable paid Workers features or upgrade plans.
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
