export default {
  mutate: ['02-tests-that-miss/sale.js'],
  testRunner: 'vitest',
  vitest: { configFile: '02-tests-that-miss/vitest.before.config.js' },
  reporters: ['clear-text', 'html'],
  htmlReporter: { fileName: '02-tests-that-miss/reports/before.html' },
};
