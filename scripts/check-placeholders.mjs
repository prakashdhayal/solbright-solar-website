// Lists what the client still has to give us. Runs before each build; only warns.
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');
const site = read('src/data/site.ts');
const missing = [];
for (const line of site.split('\n')) {
  const tbd = line.match(/^\s*(\w+):\s*TBD\b/);
  const empty = line.match(/^export const (\w+).*= \[\];/);
  if (tbd) missing.push(`site.ts: ${tbd[1]}`);
  if (empty) missing.push(`site.ts: ${empty[1]} (none yet)`);
}
if (/SITE_URL = '[^']*github\.io/.test(site)) missing.push("site.ts: SITE_URL - the client's domain");
if (/SAMPLE = true/.test(read('src/data/materials.ts'))) missing.push("materials.ts: every product row is a SAMPLE - the client's own stock list");
console.log(missing.length ? `\n[placeholders] Still to be provided (${missing.length}):\n${missing.map((m) => `  - ${m}`).join('\n')}\n` : '[placeholders] None left.');
