// A very small "lint" step: fail if any JavaScript file has a syntax error.
import { execFileSync } from 'node:child_process';
import { readdirSync } from 'node:fs';
import { join } from 'node:path';

let failed = false;

for (const folder of ['src', 'tests', 'scripts']) {
  for (const name of readdirSync(folder)) {
    if (!name.endsWith('.js')) continue;
    const file = join(folder, name);
    try {
      execFileSync(process.execPath, ['--check', file], { stdio: 'inherit' });
      console.log(`ok   ${file}`);
    } catch {
      console.error(`FAIL ${file}`);
      failed = true;
    }
  }
}

process.exit(failed ? 1 : 0);
