import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig(({ mode }) => {
  const isTest = mode === "test";

  return {
    accountId: "24522e2a40fde8551cc3b57e2aa8b30d",
    worker: defineWorker({
      name: "aamon",
      entrypoint: isTest ? "./test/worker.ts" : "vinext/server/fetch-handler",
      compatibilityDate: "2026-12-15",
      compatibilityFlags: ["nodejs_compat"],
      assets: {
        htmlHandling: "none",
        notFoundHandling: "none",
        runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
      },
      domains: ["www.aamon.cc"],
      env: {
        ACCESS_TEAM_DOMAIN: bindings.text("wormhole777.cloudflareaccess.com"),
        ACCESS_AUD: bindings.text(
          "7d1bc74ea04880f1f47b4dacda10728d78b378a6bba0a5eb34aa9fa772ba3e08",
        ),
        MEDIA_BASE_URL: bindings.text("https://media.aamon.cc"),
        ...(isTest
          ? null
          : {
              ASSETS: bindings.assets(),
              IMAGES: bindings.images(),
              AI: bindings.ai({ dev: { remote: true } }),
            }),
        DB: bindings.d1({
          id: "803b17cc-80f6-412e-a54f-fe9cbf14dbc3",
          name: "aamon-db",
        }),
        MEDIA: bindings.r2({ name: "aamon-media" }),
      },
    }),
  };
});
