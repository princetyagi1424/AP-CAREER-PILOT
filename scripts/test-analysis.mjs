import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const match = html.match(/<script>([\s\S]*?)<\/script>/);
assert.ok(match, 'Inline application script must exist');
const source = match[1];
const taxonomyStart = source.indexOf('const skillTaxonomy=');
const taxonomyEnd = source.indexOf(';\nfunction analyseJobDescription', taxonomyStart) + 1;
const analyzerStart = source.indexOf('function analyseJobDescription(');
const analyzerEnd = source.indexOf("\ndocument.getElementById('tailorResume')", analyzerStart);
assert.ok(taxonomyStart >= 0 && taxonomyEnd > taxonomyStart, 'Skill taxonomy must exist');
assert.ok(analyzerStart >= 0 && analyzerEnd > analyzerStart, 'JD analyzer must exist');

const isolated = source.slice(taxonomyStart, taxonomyEnd) + '\n' + source.slice(analyzerStart, analyzerEnd);
const jd = 'Required: Java and Data Structures. Preferred: AWS. Bachelor degree required. Expected to graduate in 2028.';
const evidence = 'Java, Data Structures. Projects: built and tested an application.';
const result = vm.runInNewContext(isolated + '\nanalyseJobDescription(' + JSON.stringify(jd) + ',' + JSON.stringify(evidence) + ')');
assert.ok(result.found.includes('Java'), 'Evidence-backed Java should be matched');
assert.ok(result.found.includes('Data Structures'), 'Evidence-backed data structures should be matched');
assert.ok(result.missing.includes('AWS'), 'AWS should be flagged as a term to verify');
assert.ok(result.required.some(x => /required/i.test(x)), 'Required sentences should be detected');
assert.ok(result.preferred.some(x => /preferred/i.test(x)), 'Preferred sentences should be detected');
assert.ok(result.eligibility.some(x => /Bachelor|graduate/i.test(x)), 'Education and graduation sentences should be detected');

const cjd = 'Required: C and C++ programming.';
const cevidence = 'C++ project';
const cresult = vm.runInNewContext(isolated + '\nanalyseJobDescription(' + JSON.stringify(cjd) + ',' + JSON.stringify(cevidence) + ')');
assert.ok(cresult.missing.includes('C'), 'C must not be falsely matched from C++');
assert.ok(cresult.found.includes('C++'), 'C++ should match independently');
console.log('AP CareerPilot JD analysis tests passed (skills, evidence, required/preferred language, eligibility and C/C++ boundaries).');
