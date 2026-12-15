import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig(({ mode }) => {
  const isTest = mode === "test";

  return {
    worker: defineWorker({
      name: "aamon",
      // 測試時 workerd 只需要 D1/R2 bindings，改用最小 stub 入口
      entrypoint: isTest ? "./test/worker.ts" : "vinext/server/fetch-handler",
      compatibilityDate: "2026-12-15",
      compatibilityFlags: ["nodejs_compat"],
      assets: {
        htmlHandling: "none",
        notFoundHandling: "none",
        runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
      },
      domains: ["aamon.cc"],
      env: {
        ACCESS_TEAM_DOMAIN: bindings.text("wormhole777.cloudflareaccess.com"),
        // Access application 建立後填入其 AUD tag
        ACCESS_AUD: bindings.text("TODO-access-aud"),
        MEDIA_BASE_URL: bindings.text("https://media.aamon.cc"),
        ...(isTest
          ? null
          : { ASSETS: bindings.assets(), IMAGES: bindings.images() }),
        DB: bindings.d1({ name: "aamon-db" }),
        MEDIA: bindings.r2({ name: "aamon-media" }),
      },
    }),
  };
});
