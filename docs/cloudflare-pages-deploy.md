# Deploy AP CareerPilot to Cloudflare Pages Free

This is a static site. The current local-first release needs no build command, paid API, Worker or payment method.

## GitHub-connected deployment

1. Open Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git.
2. Authorize GitHub and select `princetyagi1424/AP-CAREER-PILOT`.
3. Production branch: `main`.
4. Framework preset: **None**.
5. Build command: leave blank.
6. Build output directory: `/` (repository root; if rejected, use `.`).
7. Root directory: `/`.
8. Do not add environment variables for local-first mode.
9. Deploy.

Each push to `main` triggers deployment. Pull requests and other branches can receive preview deployments.

## Verify
- Open the generated `*.pages.dev` URL.
- Test profile save, resume editing, ATS analysis, job tracking, interview notes and JSON export/import.
- Refresh and verify local data persists in the same browser.
- Test mobile layout and browser console.
- Verify offline shell after one successful visit.

## Important limitation
User records currently live in the current browser profile. Google OAuth configuration is only a connection foundation; authenticated cloud synchronization and cross-device data are not complete. Do not advertise sync until implemented and tested.

## Zero-cost guardrails
- Keep Cloudflare on Free.
- Do not enable paid Workers, AI, storage or add-ons.
- Static Pages asset requests are free under documented Pages pricing; Pages Functions use Workers quotas.
- If the dashboard prompts for an upgrade or payment method, stop.

Official docs:
- https://developers.cloudflare.com/pages/get-started/
- https://developers.cloudflare.com/pages/configuration/git-integration/
- https://developers.cloudflare.com/pages/platform/limits/
