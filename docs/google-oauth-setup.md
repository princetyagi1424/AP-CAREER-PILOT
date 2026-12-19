# Google OAuth setup for AP CareerPilot

The app is already configured with the AP CareerPilot Supabase project URL and its browser-safe publishable key. Google OAuth still requires the owner's Google OAuth client credentials; those credentials are not available in the repository and must never be committed.

## 1. Create a Google OAuth web client

1. Open the Google Cloud Console and select or create a project.
2. Configure the OAuth consent screen for the intended audience.
3. Create an OAuth 2.0 Client ID with application type **Web application**.
4. Add the deployed Cloudflare Pages origin (and `http://localhost:4173` for local testing) under **Authorized JavaScript origins**.
5. Add this exact authorized redirect URI:

   `https://bxumigrczxntqfaxdvob.supabase.co/auth/v1/callback`

6. Copy the Client ID and Client Secret.

## 2. Enable Google in Supabase

1. Open the [AP CareerPilot Supabase Auth provider settings](https://supabase.com/dashboard/project/bxumigrczxntqfaxdvob/auth/providers).
2. Enable **Google**.
3. Paste the Google Client ID and Client Secret into the provider fields and save.
4. Open Authentication → URL Configuration.
5. Set the Site URL to the exact deployed Cloudflare Pages origin (do not use a guessed pages.dev hostname).
6. Add that same origin to the allowed redirect URLs. For local testing, add `http://localhost:4173`.

## 3. Verify

1. Open AP CareerPilot on the deployed Pages origin.
2. Open Settings → Account & cloud backup.
3. Select **Continue with Google** and complete the Google consent flow.
4. After sign-in, upload the local backup. The app writes one workspace snapshot to `public.career_profiles`.
5. Test restore on a second browser/device only after exporting a local JSON backup first.

## Security and cost

- The browser uses only the Supabase publishable key. Never use a service-role or secret key in frontend code.
- The four career tables have Row Level Security policies scoped to `auth.uid() = user_id`; do not disable RLS.
- Upload and restore are manual and require confirmation before overwriting existing data.
- Local edits are not automatically synced. Export a JSON backup before destructive local actions.
- The Supabase organization/project is on the Free plan. Do not enable billing or upgrade the project for this setup.
