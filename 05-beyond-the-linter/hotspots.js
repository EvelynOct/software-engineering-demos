// Behavioral analysis with only git: which files change the most, and which change together?
// Usage: node hotspots.js <path to a git repository> [folder]
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const [repo = '.', folder = '.'] = process.argv.slice(2);
const log = execFileSync('git', ['-C', repo, 'log', '--no-merges', '--name-only', '--format=%x00', '--', folder], {
  encoding: 'utf8',
  maxBuffer: 1e9,
});
const isCode = (file) => /\.(js|ts|tsx)$/.test(file) && !/\.(test|spec|e2e-spec|fixture)\.|\.d\.ts$/.test(file);
const commits = log.split('\0').map((c) => [...new Set(c.split('\n').filter((f) => f && isCode(f)))]);

const changes = new Map();
const together = new Map();
for (const files of commits) {
  for (const file of files) changes.set(file, (changes.get(file) ?? 0) + 1);
  if (files.length > 20) continue; // a huge commit says little about coupling
  for (const a of files) for (const b of files) if (a < b) together.set(`${a}\t${b}`, (together.get(`${a}\t${b}`) ?? 0) + 1);
}
const lines = (file) => readFileSync(join(repo, file), 'utf8').split('\n').length;

const hotspots = [...changes].filter(([f]) => existsSync(join(repo, f))).map(([file, n]) => ({ file, changes: n, lines: lines(file) }));
hotspots.sort((a, b) => b.changes * b.lines - a.changes * a.lines);
console.log('HOTSPOTS (changed often and long)');
console.table(hotspots.slice(0, 8));

const pairs = [...together].map(([key, n]) => {
  const [a, b] = key.split('\t');
  return { a, b, together: n, percent: Math.round((100 * n) / Math.min(changes.get(a), changes.get(b))) };
});
console.log('CHANGE TOGETHER (at least 8 shared commits)');
console.table(pairs.filter((p) => p.together >= 8 && existsSync(join(repo, p.a)) && existsSync(join(repo, p.b))).sort((x, y) => y.percent - x.percent || y.together - x.together).slice(0, 8));
