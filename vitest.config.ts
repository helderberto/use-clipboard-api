import { reactLibrary } from '@helderberto/vitest-config/react-library';
import { defineConfig, mergeConfig } from 'vitest/config';

export default mergeConfig(
  reactLibrary,
  defineConfig({
    test: {
      coverage: {
        reporter: ['text', 'json', 'html'],
        include: ['src/**/*.{ts,tsx}'],
        exclude: ['src/**/*.test.{ts,tsx}'],
        thresholds: {
          100: true,
        },
      },
    },
  }),
);
