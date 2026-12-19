import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const script = html.match(/<script>([\\s\\S]*?)<\\/script>/);
if (!script) throw new Error('Inline application script not found');
new vm.Script(script[1], { filename: 'index.html:inline-script' });

const required = [
  'Master profile', 'Resume studio', 'ATS checker', 'Job discovery',
  'Application tracker', 'Cover letter', 'Interview practice',
  'Career roadmap', 'Portfolio builder', 'Export backup',
  'exportResumeRtf', 'deleteResumeVersion', 'resumeToRtf',
  'PROFESSIONAL SUMMARY', 'CERTIFICATIONS'
];
for (const label of required) {
  if (!html.includes(label)) throw new Error('Missing required module/control: ' + label);
}

const ids = [...html.matchAll(/\\bid="([^"]+)"/g)].map(match => match[1]);
const duplicates = [...new Set(ids.filter((id, index) => ids.indexOf(id) !== index))];
if (duplicates.length) throw new Error('Duplicate HTML ids: ' + duplicates.join(', '));

console.log('AP CareerPilot static checks passed (syntax, required controls, unique ids).');
