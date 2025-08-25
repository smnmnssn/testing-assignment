// vitest.config.ts
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'jsdom',
    setupFiles: ['vitest.setup.ts'],
    globals: true,
    coverage: {
      provider: "v8",
      reporter: ["text", "html"],
      reportsDirectory: "./coverage",
      exclude: [
        "src/main.tsx",
        "vitest.config.ts",
        "vite.config.ts",
        "eslint.config.js",
        "vite-env.d.ts",
        "**/node_modules/**"
      ]
    }
  },
});
