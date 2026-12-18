import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const script = html.match(/<script>([\s\S]*?)<\/script>/);
if (!script) throw new Error('Inline application script not found');
new vm.Script(script[1], { filename: 'index.html:inline-script' });

const required = [
  'Master profile', 'Resume studio', 'ATS checker', 'Job discovery',
  'Application tracker', 'Cover letter', 'Interview practice',
  'Career roadmap', 'Portfolio builder', 'Export backup'
];
for (const label of required) {
  if (!html.includes(label)) throw new Error('Missing required module: ' + label);
}
console.log('AP CareerPilot static checks passed.');
