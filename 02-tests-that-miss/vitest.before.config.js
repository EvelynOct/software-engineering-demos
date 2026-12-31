import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['02-tests-that-miss/before.test.js'],
    coverage: { include: ['02-tests-that-miss/sale.js'], reporter: ['text'] },
  },
});
