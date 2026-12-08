import { readFileSync } from 'node:fs';
const src = readFileSync(new URL('./index.js', import.meta.url), 'utf8');
const checks = [
  ['exports name', /export const name = 'dsh-bili-cap'/.test(src)],
  ['inject empty', /export const inject = \[\]/.test(src)],
  ['sets env var', /process\.env\[KEY\] = desired/.test(src)],
  ['key correct', /const KEY = 'BILI_SILENT_DIRECT_MAX_MB'/.test(src)],
  ['default 24', /const DEFAULT_MB = '24'/.test(src)]
];
let ok = true;
for (const [label, pass] of checks) { console.log((pass?'PASS':'FAIL')+' '+label); if(!pass) ok=false; }
// runtime behavior: import and apply with a fake ctx
const prev = process.env.BILI_SILENT_DIRECT_MAX_MB;
delete process.env.BILI_SILENT_DIRECT_MAX_MB;
const mod = await import('./index.js');
mod.apply({});
const set = process.env.BILI_SILENT_DIRECT_MAX_MB === '24';
console.log((set?'PASS':'FAIL')+' apply() sets env to 24'); if(!set) ok=false;
if(prev===undefined) delete process.env.BILI_SILENT_DIRECT_MAX_MB; else process.env.BILI_SILENT_DIRECT_MAX_MB=prev;
console.log(ok ? 'ALL PASS' : 'FAILURES'); process.exit(ok?0:1);
