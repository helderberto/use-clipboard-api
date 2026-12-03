import { reactLibrary } from '@helderberto/eslint-config/react-library';
import vitest from '@vitest/eslint-plugin';

export default [
  { ignores: ['dist/', 'coverage/'] },
  ...reactLibrary,
  { settings: { 'react-x': { version: '18.0.0' } } },
  { files: ['src/__tests__/**/*.{ts,tsx}'], ...vitest.configs.recommended },
];
