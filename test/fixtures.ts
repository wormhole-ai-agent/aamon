import { applyD1Migrations } from "cloudflare:test";
import { env } from "cloudflare:workers";
import { test as base } from "vitest";
import { getDb } from "../db";
import type { Db } from "../db";

export const test = base.extend<{ db: Db }>({
  // vitest 規定 fixture 第一個參數必須是物件解構
  // oxlint-disable-next-line no-empty-pattern
  db: async ({}, provide) => {
    await applyD1Migrations(env.DB, env.TEST_MIGRATIONS);
    await env.DB.exec("DELETE FROM posts");
    await provide(getDb());
  },
});
