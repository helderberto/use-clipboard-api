import { fileURLToPath } from 'node:url';
import { reactLibrary } from '@helderberto/vitest-config/react-library';
import { defineConfig, mergeConfig } from 'vitest/config';

export default mergeConfig(
  reactLibrary,
  defineConfig({
    resolve: {
      alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
    },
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
