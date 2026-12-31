import { spawnSync } from 'node:child_process';

// Both files forgot what to do with the new "refunded" event. Which one tells you?
const compile = (file) =>
  spawnSync(
    'npx',
    ['tsc', '--noEmit', '--strict', '--target', 'es2022', '--lib', 'es2022', '--module', 'esnext', '--moduleResolution', 'bundler', `07-switch-to-strategy/${file}`],
    { encoding: 'utf8', shell: process.platform === 'win32' },
  );

console.log('before.ts: the case for "refunded" is missing');
console.log(compile('before.ts').stdout || 'before.ts compiles');
console.log('\nafter-forgotten.ts: the rule for "refunded" is missing');
console.log(compile('after-forgotten.ts').stdout || 'after-forgotten.ts compiles');
