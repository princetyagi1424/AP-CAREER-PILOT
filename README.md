# AP CareerPilot

A zero-required-spend career workspace for students and job seekers.

## Included features
- Master career profile: education, skills, experience, projects and certifications
- Editable resume and browser print-to-PDF
- Explainable ATS checklist and job-description keyword overlap
- Manual job capture and application pipeline
- Evidence-grounded cover-letter drafting
- Interview question practice and saved answers
- Role-based learning roadmap
- Portfolio copy generator
- Local JSON backup/restore
- Supabase Google OAuth entry point and cloud profile backup/sync
- Offline app-shell support

## Zero-cost design
No paid AI API, payment gateway, paid domain, or paid hosting is required. The app works without AI. Local-first mode stores records in the browser. When the user signs in with Google after OAuth setup, the app backs up the career workspace to Supabase.

Cloud sync currently stores the application state in the authenticated user's `career_profiles` row. Other schema tables are reserved for future normalized modules. Export a JSON backup before clearing browser data or changing devices.

The first release uses deterministic templates and heuristics. It does not fabricate work history, credentials, metrics, company facts, or job listings.

## Supabase project
- Project: **AP CareerPilot**
- Organization: **AP PROJECTS**
- Region: **ap-south-1 (Mumbai)**
- Project ref: `bxumigrczxntqfaxdvob`
- Plan intent: Free only; no billing upgrade.
- The migration at `supabase/migrations/20261218000000_initial_schema.sql` has been applied.
- Publishable key and URL are preconfigured in the app. Never put a service-role key in browser code.

### Finish Google OAuth setup
Google OAuth cannot be enabled without an OAuth Client ID and Client Secret owned by the project owner.

1. In Google Cloud Console, create an OAuth client of type **Web application**.
2. Add this Authorized redirect URI:
   `https://bxumigrczxntqfaxdvob.supabase.co/auth/v1/callback`
3. In Supabase Dashboard → Authentication → Sign In / Providers → Google, enable Google and paste the Client ID and Client Secret.
4. Add your eventual Cloudflare Pages URL (and local development URL) to Supabase Authentication → URL Configuration → Redirect URLs.
5. Save settings and test **Continue with Google**.

Do not paste the Google Client Secret into the frontend or GitHub. Google Cloud may display quota notices; do not enable any paid services or billing.

## Cloudflare Pages Free deployment
See [docs/cloudflare-pages-deploy.md](docs/cloudflare-pages-deploy.md). Connect this GitHub repository, choose `main`, select Framework preset **None**, leave build command blank and set output directory to repository root. Do not add paid add-ons or billing.

## Run locally
```bash
python -m http.server 4173
```
Open http://localhost:4173.

## Product limitations
- Job discovery is manual in this release; no unauthorized scraping or auto-apply.
- ATS output is a heuristic, not a proprietary ATS score or hiring prediction.
- Company intelligence, automated job feeds, LinkedIn/GitHub analysis, DOCX import/export, multi-template resume versions, and interview scoring are future modules.
- Cloud sync requires Google OAuth provider configuration before first sign-in.
- Supabase Free has quotas and may pause inactive projects. Stay on $0 plan; stop rather than upgrade.

See [docs/research-and-decisions.md](docs/research-and-decisions.md) and [docs/implementation-status.md](docs/implementation-status.md).
