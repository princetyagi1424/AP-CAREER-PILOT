import { spawn } from 'node:child_process';
import { setTimeout as delay } from 'node:timers/promises';
import { chromium } from 'playwright';
import assert from 'node:assert/strict';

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
  await page.locator('#addEducation').click();
  await page.locator('[data-edu="0"][data-k="degree"]').fill('B.Tech CSE');
  await page.locator('[data-edu="0"][data-k="school"]').fill('Test University');
  await page.locator('[data-edu="0"][data-k="year"]').fill('2029');
  await page.locator('#addProject').click();
  await page.locator('[data-proj="0"][data-k="name"]').fill('Safe Portfolio');
  await page.locator('[data-proj="0"][data-k="detail"]').fill('<img src=x onerror=alert(1)>Built a sample application.');
  await page.locator('#saveProfile').click();
  assert.equal(await page.locator('#avatar').textContent(), 'C');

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
  await page.locator('#jStatus').selectOption('Saved');
  await page.locator('#saveJob').click();
  assert.ok((await page.locator('#jobsTable').innerText()).includes('Software Engineer'));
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
  assert.equal(saved.jobs[0].company, 'Example Corp');
  assert.ok(saved.practice.length > 0);

  // Malformed imported backup must be normalized; javascript: links must not render.
  const unsafeBackup = {
    profile: { name: 'Imported Test', email: 'import@example.com' },
    jobs: [{ id: 'unsafe', title: 'Unsafe link', company: 'Test', url: 'javascript:alert(1)', status: 'Unknown' }]
  };
  await page.locator('[data-page="settings"]').click();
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
