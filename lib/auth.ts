import { env } from "cloudflare:workers";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { magicLink } from "better-auth/plugins";
import { getDb } from "../db";
import { tables as schema } from "../db/schema";
import { sendMagicLinkEmail } from "./auth-email";
import { FALLBACK_LOCALE, isLocale } from "./i18n/config";

function createAuth() {
  return betterAuth({
    baseURL: import.meta.env.DEV ? undefined : env.AUTH_ORIGIN,
    trustedOrigins: import.meta.env.DEV ? ["http://localhost:*"] : [],
    secret: env.BETTER_AUTH_SECRET,
    database: drizzleAdapter(getDb(), {
      provider: "sqlite",
      schema,
      transaction: false,
    }),
    socialProviders: {
      google: {
        clientId: env.GOOGLE_CLIENT_ID,
        clientSecret: env.GOOGLE_CLIENT_SECRET,
      },
      github: {
        clientId: env.GITHUB_CLIENT_ID,
        clientSecret: env.GITHUB_CLIENT_SECRET,
      },
    },
    plugins: [
      magicLink({
        sendMagicLink: async ({ email, url, metadata }) => {
          const locale: unknown = metadata?.locale;
          await sendMagicLinkEmail(
            email,
            url,
            isLocale(locale) ? locale : FALLBACK_LOCALE,
          );
        },
      }),
    ],
    advanced: { ipAddress: { ipAddressHeaders: ["cf-connecting-ip"] } },
    session: { cookieCache: { enabled: true, maxAge: 5 * 60 } },
    rateLimit: {
      enabled: true,
      storage: "database",
      modelName: "rateLimit",
      customRules: { "/get-session": false },
    },
  });
}

let auth: ReturnType<typeof createAuth> | undefined;

export function getAuth() {
  auth ??= createAuth();
  return auth;
}
