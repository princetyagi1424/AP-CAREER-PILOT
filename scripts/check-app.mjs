import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const serviceWorker = readFileSync(new URL('../sw.js', import.meta.url), 'utf8');
const browserSmoke = readFileSync(new URL('./browser-smoke.mjs', import.meta.url), 'utf8');
const headers = readFileSync(new URL('../_headers', import.meta.url), 'utf8');
const migration = readFileSync(new URL('../supabase/migrations/20261218135136_initial_careerpilot_schema.sql', import.meta.url), 'utf8');
const script = html.match(/<script>([\s\S]*?)<\/script>/);
if (!script) throw new Error('Inline application script not found');
new vm.Script(script[1], { filename: 'index.html:inline-script' });

const required = [
  'Master profile', 'Resume studio', 'MNC playbook', 'ATS checker',
  'Job discovery', 'Application tracker', 'Cover letter',
  'Interview practice', 'Career roadmap', 'Portfolio builder',
  'resumeQuality', 'renderResumeQuality', 'analyseJobDescription',
  'skillTaxonomy', 'exportResumeRtf', 'resumeToRtf',
  'deleteResumeVersion', 'PROFESSIONAL SUMMARY', 'CERTIFICATIONS',
  'sourceLabel', 'containsTerm', 'companyQuestions', 'iCompany',
  'normalizeState', 'safeHttpUrl', 'safeOriginUrl', 'aria-live="polite"',
  'cloudSnapshot', 'uploadCloudBackup', 'restoreCloudBackup', 'career_profiles', 'signInWithOAuth', 'DEFAULT_SUPABASE_URL'
];
for (const label of required) {
  if (!html.includes(label)) throw new Error('Missing required module/control: ' + label);
}

for (const id of ["pUniversity","pCourse","pBranch","pCurrentYear","pGraduationYear","pCgpa","pBacklogs","pOpportunityType","pPreferredLocations","nextActionTitle","studentSnapshot"]) {
  if (!html.includes('id="' + id + '"')) throw new Error('Missing student foundation UI field: ' + id);
}
if (!html.includes('Your next best action') || !html.includes('Student placement profile')) throw new Error('Student dashboard cockpit is incomplete');
for (const token of ["fetchRemoteJobs","eligibilityFor","feedGeo","jobTypeFilter","jDeadline","jFollowUp","jNotes","lastChecked","publishedAt","Jobicy"]) if (!html.includes(token)) throw new Error('Missing opportunity intelligence feature: ' + token);
for (const token of ['upcomingActions','loadMoreJobs','nextCursor','apcp-jobicy-last-request','sessionStorage']) if (!html.includes(token)) throw new Error('Missing opportunity freshness/deadline workflow: ' + token);
for (const source of ["internship.aicte-india.org/internships","ncs.gov.in/","student-career-portal.aicte-india.org","naukri.com/internship-jobs","linkedin.com/jobs/internship-jobs","internshala.com"]) if (!html.includes(source)) throw new Error('Missing India student opportunity source: ' + source);
if (!html.includes('openJobEditor') || !html.includes('data-edit-job')) throw new Error('Application records must support editing');
for (const token of ['skillFit=analyseJobDescription','Skill fit','source-hub','India student opportunity portals']) if (!html.includes(token)) throw new Error('Missing opportunity skill/source directory: ' + token);
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
const duplicates = [...new Set(ids.filter((id, index) => ids.indexOf(id) !== index))];
if (duplicates.length) throw new Error('Duplicate HTML ids: ' + duplicates.join(', '));

if (html.includes(String.fromCharCode(92) + 'ndocument.addEventListener')) {
  throw new Error('Found a literal escaped newline before an event listener');
}
if (!html.includes('CareerPilot does not claim access to private selected-candidate resumes')) {
  throw new Error('Missing research integrity notice');
}

if (html.includes("supabaseUrl=state.settings.supabaseUrl||'https://") || html.includes("supabaseKey=state.settings.supabaseKey||'sb_publishable_")) {
  throw new Error('Supabase project credentials must not be prefilled in the public app');
}
if (!html.includes('Each account can access only its own data through database Row Level Security.') || !html.includes('Your data stays on this device unless you upload a cloud backup.')) {
  throw new Error('Cloud backup ownership and local-first storage rules must be explicit in the UI');
}
if (!serviceWorker.includes("const CACHE = 'ap-careerpilot-static-v4'") || !serviceWorker.includes("'./favicon.svg'") || !serviceWorker.includes('fetch(event.request).then(response =>')) {
  throw new Error('Service worker must use a versioned cache and network-first updates');
}
if (!browserSmoke.includes('serviceWorkers: \'block\'') || !browserSmoke.includes('Unsafe link')) {
  throw new Error('Browser smoke tests must cover local app flows and unsafe imported links');
}
if (!headers.includes('Content-Security-Policy:') || !headers.includes("script-src 'self' 'unsafe-inline' https://esm.sh") || !headers.includes('X-Content-Type-Options: nosniff')) {
  throw new Error('Cloudflare Pages security headers must include the app CSP and MIME protection');
}
for (const table of ['career_profiles', 'career_resumes', 'career_opportunities', 'career_practice_sessions']) {
  if (!migration.includes('create table if not exists public.' + table) || !migration.includes('alter table public.' + table + ' enable row level security')) {
    throw new Error('Supabase migration must provision and protect ' + table);
  }
}
if (!migration.includes('using ((select auth.uid()) = user_id)') || !migration.includes('with check ((select auth.uid()) = user_id)')) {
  throw new Error('Supabase policies must scope both reads and writes to the authenticated user');
}
console.log('AP CareerPilot static checks passed (JS syntax, modules, unique IDs, privacy, accessibility and PWA update safeguards).');
