# Deploy AP CareerPilot to Cloudflare Pages Free

This is a static site. The current release needs no build command, paid API, Worker or payment method.

## GitHub-connected deployment
1. Open Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git.
2. Authorize GitHub and select `princetyagi1424/AP-CAREER-PILOT`.
3. Production branch: `main`.
4. Framework preset: **None**.
5. Build command: leave blank (this repository is plain static HTML; no build step is required).
6. Build output directory: `.` (repository root).
7. Root directory: `/` (repository root).
8. No environment variables are required for this static app.
9. Deploy and retain the Free plan.

Each push to `main` triggers deployment only when the Cloudflare Pages project is connected to this exact GitHub repository, `main` is selected as the production branch, and automatic production deployments are enabled. GitHub Actions validation does not itself deploy to Cloudflare.

## Optional Google sign-in and cloud backup
The app is preconfigured with the existing AP CareerPilot Supabase project URL and its browser-safe publishable key. Google OAuth must be enabled in Supabase Auth using your Google OAuth client ID/secret, and the deployed Pages origin must be added to the Auth redirect allowlist. Do not place the Google client secret or a Supabase service-role key in this repository or frontend.

After sign-in, users can manually upload the current workspace to the RLS-protected career_profiles row or restore that backup on another device. Upload and restore ask before overwriting. Local edits are not automatically synchronized. The app stores no credentials in the cloud snapshot.

Never put the Google Client Secret or Supabase service-role key in the frontend or repository.

## Verify after deploy
- Test profile, resume, ATS, job tracking, interview practice and JSON backup/restore.
- Confirm local data remains after a refresh and that JSON backup/restore works.
- Do not expect cross-device profile restore; cloud sync is not implemented.
- Test mobile layout, browser console and offline shell.

## Zero-cost guardrails
- Keep Cloudflare and Supabase on Free.
- Do not enable paid Workers, AI, storage, or add-ons.
- If a dashboard asks for a paid upgrade or payment method, stop.
- Supabase Free quotas apply; this project may pause if inactive. No guarantee of unlimited free usage.

Official docs:
- https://developers.cloudflare.com/pages/get-started/
- https://developers.cloudflare.com/pages/configuration/git-integration/
- https://developers.cloudflare.com/pages/platform/limits/
- https://supabase.com/docs/guides/auth/social-login/auth-google
