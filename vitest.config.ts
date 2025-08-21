// vitest.config.ts
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'jsdom',
    setupFiles: ['vitest.setup.ts'], // no leading slash, no comma prefix
    globals: true,                   // keeps `expect` global for jest-dom
  },
});
