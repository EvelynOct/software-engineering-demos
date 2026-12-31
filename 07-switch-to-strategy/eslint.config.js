import sonarjs from 'eslint-plugin-sonarjs';
import tseslint from 'typescript-eslint';

export default [
  { files: ['**/*.ts'], languageOptions: { parser: tseslint.parser }, plugins: { sonarjs }, rules: { 'sonarjs/cognitive-complexity': ['warn', 0] } },
];
