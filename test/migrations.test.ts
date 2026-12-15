import { applyD1Migrations } from "cloudflare:test";
import { env } from "cloudflare:workers";
import { expect, test } from "vitest";

test("0001 將既有文章複製為 zh-TW 翻譯並保留舊欄位", async () => {
  const [init, ...rest] = env.TEST_MIGRATIONS;
  if (!init) {
    throw new Error("missing migrations");
  }
  await applyD1Migrations(env.DB, [init]);
  await env.DB.prepare(
    "INSERT INTO posts (slug, title, excerpt, content, status, updated_at) VALUES ('old', '舊標題', '舊摘要', '舊內文', 'published', 1700000000000)",
  ).run();

  await applyD1Migrations(env.DB, rest);

  expect(
    await env.DB.prepare(
      "SELECT post_id, locale, title, excerpt, content, updated_at FROM post_translations",
    ).all(),
  ).toMatchObject({
    results: [
      {
        post_id: 1,
        locale: "zh-TW",
        title: "舊標題",
        excerpt: "舊摘要",
        content: "舊內文",
        updated_at: 1_700_000_000_000,
      },
    ],
  });
  expect(
    await env.DB.prepare("SELECT title, source_locale FROM posts").first(),
  ).toEqual({ title: "舊標題", source_locale: "zh-TW" });
});
