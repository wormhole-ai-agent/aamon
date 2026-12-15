import { cloudflareTest, readD1Migrations } from "@cloudflare/vitest-plugin";
import { configDefaults, defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [
    cloudflareTest(async () => ({
      config: true,
      miniflare: {
        bindings: { TEST_MIGRATIONS: await readD1Migrations("./migrations") },
      },
    })),
  ],
  test: {
    globals: false,
    restoreMocks: true,
    include: ["**/*.test.ts"],
    exclude: [...configDefaults.exclude, ".cloudflare/**"],
    forceRerunTriggers: [
      ...configDefaults.forceRerunTriggers,
      "**/wrangler.jsonc",
      "**/wrangler.toml",
    ],
  },
});
