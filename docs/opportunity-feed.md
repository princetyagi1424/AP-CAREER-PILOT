# Opportunity feed integration

## Current provider: Jobicy public remote-jobs API

- Endpoint: https://jobicy.com/api/jobs
- Public access: no API key or account required.
- Current app request: up to 100 recent engineering-category listings, with an APAC region filter by default and an optional keyword tag.
- Results are remote opportunities, not a complete India-wide on-site internship or placement database.
- The public API returns Jobicy listing URLs. Direct ATS application URLs require Jobicy's optional commercial access; AP CareerPilot does not use it.
- The feed covers listings published within the last seven days and may delay newly published roles. A listing in the feed is not a guarantee that the employer is still accepting applications.
- The app preserves Jobicy as the source, retains its listing URL, records publication and checked timestamps, deduplicates by provider ID, caches public responses for 60 seconds, throttles requests and supports cursor pagination.
- Saved Jobicy records can be checked on demand through the free batch status endpoint (up to 100 IDs per request). The app stores `active`, `closed`, or `unknown` separately from the student's application stage, with a status-check timestamp. A failed request does not turn a listing into `closed`.
- Jobicy asks integrators to keep source attribution, respect the one-request-per-second rate limit, follow Retry-After, and avoid automated synchronization more than once per hour.

Official documentation: https://jobicy.com/jobs-rss-feed

## Eligibility hints

The current eligibility badge is a deterministic heuristic over text present in the saved description. It may compare opportunity type, graduation cohort, CGPA, backlogs and degree keywords when those requirements are explicit and the student profile contains the matching data.

- Likely eligible means only that the explicit rules detected by the heuristic did not conflict with the available profile values.
- Potential mismatch means at least one detected rule appears inconsistent.
- Needs manual review means there was not enough explicit information to evaluate.
- None of these labels is an employer decision, a verified qualification check, or a hiring prediction. The user must open the original listing and confirm eligibility.

## Known limitations

- Only Jobicy's remote listings are integrated in this increment; India-specific on-site and campus placement sources remain to be added.
- The browser smoke suite mocks the provider response. The real API/CORS path must be tested from the deployed Cloudflare Pages origin before claiming live discovery is production-verified.
- Automated scheduled status checks, reminders, calendar integration and multi-source aggregation remain future work. Status checks are currently user-triggered.
