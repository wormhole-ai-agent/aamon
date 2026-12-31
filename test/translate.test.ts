import { expect, test } from "vitest";
import {
  chunkBlocks,
  parseCompletion,
  splitMarkdown,
  translatePost,
} from "../lib/translate";
import type { TextGenerator } from "../lib/translate";

const markdown = [
  "# 標題",
  "",
  "第一段",
  "第二行",
  "",
  "```ts",
  "const a = 1;",
  "",
  "const b = 2;",
  "```",
  "",
  "最後一段",
].join("\n");

test("切分 Markdown 區塊，code block 保持完整且不翻譯", () => {
  expect(splitMarkdown(markdown)).toEqual([
    { text: "# 標題", translate: true },
    { text: "第一段\n第二行", translate: true },
    {
      text: "```ts\nconst a = 1;\n\nconst b = 2;\n```",
      translate: false,
    },
    { text: "最後一段", translate: true },
  ]);
});

test("相鄰可翻譯區塊合併到上限內，超過則另起一塊", () => {
  const blocks = splitMarkdown(markdown);
  expect(chunkBlocks(blocks).map((chunk) => chunk.text)).toEqual([
    "# 標題\n\n第一段\n第二行",
    "```ts\nconst a = 1;\n\nconst b = 2;\n```",
    "最後一段",
  ]);
  expect(chunkBlocks(blocks, 8)).toHaveLength(4);
});

test("逐塊翻譯後重組，code block 原樣保留，空欄位不呼叫模型", async () => {
  const calls: Array<string> = [];
  const generate: TextGenerator = async ({ system, user }) => {
    calls.push(user);
    expect(system).toContain("to English");
    return `[${user}]`;
  };
  const result = await translatePost(
    { title: "標題", excerpt: "", content: markdown },
    "zh-TW",
    "en",
    generate,
  );
  expect(result).toEqual({
    title: "[標題]",
    excerpt: "",
    content: [
      "[# 標題\n\n第一段\n第二行]",
      "```ts\nconst a = 1;\n\nconst b = 2;\n```",
      "[最後一段]",
    ].join("\n\n"),
  });
  expect(calls).toHaveLength(3);
});

test("解析模型輸出：支援 chat completions 與 response，移除思考內容", () => {
  expect(
    parseCompletion({
      choices: [{ message: { content: "<think>x</think>\nHello " } }],
    }),
  ).toBe("Hello");
  expect(parseCompletion({ response: "Hi" })).toBe("Hi");
  expect(() => parseCompletion({ nope: true })).toThrow();
});

const emptyGenerator: TextGenerator = async () => "";

test("模型對非空輸入回傳空字串時視為失敗，不當成功", async () => {
  await expect(
    translatePost(
      { title: "標題", excerpt: "", content: "內文" },
      "zh-TW",
      "en",
      emptyGenerator,
    ),
  ).rejects.toThrow("Empty translation output");
});

test("fence 結尾須同字元且長度不短於開頭", () => {
  const nested = ["````md", "```ts", "x", "```", "````", "後文"].join("\n");
  expect(splitMarkdown(nested)).toEqual([
    { text: "````md\n```ts\nx\n```\n````", translate: false },
    { text: "後文", translate: true },
  ]);
  const mixed = ["```", "~~~", "y", "```", "後文"].join("\n");
  expect(splitMarkdown(mixed)[0]).toEqual({
    text: "```\n~~~\ny\n```",
    translate: false,
  });
});

test("整行以三個反引號包住的行內程式碼不當成 fence", () => {
  expect(splitMarkdown("```npm ci```\n\n後文")).toEqual([
    { text: "```npm ci```", translate: true },
    { text: "後文", translate: true },
  ]);
});

test("超過上限的單一區塊依行切開", () => {
  const list = Array.from({ length: 10 }, (_, i) => `- item ${i}`).join("\n");
  const chunks = chunkBlocks([{ text: list, translate: true }], 30);
  expect(chunks.length).toBeGreaterThan(1);
  expect(chunks.every((chunk) => chunk.text.length <= 30)).toBe(true);
  expect(chunks.map((chunk) => chunk.text).join("\n")).toBe(list);
});

test("翻譯並行數不超過上限", async () => {
  let running = 0;
  let peak = 0;
  const generate: TextGenerator = async ({ user }) => {
    running += 1;
    peak = Math.max(peak, running);
    await new Promise<void>((resolve) => {
      setTimeout(resolve, 5);
    });
    running -= 1;
    return user;
  };
  const content = Array.from({ length: 30 }, (_, i) => `段落 ${i}`).join(
    "\n\n",
  );
  await translatePost(
    { title: "t", excerpt: "e", content: content.repeat(400) },
    "zh-TW",
    "en",
    generate,
  );
  expect(peak).toBeLessThanOrEqual(4);
  expect(peak).toBeGreaterThan(1);
});

test("模型輸出因長度上限被截斷時視為失敗", () => {
  const message = { content: "translated" };
  expect(
    parseCompletion({ choices: [{ message, finish_reason: "stop" }] }),
  ).toBe("translated");
  expect(() =>
    parseCompletion({ choices: [{ message, finish_reason: "length" }] }),
  ).toThrow("Truncated");
});
