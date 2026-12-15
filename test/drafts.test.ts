import { expect } from "vitest";
import { createDraft } from "../lib/drafts";
import { getById } from "../lib/posts";
import { test } from "./fixtures";

const body = {
  sourceLocale: "en",
  status: "published",
  translations: { en: { title: "Hello", excerpt: "", content: "body" } },
};

test("一律存成草稿，即使請求要求 published", async ({ db }) => {
  const result = await createDraft(db, body);
  expect(result.ok).toBe(true);
  if (!result.ok) {
    return;
  }
  expect(result.slug).toBe("hello");
  expect((await getById(db, result.id))?.status).toBe("draft");
});

test("slug 重複回 409，內容不合法回 400", async ({ db }) => {
  await createDraft(db, body);
  expect(await createDraft(db, body)).toMatchObject({ ok: false, status: 409 });
  expect(await createDraft(db, { ...body, translations: {} })).toMatchObject({
    ok: false,
    status: 400,
  });
  expect(await createDraft(db, null)).toMatchObject({ ok: false, status: 400 });
});
