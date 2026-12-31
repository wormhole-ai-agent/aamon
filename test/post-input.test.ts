import { expect, test } from "vitest";
import { slugify } from "../lib/post-fields";
import { parseId, parsePostForm, parsePostInput } from "../lib/post-input";

function form(fields: Record<string, string>) {
  const data = new FormData();
  data.set("status", "draft");
  data.set("sourceLocale", "zh-TW");
  for (const [key, value] of Object.entries(fields)) {
    data.set(key, value);
  }
  return data;
}

test("slugify 轉成小寫連字號，非英數會被丟棄", () => {
  expect(slugify("Hello, World! 2026")).toBe("hello-world-2026");
  expect(slugify("純中文標題")).toBe("");
});

test("slug 留空時優先用英文標題、再用原文標題，否則隨機碼", () => {
  const english = parsePostForm(
    form({ "title.zh-TW": "中文", "title.en": "My Post" }),
  );
  expect(english).toMatchObject({ ok: true, data: { slug: "my-post" } });

  const source = parsePostForm(
    form({ sourceLocale: "en", "title.en": "Source Title" }),
  );
  expect(source).toMatchObject({ ok: true, data: { slug: "source-title" } });

  const chinese = parsePostForm(form({ "title.zh-TW": "中文" }));
  expect(chinese.ok && chinese.data.slug).toMatch(/^post-[0-9a-f]{8}$/);
});

test("只保留有內容的翻譯", () => {
  const result = parsePostForm(
    form({
      "title.zh-TW": "標題",
      "content.zh-TW": "內文",
      "title.zh": "",
      "title.en": "Title",
    }),
  );
  expect(result.ok && result.data.translations).toEqual({
    "zh-TW": { title: "標題", excerpt: "", content: "內文" },
    en: { title: "Title", excerpt: "", content: "" },
  });
});

test("原文標題必填；其他語言有填內容時也要有標題", () => {
  expect(parsePostForm(form({ "title.zh-TW": " " }))).toEqual({
    ok: false,
    error: "title-required",
    field: "title",
    locale: "zh-TW",
  });
  expect(
    parsePostForm(form({ "title.zh-TW": "ok", "content.en": "body" })),
  ).toEqual({
    ok: false,
    error: "title-required",
    field: "title",
    locale: "en",
  });
  expect(
    parsePostForm(form({ "title.zh-TW": "ok", slug: "Bad Slug!" })),
  ).toEqual({ ok: false, error: "slug-invalid", field: "slug" });
  expect(
    parsePostForm(form({ "title.zh-TW": "ok", sourceLocale: "fr" })),
  ).toMatchObject({ ok: false, field: "form" });
});

test("parseId 只接受正整數字串", () => {
  expect(parseId("12")).toBe(12);
  expect(parseId("")).toBeNull();
  expect(parseId("abc")).toBeNull();
  expect(parseId("0")).toBeNull();
  expect(parseId("-1")).toBeNull();
  for (const value of ["1.5", "1.0", "1e0", " 1"]) {
    expect(parseId(value)).toBeNull();
  }
  expect(parseId(null)).toBeNull();
});

test("parsePostInput 接受 JSON，slug 取自英文標題並濾掉空翻譯", () => {
  const result = parsePostInput({
    slug: "",
    status: "draft",
    sourceLocale: "en",
    translations: {
      en: { title: "Hello World", excerpt: "", content: "body" },
      zh: { title: "", excerpt: "", content: "" },
      "zh-TW": { title: "你好", excerpt: "", content: "內文" },
    },
  });
  expect(result.ok).toBe(true);
  if (!result.ok) {
    return;
  }
  expect(result.data.slug).toBe("hello-world");
  expect(Object.keys(result.data.translations).toSorted()).toEqual([
    "en",
    "zh-TW",
  ]);
});

test("slugify：重音字母不被拆成連字號，截斷後不留尾端連字號", () => {
  expect(slugify("Résumé Tips")).toBe("resume-tips");
  expect(slugify(`${"a".repeat(79)} b`)).toBe("a".repeat(79));
});

test("slug 留空時沿用目前 slug，而不是重新產生", () => {
  const raw = {
    slug: "",
    status: "draft",
    sourceLocale: "zh-TW",
    translations: { "zh-TW": { title: "中文標題", excerpt: "", content: "x" } },
  };
  expect(parsePostInput(raw, "my-post")).toMatchObject({
    ok: true,
    data: { slug: "my-post" },
  });
});

test("categoryId：空字串為未分類，數字字串轉成 id", () => {
  expect(parsePostForm(form({ "title.zh-TW": "標題" }))).toMatchObject({
    ok: true,
    data: { categoryId: null },
  });
  expect(
    parsePostForm(form({ "title.zh-TW": "標題", categoryId: "3" })),
  ).toMatchObject({ ok: true, data: { categoryId: 3 } });
  expect(
    parsePostForm(form({ "title.zh-TW": "標題", categoryId: "" })),
  ).toMatchObject({ ok: true, data: { categoryId: null } });
});

test("標題或摘要過長時指出是哪一欄，摘要錯誤不標在標題上", () => {
  expect(parsePostForm(form({ "title.zh-TW": "字".repeat(201) }))).toEqual({
    ok: false,
    error: "title-too-long",
    field: "title",
    locale: "zh-TW",
  });
  expect(
    parsePostForm(
      form({ "title.zh-TW": "ok", "excerpt.zh-TW": "字".repeat(301) }),
    ),
  ).toEqual({
    ok: false,
    error: "excerpt-too-long",
    field: "form",
    locale: "zh-TW",
  });
});
