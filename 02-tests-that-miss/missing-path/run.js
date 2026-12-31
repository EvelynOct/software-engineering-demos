import { spawnSync } from 'node:child_process';

// Usage: node 02-tests-that-miss/missing-path/run.js before | after
const result = spawnSync('npx', ['vitest', 'run', '02-tests-that-miss/missing-path/edge-pairs.test.js'], {
  stdio: 'inherit',
  shell: process.platform === 'win32',
  env: { ...process.env, SHOP: process.argv[2] === 'before' ? 'before' : 'after' },
});
process.exit(result.status ?? 1);
