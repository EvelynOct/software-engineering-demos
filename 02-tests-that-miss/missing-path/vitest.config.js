import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: { coverage: { include: ['02-tests-that-miss/missing-path/search.before.js'], reporter: ['text'] } },
});
