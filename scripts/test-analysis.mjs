import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const source=readFileSync(new URL('../js/resume-app.js',import.meta.url),'utf8');
const ts=source.indexOf('const TERMS='),te=source.indexOf('];',ts)+2;
const hs=source.indexOf('function has('),he=source.indexOf('\nfunction extract(',hs);
const es=he+1,ee=source.indexOf('\nfunction evidence(',es);
const evidenceStart=source.indexOf('function evidence(');
const evidenceEnd=source.indexOf('\nfunction corpus(',evidenceStart);
assert.ok(ts>=0&&te>ts&&hs>=0&&he>hs&&ee>es&&evidenceEnd>evidenceStart,'Keyword functions exist');

const isolated=source.slice(ts,te)+'\n'+source.slice(hs,he)+'\n'+source.slice(es,evidenceStart)+'\n'+source.slice(evidenceStart,evidenceEnd)+'\n({extract,has,evidence})';
const api=vm.runInNewContext(isolated);
const found=api.extract('Required: Java, C++, C, Python, data structures and algorithms. Preferred: React, AWS and SQL.');
for(const term of ['Java','C++','C','Python','Data Structures','Algorithms','React','AWS','SQL'])assert.ok(found.includes(term),'Expected '+term);
const cxx=api.extract('Must know C++ programming.');
assert.ok(cxx.includes('C++')&&!cxx.includes('C'),'C must not match inside C++');
const aliases=api.extract('Experience with JavaScript and Node.js.');
assert.ok(aliases.includes('JavaScript')&&aliases.includes('Node.js'),'Aliases detected');
assert.ok(api.evidence('DSA and JavaScript','Data Structures'),'Profile abbreviations count as evidence');
assert.ok(api.evidence('Node.js and JS','JavaScript'),'Common aliases count as evidence');
console.log('AP CareerPilot analysis tests passed.');
