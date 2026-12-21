import { createWorkersCacheConfig } from "@vinext/cloudflare/cache/config";
import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig(async ({ mode }) => {
  const isTest = mode === "test";
  const cache = isTest ? null : await createWorkersCacheConfig();

  return {
    accountId: "24522e2a40fde8551cc3b57e2aa8b30d",
    worker: defineWorker({
      name: "aamon",
      entrypoint: isTest ? "./test/worker.ts" : "vinext/server/fetch-handler",
      compatibilityDate: "2026-12-15",
      compatibilityFlags: ["nodejs_compat"],
      observability: { enabled: true },
      ...cache,
      assets: {
        htmlHandling: "none",
        notFoundHandling: "none",
        runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
      },
      domains: ["www.aamon.cc"],
      exports: { ...cache?.exports },
      env: {
        ...cache?.env,
        ACCESS_TEAM_DOMAIN: bindings.text("wormhole777.cloudflareaccess.com"),
        ACCESS_AUD: bindings.text(
          "e429d72b1fb7d6505ea04e4a50bfa7119f7a488aaede92fc89c7a9f98ff394f2",
        ),
        MEDIA_BASE_URL: bindings.text("https://media.aamon.cc"),
        AUTH_ORIGIN: bindings.text("https://www.aamon.cc"),
        MAIL_FROM: bindings.text("Aamon <login@aamon.cc>"),
        BETTER_AUTH_SECRET: bindings.secret(),
        GOOGLE_CLIENT_ID: bindings.secret(),
        GOOGLE_CLIENT_SECRET: bindings.secret(),
        GITHUB_CLIENT_ID: bindings.secret(),
        GITHUB_CLIENT_SECRET: bindings.secret(),
        ...(isTest
          ? null
          : {
              ASSETS: bindings.assets(),
              IMAGES: bindings.images(),
              EMAIL: bindings.sendEmail({
                allowedSenderAddresses: ["login@aamon.cc"],
              }),
              AI: bindings.ai({ dev: { remote: true } }),
            }),
        DB: bindings.d1({
          id: "803b17cc-80f6-412e-a54f-fe9cbf14dbc3",
          name: "aamon-db",
        }),
        MEDIA: bindings.r2({ name: "aamon-media" }),
        ...(isTest ? null : { VINEXT_KV_CACHE: bindings.kv() }),
      },
    }),
  };
});
