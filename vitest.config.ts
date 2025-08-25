// vitest.config.ts
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'jsdom',
    setupFiles: ['vitest.setup.ts'], // no leading slash, no comma prefix
    globals: true,   
    coverage: {
      provider: "v8",
      reporter: ["text", "html"], // "text" = i terminal, "html" = rapport i /coverage
      reportsDirectory: "./coverage",
      exclude: ["src/main.tsx"]
    }                // keeps `expect` global for jest-dom
  },
});
