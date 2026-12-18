# Deploy AP CareerPilot to Cloudflare Pages Free

This is a static site. The current release needs no build command, paid API, Worker or payment method.

## GitHub-connected deployment
1. Open Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git.
2. Authorize GitHub and select `princetyagi1424/AP-CAREER-PILOT`.
3. Production branch: `main`.
4. Framework preset: **None**.
5. Build command: leave blank.
6. Build output directory: repository root (`/` or `.`, depending on dashboard validation).
7. Root directory: `/`.
8. No environment variables are required for this static app.
9. Deploy and retain the Free plan.

Each push to `main` triggers deployment after Git integration is enabled.

## Finish Google sign-in
1. Create a Google OAuth Web application client in Google Cloud Console.
2. Add redirect URI: `https://bxumigrczxntqfaxdvob.supabase.co/auth/v1/callback`.
3. Enable Google provider in Supabase Auth and paste the Client ID and Client Secret.
4. Add the Cloudflare Pages URL to Supabase Auth URL Configuration → Redirect URLs.
5. Test sign-in and confirm the status reports cloud backup synced.

Never put the Google Client Secret or Supabase service-role key in the frontend or repository.

## Verify after deploy
- Test profile, resume, ATS, job tracking, interview practice and JSON backup/restore.
- Test Google sign-in, refresh, edit a profile field and confirm cloud sync.
- Sign out and confirm local data remains.
- Test a second browser/device with the same account to verify profile restore.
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
