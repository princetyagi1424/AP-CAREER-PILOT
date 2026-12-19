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

## India opportunity source directory

The app links students to the [AICTE National Internship Portal](https://internship.aicte-india.org/internships), [National Career Service](https://ncs.gov.in/), [AICTE Career Portal](https://student-career-portal.aicte-india.org/), Naukri, LinkedIn and Internshala. AICTE describes its portal as a government-run internship source and says student use is free; NCS also states its jobseeker services are free. The official portal pages reviewed do not document a public listing API for third-party integration. CareerPilot therefore links to these sources rather than scraping them or presenting copied listings as live/verified data. Students can add a listing manually to their tracker after checking the original source.

## Eligibility hints

The current eligibility badge is a deterministic heuristic over text present in the saved description. It may compare opportunity type, graduation cohort, CGPA, backlogs and degree keywords when those requirements are explicit and the student profile contains the matching data.

- Likely eligible means only that the explicit rules detected by the heuristic did not conflict with the available profile values.
- Potential mismatch means at least one detected rule appears inconsistent.
- Needs manual review means there was not enough explicit information to evaluate.
- None of these labels is an employer decision, a verified qualification check, or a hiring prediction. The user must open the original listing and confirm eligibility.

## Application operations, reminders and calendar

- Each saved opportunity supports an application stage, deadline, follow-up date and notes. Dashboard actions surface upcoming deadlines and follow-ups.
- The tracker can filter by application stage, opportunity type and provider availability (`active`, `closed`, `unknown`, or not checked).
- Browser reminders are local and user-triggered: the user grants notification permission and selects **Check reminders** to review deadlines/follow-ups due within seven days. They work only while CareerPilot is open and do not run in the background.
- Calendar export creates a standard `.ics` file containing all valid saved deadline and follow-up dates, suitable for importing into a calendar app.

## Known limitations

- Jobicy is the only automatically imported provider and is remote-focused. India-specific government and private portals are available as direct source links; CareerPilot does not scrape them because no official third-party listing API was documented in the reviewed portal material.
- The browser smoke suite mocks the provider response. The real API/CORS path must be tested from the deployed Cloudflare Pages origin before claiming live discovery is production-verified.
- Scheduled/background status checks, push/email reminders, automatic calendar sync, and multi-source API aggregation remain future work. Provider status checks and browser reminders are user-triggered.
