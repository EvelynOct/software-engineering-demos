import { spawnSync } from 'node:child_process';

// Usage: node 03-test-first/run.js 1-red | 2-green | 3-refactor
const result = spawnSync('npx', ['vitest', 'run', '03-test-first/returns.test.js'], {
  stdio: 'inherit',
  shell: process.platform === 'win32',
  env: { ...process.env, STEP: process.argv[2] ?? '3-refactor' },
});
process.exit(result.status ?? 1);
