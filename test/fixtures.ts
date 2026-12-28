import { applyD1Migrations } from "cloudflare:test";
import { env } from "cloudflare:workers";
import { test as base } from "vitest";
import { getDb } from "../db";
import type { Db } from "../db";

export const test = base.extend<{ db: Db }>({
  db: [
    // oxlint-disable-next-line no-empty-pattern
    async ({}, provide) => {
      await applyD1Migrations(env.DB, env.TEST_MIGRATIONS);
      await env.DB.exec("DELETE FROM posts");
      await env.DB.exec("DELETE FROM user");
      await env.DB.exec("DELETE FROM categories");
      await provide(getDb());
    },
    { auto: true },
  ],
});
