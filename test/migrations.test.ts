import { applyD1Migrations } from "cloudflare:test";
import { env } from "cloudflare:workers";
import { expect, test } from "vitest";

test("0001 將既有文章複製為 zh-TW 翻譯，0004 移除 posts 舊欄位", async () => {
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
  const columns = await env.DB.prepare("PRAGMA table_info(posts)").all<{
    name: string;
  }>();
  const names = columns.results.map((column) => column.name);
  expect(names).toContain("source_locale");
  expect(names).not.toContain("title");
  expect(names).not.toContain("excerpt");
  expect(names).not.toContain("content");
});

test("0002 保留既有文章為未分類並 seed cybersecurity 分類", async () => {
  for (const table of [
    "favorites",
    "rate_limit",
    "verification",
    "account",
    "session",
    "user",
    "post_translations",
    "posts",
    "categories",
  ]) {
    await env.DB.exec(`DROP TABLE IF EXISTS ${table}`);
  }
  await env.DB.exec("DROP TABLE IF EXISTS d1_migrations");
  const upToOne = env.TEST_MIGRATIONS.slice(0, 2);
  const rest = env.TEST_MIGRATIONS.slice(2);
  await applyD1Migrations(env.DB, upToOne);
  await env.DB.prepare(
    "INSERT INTO posts (slug, title) VALUES ('old', '舊標題')",
  ).run();

  await applyD1Migrations(env.DB, rest);

  expect(await env.DB.prepare("SELECT category_id FROM posts").first()).toEqual(
    { category_id: null },
  );
  expect(
    await env.DB.prepare("SELECT slug, names FROM categories").all(),
  ).toMatchObject({
    results: [
      {
        slug: "cybersecurity",
        names: '{"zh-TW":"資安","zh":"网络安全","en":"Cybersecurity"}',
      },
    ],
  });
});
