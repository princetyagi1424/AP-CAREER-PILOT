import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const start = html.indexOf('const DEFAULT_SUPABASE_URL=');
const end = html.indexOf('let state=loadState()', start);
assert.ok(start >= 0 && end > start, 'State normalization block must exist');
const source = html.slice(start, end);

const malformed = {
  profile: ['not', 'an', 'object'],
  education: null,
  projects: [{ name: 'Portfolio', link: 'javascript:alert(1)', detail: '<script>bad</script>' }, null],
  resume: { template: 'unknown', headline: 42 },
  resumeVersions: [{ id: 10, name: 'Version', template: 'broken', resume: { headline: 'Safe' } }, { id: '\" onmouseover=\"alert(1)', name: 'Unsafe ID' }],
  jobs: [
    { id: 1, title: 'Unsafe job', company: 'Example', url: 'javascript:alert(1)', status: 'Unknown' },
    { id: '2', title: 'Safe job', company: 'Example', url: 'https://example.com/jobs/1', status: 'Applied' }
  ],
  practice: [{ question: 'Explain your approach', answer: 'Test', category: 'Technical' }],
  roadmap: [{ task: 'Learn testing', done: 'yes', week: 0 }],
  settings: { supabaseUrl: 'https://example.supabase.co/path?redirect=bad', supabaseKey: 7 }
};

const result = vm.runInNewContext(source + '\nnormalizeState(' + JSON.stringify(malformed) + ')', { URL });
assert.equal(result.profile.name, '', 'Malformed profile must fall back to defaults');
assert.ok(Array.isArray(result.education), 'Education must always be an array');
assert.equal(result.projects[0].link, '', 'Unsafe project URLs must be removed');
assert.equal(result.resume.template, 'classic', 'Unknown resume templates must be normalized');
assert.equal(result.resume.headline, '', 'Non-string resume fields must be discarded');
assert.equal(result.jobs[0].url, '', 'JavaScript URLs must never survive backup import');
assert.equal(result.jobs[0].status, 'Interested', 'Unknown pipeline stages must be normalized');
assert.equal(result.jobs[1].url, 'https://example.com/jobs/1', 'Valid HTTPS job links must survive');
assert.equal(result.jobs[1].status, 'Applied', 'Valid pipeline stages must survive');
const enrichedJobInput = JSON.stringify({jobs:[{id:'feed-1',title:'Remote Intern',company:'Example',source:'Jobicy',sourceId:'987654',jobType:'Internship',lastChecked:'2026-12-19T08:00:00Z',deadline:'2027-01-10',followUpDate:'2027-01-12',notes:'Call recruiter'}]});
const enrichedJob = vm.runInNewContext(source + '\nnormalizeState(' + enrichedJobInput + ')', { URL });
assert.equal(enrichedJob.jobs[0].source, 'Jobicy', 'Imported job source must persist');
assert.equal(enrichedJob.jobs[0].deadline, '2027-01-10', 'Application deadlines must persist');
assert.equal(enrichedJob.jobs[0].followUpDate, '2027-01-12', 'Follow-up dates must persist');
assert.equal(enrichedJob.jobs[0].sourceId, '987654', 'External source IDs must persist for deduplication');
const checkedJob = vm.runInNewContext(source + '\nnormalizeState({jobs:[{id:"jobicy-987654",title:"Role",company:"Example",source:"Jobicy",sourceId:"987654",availabilityStatus:"closed",statusCheckedAt:"2026-12-19T09:00:00Z"}]})', { URL });
assert.equal(checkedJob.jobs[0].availabilityStatus, 'closed', 'Provider availability status must persist independently');
assert.equal(checkedJob.jobs[0].statusCheckedAt, '2026-12-19T09:00:00Z', 'Provider status check timestamp must persist');
const invalidAvailability = vm.runInNewContext(source + '\nnormalizeState({jobs:[{id:"jobicy-2",title:"Role",company:"Example",availabilityStatus:"hired"}]})', { URL });
assert.equal(invalidAvailability.jobs[0].availabilityStatus, '', 'Unknown provider availability values must be discarded');
assert.equal(result.resumeVersions[0].template, 'classic', 'Saved versions must validate templates');
assert.equal(result.resumeVersions.length, 1, 'Malformed saved-resume identifiers must be dropped');
assert.equal(result.settings.supabaseUrl, 'https://example.supabase.co', 'Supabase settings must be normalized to an HTTPS origin');
assert.equal(vm.runInNewContext(source + '\nsafeHttpUrl("https://user:pass@example.com")', { URL }), '', 'URLs containing embedded credentials must be rejected');
assert.equal(result.settings.supabaseKey, 'sb_publishable_QhPCo1VVQAm22E8T7BwaSw_HomxT9Ns', 'Invalid keys must fall back to the public project key');
assert.equal(result.roadmap[0].done, false, 'Only boolean completion flags may be imported');
assert.equal(result.roadmap[0].week, 1, 'Roadmap weeks must be clamped to a positive range');
assert.equal(result.schemaVersion, 2, 'Normalized state must carry a schema version');
const assessmentState = vm.runInNewContext(source + '\\nnormalizeState({assessmentHistory:[{category:"DSA",correct:4,total:5,score:80,durationSeconds:125,date:"2026-12-19"},{category:"Invalid",correct:99,score:150,durationSeconds:9999}]})', { URL });
assert.equal(assessmentState.assessmentHistory.length, 2, 'Assessment history must survive local backup normalization');
assert.equal(assessmentState.assessmentHistory[0].score, 80);
assert.equal(assessmentState.assessmentHistory[1].correct, 5, 'Assessment correct counts must be clamped');
assert.equal(assessmentState.assessmentHistory[1].score, 100, 'Assessment scores must be clamped');
assert.equal(assessmentState.assessmentHistory[1].durationSeconds, 600, 'Assessment duration must be capped at the test limit');

const defaults = vm.runInNewContext(source + '\nnormalizeState(null)', { URL });
assert.equal(defaults.profile.level, 'Student / Fresher', 'Missing data must produce complete defaults');
assert.equal(defaults.profile.university, '', 'Student profile must include an optional university field');
assert.equal(defaults.profile.graduationYear, '', 'Student profile must include expected graduation year');
assert.equal(defaults.profile.opportunityType, '', 'Student profile must include internship/placement preference');
const studentProfile = vm.runInNewContext(source + '\nnormalizeState({profile:{university:"GLA University",course:"B.Tech",branch:"CSE",currentYear:"2nd year",graduationYear:"2029",cgpa:"7.76",backlogs:"0",opportunityType:"Both internship and placement",preferredLocations:"Mathura, Remote"}})', { URL });
assert.equal(studentProfile.profile.university, 'GLA University');
assert.equal(studentProfile.profile.graduationYear, '2029');
assert.equal(studentProfile.profile.cgpa, '7.76');
assert.equal(studentProfile.profile.opportunityType, 'Both internship and placement');
assert.deepEqual(Array.from(Object.keys(defaults.settings)).sort(), ['cloudDisabled', 'supabaseKey', 'supabaseUrl']);
const localOnly = vm.runInNewContext(source + '\nnormalizeState({settings:{cloudDisabled:true,supabaseUrl:"",supabaseKey:""}})', { URL });
assert.equal(localOnly.settings.supabaseUrl, '', 'Explicit local-only mode must stay disabled');
assert.equal(localOnly.settings.supabaseKey, '', 'Explicit local-only mode must not restore cloud credentials');
const cloudStart = html.indexOf('function cloudSnapshot(');
const cloudEnd = html.indexOf('async function getCloudClient()', cloudStart);
assert.ok(cloudStart >= 0 && cloudEnd > cloudStart, 'Cloud snapshot helper must exist');
const cloudSource = html.slice(cloudStart, cloudEnd);
const snapshot = vm.runInNewContext(source + '\n' + cloudSource + '\ncloudSnapshot({profile:{name:"Cloud User"},settings:{supabaseUrl:"https://example.supabase.co",supabaseKey:"public-key"}})', { URL });
assert.equal(snapshot.profile.name, 'Cloud User', 'Cloud snapshot must preserve career data');
assert.equal(snapshot.settings.supabaseUrl, '', 'Cloud snapshot must not store local project configuration');
assert.equal(snapshot.settings.supabaseKey, '', 'Cloud snapshot must not store the public key');
assert.equal(snapshot.settings.cloudDisabled, true, 'Cloud snapshot must restore without enabling a second local client');

console.log('AP CareerPilot state tests passed (legacy/malformed backups, URL safety, typed fields and defaults).');
