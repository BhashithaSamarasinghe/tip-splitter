// Copy src/ to dist/ and stamp the page with the commit being built.
import { cpSync, readFileSync, rmSync, writeFileSync } from 'node:fs';

rmSync('dist', { recursive: true, force: true });
cpSync('src', 'dist', { recursive: true });

// GitHub Actions sets GITHUB_SHA. On your computer it is not set.
const version = process.env.GITHUB_SHA?.slice(0, 7) ?? 'local';
const page = 'dist/index.html';
writeFileSync(page, readFileSync(page, 'utf8').replace('__VERSION__', version));

console.log(`Built dist/ (version ${version})`);
