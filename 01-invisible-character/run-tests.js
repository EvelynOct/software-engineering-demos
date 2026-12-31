import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

// Runs the same tests against the "before" or the "after" shop.
const file = fileURLToPath(new URL('./shop.test.js', import.meta.url));
const result = spawnSync(process.execPath, ['--test', file], {
  stdio: 'inherit',
  env: { ...process.env, SHOP: process.argv[2] === 'before' ? 'before' : 'after' },
});
process.exit(result.status ?? 1);
