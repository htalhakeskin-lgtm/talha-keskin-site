import { fileURLToPath } from "node:url";

import { defineConfig } from "vitest/config";

// Unit + integration tests (14-test). Turkish locale and Istanbul time zone, like production users.
export default defineConfig({
  resolve: {
    alias: [
      {
        find: /^@content$/,
        replacement: fileURLToPath(new URL("./content/index.ts", import.meta.url)),
      },
      { find: /^@content\//, replacement: fileURLToPath(new URL("./content/", import.meta.url)) },
      { find: /^@\//, replacement: fileURLToPath(new URL("./src/", import.meta.url)) },
      // "server-only" throws outside React Server Components; tests import server modules directly.
      {
        find: /^server-only$/,
        replacement: fileURLToPath(new URL("./tests/stubs/empty.ts", import.meta.url)),
      },
    ],
  },
  test: {
    // next-intl ships ESM that imports "next/navigation" without an extension; let Vite resolve it.
    server: { deps: { inline: ["next-intl"] } },
    include: [
      "src/**/*.test.{ts,tsx}",
      "content/**/*.test.ts",
      "scripts/**/*.test.ts",
      "tests/integration/**/*.test.ts",
    ],
    environment: "node",
    env: {
      TZ: "Europe/Istanbul",
      LANG: "tr_TR.UTF-8",
      NEXT_PUBLIC_SITE_URL: "http://localhost:3000",
    },
    restoreMocks: true,
  },
});
