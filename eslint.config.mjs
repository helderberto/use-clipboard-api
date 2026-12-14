import { reactLibrary } from '@helderberto/eslint-config/react-library';

export default [
  { ignores: ['dist/', 'coverage/'] },
  ...reactLibrary,
  { settings: { 'react-x': { version: '18.0.0' } } },
];
