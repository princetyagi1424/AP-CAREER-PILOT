# AP CareerPilot

**One Profile. Every Job. The Right Resume.**

AP CareerPilot is a free, local-first workspace focused on one task: create and review a truthful, job-specific resume for each company and position.

## Product scope

1. **Master Profile** — enter contact details, education, skills, professional summary, projects, experience and certifications once.
2. **Target Job** — enter the company, target role and paste the job description.
3. **Job Fit Analysis** — compare recognized job-description skills with evidence in the profile. Separate supported terms from terms not found, and identify wording that appears required or preferred.
4. **Tailored Resume** — reorder relevant skills and projects, choose a student-friendly section order, preview a clean single-column resume and adjust body font size.
5. **Save & Export** — save separate versions for different companies/roles and print to PDF.

## Research and integrity

The layout follows common university career-service guidance: readable standard fonts, a single-column structure, conventional headings, concise factual bullets, and natural use of job-description keywords. Employers and ATS products vary, so no layout can guarantee parsing or selection.

The analysis is a transparent keyword-evidence heuristic, **not** a proprietary ATS score, ATS simulation, qualification decision or hiring prediction. The recognized-skill dictionary is finite; always review the job description manually.

Generated resumes use only facts entered by the applicant. The application does not invent skills, employers, dates, metrics, certifications or project outcomes. Missing skills are never added automatically. Verify every claim before applying.

Research references:
- Harvard College Mignone Center for Career Success: https://careerservices.fas.harvard.edu/resources/create-a-strong-resume/
- UT Dallas University Career Center: https://career.utdallas.edu/career-resource-library/building-a-resume/
- Concordia University Student Success Centre: https://www.concordia.ca/students/success/career-planning/job-search/understanding-applicant-tracking-systems-ats.html
- Virginia Tech Career and Professional Development: https://career.vt.edu/resources/applicant-tracking-systems-ats-friendly-resumes/
- Georgetown University Cawley Career Education Center: https://careercenter.georgetown.edu/major-career-guides/resumes-cover-letters/resume-formatting-tips/

## Privacy and cost

- Core features run in the browser; no account, paid AI API, API key or billing is required.
- Profile and resume information is stored in this browser's local storage.
- No resume or job-description content is sent to an AI vendor.
- Export a JSON backup before clearing browser data or changing devices.
- The PDF action opens the browser print dialog. Choose **Save as PDF** and follow the employer's requested file format.
- Google Fonts are loaded for the application interface; the resume document itself uses standard Arial/Helvetica fonts.

## Run locally

Run: python -m http.server 4173

Open: http://localhost:4173

## Cloudflare Pages Free deployment

Use the repository root as the output directory, Framework preset **None**, and no build command. Keep the Cloudflare account on Free. Do not enable billing or upgrade to a paid service.

## Validation

Run these commands:
- node scripts/check-app.mjs
- node scripts/test-analysis.mjs
- node scripts/test-state.mjs

The checks validate JavaScript syntax, the focused resume workflow, keyword matching boundaries, local storage migration, backups and saved versions.
