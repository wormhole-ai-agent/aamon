import { expect, test } from "vitest";
import { parseId, parsePostForm, slugify } from "../lib/post-input";

function form(fields: Record<string, string>) {
  const data = new FormData();
  for (const [key, value] of Object.entries(fields)) {
    data.set(key, value);
  }
  return data;
}

test("slugify 轉成小寫連字號，非英數會被丟棄", () => {
  expect(slugify("Hello, World! 2026")).toBe("hello-world-2026");
  expect(slugify("純中文標題")).toBe("");
});

test("slug 留空時由標題產生，純中文標題改用隨機碼", () => {
  const english = parsePostForm(form({ title: "My Post", status: "draft" }));
  expect(english).toMatchObject({ ok: true, data: { slug: "my-post" } });

  const chinese = parsePostForm(form({ title: "中文", status: "draft" }));
  expect(chinese.ok && chinese.data.slug).toMatch(/^post-[0-9a-f]{8}$/);
});

test("空標題與不合法 slug 會回傳錯誤訊息", () => {
  expect(parsePostForm(form({ title: " ", status: "draft" }))).toEqual({
    ok: false,
    error: "title-required",
    field: "title",
  });
  const bad = parsePostForm(
    form({ title: "ok", slug: "Bad Slug!", status: "draft" }),
  );
  expect(bad.ok).toBe(false);
});

test("parseId 只接受正整數字串", () => {
  expect(parseId("12")).toBe(12);
  expect(parseId("")).toBeNull();
  expect(parseId("abc")).toBeNull();
  expect(parseId("0")).toBeNull();
  expect(parseId("-1")).toBeNull();
  expect(parseId("1.5")).toBeNull();
  expect(parseId(null)).toBeNull();
});
