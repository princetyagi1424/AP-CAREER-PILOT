# AP CareerPilot

A zero-required-spend, local-first career workspace for students and job seekers.

## First working release
- Master profile: personal details, education, skills, projects, experience and certifications
- Editable resume draft with browser print-to-PDF
- Transparent ATS heuristic and optional job-description keyword overlap
- Manual job/opportunity capture and application pipeline
- Cover-letter drafting based only on user-provided evidence
- Interview question practice with saved answers
- Role-based learning roadmap checklist
- Portfolio copy generator
- Local JSON backup and restore
- Optional Supabase Google OAuth configuration

## Zero-cost design
No paid API, paid AI service, payment gateway, or paid domain is required. Core features work without AI. User data is stored in this browser's localStorage by default. Export a JSON backup before changing devices or clearing browser data.

The first release uses deterministic templates and transparent checks. It does not fabricate work history, credentials, metrics, company facts, or job listings.

### Hosting
Cloudflare Pages Free is the preferred static hosting target. Static asset delivery is free under the documented Pages pricing model; Pages Functions, if added later, use Workers quotas. Stay within the Free plan and do not enable paid upgrades.

Vercel Hobby is not the default because its terms restrict Hobby use to personal/non-commercial use.

### Optional cloud account
Settings accepts a Supabase project URL and a **publishable** key for Google OAuth. Never enter a service-role/secret key in the browser. OAuth is a connection foundation only; this release does not sync local records to the database yet. Apply the SQL migration in `supabase/migrations` to a separate Supabase Free project before implementing cloud sync.

The owner's other Supabase projects are unrelated and must not be reused without explicit approval. Supabase Free currently lists 2 active projects, 500 MB database, 1 GB file storage and 50,000 MAU; free projects may pause after a week of inactivity. Check current limits before provisioning.

## Run locally
Open `index.html` through a static server:
```bash
python -m http.server 4173
```
Then visit http://localhost:4173.

## Optional Google OAuth setup
1. Create a separate Supabase Free project only if the free project allowance permits.
2. Enable Google provider in Supabase Authentication and configure OAuth client credentials.
3. Add the deployed app URL and local URL to the Supabase redirect allowlist.
4. Enter the project URL and publishable key in Settings.
5. Click Continue with Google.

Google sign-in does not currently imply cloud data sync. The current app remains local-first.

## Privacy and security
- Profile and application data are stored locally and are not uploaded by default.
- Never expose a Supabase service-role/secret key in a browser.
- The included migration enables RLS and ownership predicates.
- ATS output is a heuristic, not a proprietary ATS score or hiring prediction.
- Job discovery is manual in this release; no unauthorized scraping or auto-apply.
- No paid service is required by the current feature set.

See [docs/research-and-decisions.md](docs/research-and-decisions.md) for source links and architecture decisions.
