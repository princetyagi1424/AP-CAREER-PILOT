import { spawn } from 'node:child_process';
import { setTimeout as delay } from 'node:timers/promises';
import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const server = spawn('python3', ['-m', 'http.server', '4173', '--bind', '127.0.0.1'], {
  cwd: new URL('..', import.meta.url),
  stdio: 'ignore'
});
let browser;
try {
  let ready = false;
  for (let attempt = 0; attempt < 40; attempt++) {
    try {
      const response = await fetch('http://127.0.0.1:4173/', { headers: { connection: 'close' } });
      await response.arrayBuffer();
      if (response.ok) { ready = true; break; }
    } catch {}
    await delay(250);
  }
  assert.ok(ready, 'Static test server must start');

  browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ serviceWorkers: 'block', acceptDownloads: true });
  const page = await context.newPage();
  await page.addInitScript(() => { class MockNotification { static permission = 'granted'; constructor(title, options) { globalThis.__careerNotifications.push({ title, body: options?.body || '' }); } static requestPermission() { return Promise.resolve('granted'); } } globalThis.__careerNotifications = []; globalThis.Notification = MockNotification; });
  await page.route('https://esm.sh/@supabase/supabase-js@2', route => route.fulfill({
    status: 200,
    contentType: 'application/javascript',
    headers: { 'access-control-allow-origin': '*' },
    body: `let session = null;
let row = null;
let listener = null;
globalThis.__mockSupabase = { get row() { return row; } };
export function createClient() {
  return {
    auth: {
      onAuthStateChange(callback) { listener = callback; return { data: { subscription: { unsubscribe() {} } } }; },
      async getSession() { return { data: { session }, error: null }; },
      async getUser() { return { data: { user: session?.user || null }, error: null }; },
      async signInWithOAuth() { session = { user: { id: 'smoke-user', email: 'smoke@example.com' } }; listener?.('SIGNED_IN', session); return { error: null }; },
      async signOut() { session = null; listener?.('SIGNED_OUT', null); return { error: null }; }
    },
    from(table) {
      if (table !== 'career_profiles') throw new Error('Unexpected table: ' + table);
      let userId = null;
      const query = {
        select() { return query; },
        eq(column, value) { if (column === 'user_id') userId = value; return query; },
        async maybeSingle() { return { data: row && row.user_id === userId ? { profile: row.profile, updated_at: row.updated_at } : null, error: null }; },
        async upsert(value) { row = value; return { error: null }; }
      };
      return query;
    }
  };
}`
  }));
  await page.route('https://jobicy.com/api/jobs**', route => route.fulfill({
    status: 200,
    contentType: 'application/json',
    headers: { 'access-control-allow-origin': '*' },
    body: JSON.stringify({
      success: true,
      jobCount: 1,
      jobs: [{
        id: 987654,
        url: 'https://jobicy.com/jobs/example-intern',
        jobTitle: 'Software Engineering Intern',
        companyName: 'Example Remote',
        jobGeo: 'APAC',
        jobType: ['Internship'],
        jobLevel: 'Entry-level',
        jobExcerpt: 'B.Tech internship for graduating in 2029 with minimum CGPA 7.0 and no active backlogs. Skills: Java, Data Structures, SQL.',
        pubDate: '2026-12-19T07:00:00Z',
        salaryMin: 1000,
        salaryMax: 1500,
        salaryCurrency: 'USD',
        salaryPeriod: 'monthly'
      }]
    })
  }));
  await page.route('https://jobicy.com/api/jobs/status**', route => route.fulfill({
    status: 200,
    contentType: 'application/json',
    headers: { 'access-control-allow-origin': '*' },
    body: JSON.stringify({ success: true, jobs: [{ id: 987654, status: 'closed' }] })
  }));
  const pageErrors = [];
  page.on('pageerror', error => pageErrors.push(error.message));
  await page.goto('http://127.0.0.1:4173/', { waitUntil: 'domcontentloaded' });
  await assert.doesNotReject(() => page.locator('#page-overview.active').waitFor());

  // Profile, education and project CRUD + persistence.
  await page.locator('#nav [data-page="profile"]').click();
  await page.locator('#pName').fill('CareerPilot Smoke Test');
  await page.locator('#pEmail').fill('smoke@example.com');
  await page.locator('#pTarget').fill('Software Engineer');
  await page.locator('#pSummary').fill('Computer science student building and testing web applications.');
  await page.locator('#pSkills').fill('Java, Data Structures, JavaScript');
  await page.locator('#pUniversity').fill('GLA University');
  await page.locator('#pCourse').fill('B.Tech');
  await page.locator('#pBranch').fill('CSE (AI & DS)');
  await page.locator('#pCurrentYear').selectOption('2nd year');
  await page.locator('#pGraduationYear').fill('2029');
  await page.locator('#pCgpa').fill('7.76');
  await page.locator('#pBacklogs').fill('0');
  await page.locator('#pOpportunityType').selectOption('Both internship and placement');
  await page.locator('#pPreferredLocations').fill('Mathura, Remote');
  await page.locator('#addEducation').click();
  await page.locator('[data-edu="0"][data-k="degree"]').fill('B.Tech CSE');
  await page.locator('[data-edu="0"][data-k="school"]').fill('Test University');
  await page.locator('[data-edu="0"][data-k="year"]').fill('2029');
  await page.locator('#addProject').click();
  await page.locator('[data-proj="0"][data-k="name"]').fill('Safe Portfolio');
  await page.locator('[data-proj="0"][data-k="detail"]').fill('<img src=x onerror=alert(1)>Built a sample application.');
  await page.locator('#saveProfile').click();
  assert.equal(await page.locator('#avatar').textContent(), 'C');
  await page.locator('#nav [data-page="overview"]').click();
  assert.ok((await page.locator('#studentSnapshot').innerText()).includes('GLA University'));
  assert.ok((await page.locator('#studentSnapshot').innerText()).includes('2029'));
  assert.ok((await page.locator('#nextActionTitle').innerText()).length > 0);

  // Resume preview must escape user content and export RTF.
  await page.locator('#nav [data-page="resume"]').click();
  await page.locator('#rHeadline').fill('Junior Software Engineer');
  await page.locator('#rSummary').fill('Computer science student with project experience.');
  await page.locator('#rSkills').fill('Java, DSA, JavaScript');
  await page.locator('#rDetails').fill('Built and tested a responsive web application.');
  await page.locator('#refreshResume').click();
  assert.ok((await page.locator('#resumePreview').innerText()).includes('CareerPilot Smoke Test'));
  assert.equal(await page.locator('#resumePreview img').count(), 0, 'Resume preview must not interpret user HTML');
  const rtfDownload = page.waitForEvent('download');
  await page.locator('#exportResumeRtf').click();
  assert.equal((await rtfDownload).suggestedFilename(), 'resume.rtf');

  // ATS checker.
  await page.locator('#nav [data-page="ats"]').click();
  await page.locator('#atsResume').fill('Alex Example\nemail alex@example.com\nEDUCATION\nB.Tech\nPROJECTS\nBuilt a Java application and tested it.\nSKILLS\nJava, Data Structures, Git, GitHub. '.repeat(8));
  await page.locator('#atsJob').fill('Required: Java and Data Structures. Preferred: AWS.');
  await page.locator('#runAts').click();
  assert.notEqual(await page.locator('#atsScore').textContent(), '—');

  // Opportunity creation and pipeline transition.
  await page.locator('#nav [data-page="jobs"]').click();
  await page.locator('#addJobBtn').click();
  await page.locator('#jTitle').fill('Software Engineer');
  await page.locator('#jCompany').fill('Example Corp');
  await page.locator('#jUrl').fill('https://example.com/careers/role');
  await page.locator('#jType').selectOption('Full-time');
  await page.locator('#jDeadline').fill('2026-12-25');
  await page.locator('#jFollowUp').fill('2026-12-26');
  await page.locator('#jNotes').fill('Follow up with campus recruiter.');
  await page.locator('#jStatus').selectOption('Saved');
  await page.locator('#saveJob').click();
  assert.ok((await page.locator('#jobsTable').innerText()).includes('Software Engineer'));
  assert.ok((await page.locator('#jobsTable').innerText()).includes('2026-12-25'));
  await page.locator('#jobsTable [data-edit-job]').click();
  const originalManualDate = await page.evaluate(() => JSON.parse(localStorage.getItem('ap-career-pilot-v1') || '{}').jobs.find(job => job.company === 'Example Corp').date);
  await page.locator('#jNotes').fill('Updated placement officer follow-up.');
  await page.locator('#saveJob').click();
  assert.ok((await page.locator('#jobsTable').innerText()).includes('2026-12-25'));
  assert.equal(await page.evaluate(() => JSON.parse(localStorage.getItem('ap-career-pilot-v1') || '{}').jobs.find(job => job.company === 'Example Corp').date), originalManualDate, 'Editing must preserve the original saved date');
  await page.locator('#enableJobReminders').click();
  await page.locator('#checkJobReminders').click();
  assert.equal(await page.evaluate(() => globalThis.__careerNotifications.length), 1, 'Upcoming deadline and follow-up actions should create a browser reminder');
  assert.ok((await page.locator('#feedStatus').innerText()).includes('upcoming application actions'));
  const calendarDownloadPromise = page.waitForEvent('download');
  await page.locator('#exportJobCalendar').click();
  const calendarDownload = await calendarDownloadPromise;
  assert.equal(calendarDownload.suggestedFilename(), 'ap-careerpilot-opportunities.ics');
  const calendarText = await readFile(await calendarDownload.path(), 'utf8');
  assert.ok(calendarText.includes('BEGIN:VCALENDAR') && calendarText.includes('END:VCALENDAR'));
  assert.equal((calendarText.match(/BEGIN:VEVENT/g) || []).length, 2, 'Calendar export should include both the deadline and follow-up');
  assert.ok(calendarText.includes('DTSTART;VALUE=DATE:20261225'));
  assert.ok(calendarText.includes('DTSTART;VALUE=DATE:20261226'));
  await page.locator('#addJobBtn').click();
  assert.equal(await page.locator('#jTitle').inputValue(), '', 'New opportunity form must not retain the previous title');
  assert.equal(await page.locator('#jCompany').inputValue(), '', 'New opportunity form must not retain the previous company');
  assert.equal(await page.locator('#jStatus').inputValue(), 'Interested', 'New opportunity form must reset the application stage');
  await page.locator('#closeJob').click();
  await page.locator('#nav [data-page="overview"]').click();
  assert.ok((await page.locator('#upcomingActions').innerText()).includes('Deadline'));
  assert.ok((await page.locator('#upcomingActions').innerText()).includes('Follow-up'));
  await page.locator('#nav [data-page="jobs"]').click();
  await page.locator('#fetchRemoteJobs').click();
  await page.locator('#jobsTable').getByText('Software Engineering Intern', { exact: false }).waitFor();
  assert.ok((await page.locator('#jobsTable').innerText()).includes('Example Remote'));
  assert.ok((await page.locator('#jobsTable').innerText()).includes('Likely eligible'));
  assert.ok((await page.locator('#jobsTable').innerText()).includes('67% match'), 'Opportunity skill coverage must compare the profile evidence with detected job skills');
  await page.locator('#jobsTable tr').filter({ hasText: 'Example Remote' }).locator('[data-edit-job]').click();
  await page.locator('#jNotes').fill('Check original Jobicy listing before applying.');
  await page.locator('#saveJob').click();
  const editedFeedJob = await page.evaluate(() => JSON.parse(localStorage.getItem('ap-career-pilot-v1') || '{}').jobs.find(job => job.sourceId === '987654'));
  assert.equal(editedFeedJob.source, 'Jobicy', 'Editing an imported listing must preserve source attribution');
  assert.equal(editedFeedJob.sourceId, '987654', 'Editing an imported listing must preserve its deduplication ID');
  await page.locator('#checkJobicyStatus').click();
  await page.locator('#feedStatus').getByText('1 closed', { exact: false }).waitFor();
  assert.ok((await page.locator('#jobsTable tr').filter({ hasText: 'Example Remote' }).innerText()).includes('Closed'), 'Provider closure status must be shown separately from application stage');
  const checkedFeedJob = await page.evaluate(() => JSON.parse(localStorage.getItem('ap-career-pilot-v1') || '{}').jobs.find(job => job.sourceId === '987654'));
  assert.equal(checkedFeedJob.availabilityStatus, 'closed');
  assert.ok(checkedFeedJob.statusCheckedAt, 'Provider status check timestamp must persist');
  await page.locator('#jobAvailabilityFilter').selectOption('closed');
  assert.ok((await page.locator('#jobsTable').innerText()).includes('Example Remote'), 'Availability filter should retain closed provider listings');
  await page.locator('#jobAvailabilityFilter').selectOption('active');
  assert.ok(!(await page.locator('#jobsTable').innerText()).includes('Example Remote'), 'Availability filter should exclude listings outside the selected state');
  await page.locator('#jobAvailabilityFilter').selectOption('all');
  await page.locator('#fetchRemoteJobs').click();
  assert.equal(await page.locator('#jobsTable tr').count(), 2, 'Repeated feed imports must deduplicate by source listing ID');
  await page.locator('#jobTypeFilter').selectOption('internship');
  assert.equal(await page.locator('#jobsTable tr').count(), 1, 'Opportunity type filter must narrow listings');
  await page.locator('#jobTypeFilter').selectOption('all');
  await page.locator('#nav [data-page="tracker"]').click();
  await page.locator('#kanban select[data-stage]').first().selectOption('Applied');

  // Cover letter, company interview practice, roadmap and portfolio.
  await page.locator('#nav [data-page="cover"]').click();
  await page.locator('#cCompany').fill('Example Corp');
  await page.locator('#cRole').fill('Software Engineer');
  await page.locator('#cEvidence').fill('Built a Java project and tested its edge cases');
  await page.locator('#makeLetter').click();
  assert.ok((await page.locator('#letterOutput').inputValue()).includes('Example Corp'));

  await page.locator('#nav [data-page="interview"]').click();
  await page.locator('#iCompany').selectOption('Microsoft');
  await page.locator('#newQuestion').click();
  assert.ok((await page.locator('#questionBox').innerText()).includes('Microsoft'));
  await page.locator('#iAnswer').fill('I clarified requirements, implemented the solution and tested boundary cases.');
  await page.locator('#saveAnswer').click();
  assert.ok((await page.locator('#practiceHistory').innerText()).includes('Microsoft'));

  await page.locator('#nav [data-page="assessments"]').click();
  await page.locator('#assessmentCategory').selectOption('Aptitude');
  await page.locator('#startAssessment').click();
  assert.equal(await page.locator('[data-assessment-answer]').count(), 20);
  await page.locator('[data-assessment-answer][data-question="0"][value="1"]').check();
  await page.locator('#submitAssessment').click();
  assert.ok((await page.locator('#assessmentResult').innerText()).includes('Result: 1/5 (20%)'));
  assert.equal(await page.locator('#assessmentAttempts').innerText(), '1');
  assert.ok((await page.locator('#assessmentHistory').innerText()).includes('Aptitude'));
    await page.locator('#nav [data-page="roadmap"]').click();
  await page.locator('#roadRole').fill('Frontend Engineer');
  await page.locator('#generateRoadmap').click();
  assert.ok(await page.locator('#roadmapList .list-row').count() > 0);

  await page.locator('#nav [data-page="portfolio"]').click();
  await page.locator('#buildPortfolio').click();
  assert.ok((await page.locator('#portfolioText').inputValue()).includes('CareerPilot Smoke Test'));

  // Browser-local persistence after reload.
  await page.reload({ waitUntil: 'domcontentloaded' });
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('ap-career-pilot-v1') || '{}'));
  assert.equal(saved.profile.name, 'CareerPilot Smoke Test');
  assert.ok(saved.jobs.some(job => job.company === 'Example Corp'));
  assert.ok(saved.jobs.some(job => job.source === 'Jobicy' && job.sourceId === '987654'));
  assert.ok(saved.practice.length > 0);

  // Malformed imported backup must be normalized; javascript: links must not render.
  const unsafeBackup = {
    profile: { name: 'Imported Test', email: 'import@example.com' },
    jobs: [{ id: 'unsafe', title: 'Unsafe link', company: 'Test', url: 'javascript:alert(1)', status: 'Unknown' }]
  };
  await page.locator('[data-page="settings"]').click();
  await page.locator('#page-settings.active').waitFor();
  await page.locator('#importFile').setInputFiles({
    name: 'unsafe-backup.json',
    mimeType: 'application/json',
    buffer: Buffer.from(JSON.stringify(unsafeBackup))
  });
  await page.locator('#toast.show').waitFor();
  await page.locator('#nav [data-page="jobs"]').click();
  assert.equal(await page.locator('#jobsTable a[href^="javascript:"]').count(), 0);
  assert.ok((await page.locator('#jobsTable').innerText()).includes('Unsafe link'));

  // Storage quota failures must not be reported as successful persistence.
  await page.locator('[data-page="profile"]').click();
  await page.evaluate(() => {
    window.__originalSetItem = Storage.prototype.setItem;
    Storage.prototype.setItem = function () { throw new Error('simulated quota failure'); };
  });
  await page.locator('#saveProfile').click();
  assert.ok((await page.locator('#toast').innerText()).includes('memory only'));
  await page.evaluate(() => { Storage.prototype.setItem = window.__originalSetItem; });
  await page.locator('#saveProfile').click();
  assert.ok((await page.locator('#toast').innerText()).includes('Profile saved'));

  // Supabase auth and manual cloud backup/restore use the user's RLS-protected row.
  await page.locator('[data-page="settings"]').click();
  await page.locator('#page-settings.active').waitFor();
  await page.waitForFunction(() => !!window.__mockSupabase);
  await page.locator('#googleLogin').click();
  await page.locator('#cloudPush').waitFor({ state: 'visible' });
  await page.locator('[data-page="profile"]').click();
  await page.locator('#pName').fill('Cloud Backup Source');
  await page.locator('#saveProfile').click();
  await page.locator('[data-page="settings"]').click();
  await page.locator('#page-settings.active').waitFor();
  assert.ok((await page.locator('#syncStatus').innerText()).includes('not uploaded yet'));
  await page.locator('#cloudPush').click();
  await page.waitForFunction(() => !!window.__mockSupabase?.row);
  const cloudRow = await page.evaluate(() => window.__mockSupabase.row);
  assert.equal(cloudRow.user_id, 'smoke-user');
  assert.equal(cloudRow.profile.profile.name, 'Cloud Backup Source');
  assert.equal(cloudRow.profile.settings.supabaseKey, '', 'Cloud backup must not include local project keys');
  assert.ok(!(await page.locator('#syncStatus').innerText()).includes('not uploaded yet'), 'Successful upload must clear the unsynced state');

  await page.locator('[data-page="profile"]').click();
  await page.locator('#pName').fill('Local Overwrite');
  await page.locator('#saveProfile').click();
  await page.locator('[data-page="settings"]').click();
  await page.locator('#page-settings.active').waitFor();
  page.once('dialog', dialog => dialog.accept());
  await page.locator('#cloudRestore').click();
  await page.locator('[data-page="profile"]').click();
  assert.equal(await page.locator('#pName').inputValue(), 'Cloud Backup Source');
  await page.locator('[data-page="settings"]').click();
  await page.locator('#page-settings.active').waitFor();
  await page.locator('#googleLogout').click();
  await page.locator('#googleLogin').waitFor({ state: 'visible' });
  assert.deepEqual(pageErrors, [], 'No uncaught browser errors should occur during smoke flows');

  // Small-screen navigation should remain reachable.
  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator('#menuBtn').click();
  assert.ok(await page.locator('#sidebar.open').count() === 1);
  assert.equal(await page.locator('#menuBtn').getAttribute('aria-expanded'), 'true');
  await page.locator('#themeBtn').click();
  assert.equal(await page.locator('#themeBtn').getAttribute('aria-pressed'), 'true');
  console.log('AP CareerPilot browser smoke tests passed (profile, resume, ATS, jobs, tracker, cover letter, interview, roadmap, portfolio, persistence, import safety and mobile navigation).');
} finally {
  if (browser) await browser.close();
  server.kill();
}
