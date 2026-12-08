import playwright from 'eslint-plugin-playwright';

const eslintConfig = [
  playwright.configs['flat/recommended'],
  {
    files: ['**/*.ts', '**/*.js'],
    // Override or add rules here
    rules: {},
  },
];

export default eslintConfig;
