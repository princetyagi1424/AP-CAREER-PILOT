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

## Optional sign-in experiment
Google OAuth is not needed for the product's core features. The current UI can test Supabase Google sign-in, but it does not persist career data to Supabase or sync across devices. Do not treat successful OAuth as a backup or sync confirmation. The safest default is to leave this optional configuration blank.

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
