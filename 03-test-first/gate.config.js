import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['03-test-first/refund.test.js'],
    coverage: {
      include: ['03-test-first/refund.js'],
      reporter: ['text'],
      thresholds: { lines: 100, branches: 100 }, // below 100% the command fails, so CI fails too
    },
  },
});
