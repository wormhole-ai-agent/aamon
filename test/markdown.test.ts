import { expect, test } from "vitest";
import { renderMarkdown } from "../lib/markdown";

test("渲染標題、粗體與 GFM 表格", async () => {
  const html = await renderMarkdown(
    "# 標題\n\n**粗體**\n\n| a | b |\n|---|---|\n| 1 | 2 |",
  );
  expect(html).toContain("<h1>標題</h1>");
  expect(html).toContain("<strong>粗體</strong>");
  expect(html).toContain("<table>");
});

test("消毒：script、事件屬性與 javascript: 連結都被移除", async () => {
  const html = await renderMarkdown(
    '<script>alert(1)</script>\n\n<img src=x onerror="alert(1)">\n\n[x](javascript:alert(1))',
  );
  expect(html).not.toContain("<script");
  expect(html).not.toContain("onerror");
  expect(html).not.toContain("javascript:");
});

test("相同內容回傳相同結果（快取命中），不同內容各自渲染", async () => {
  const first = await renderMarkdown("# 快取");
  expect(await renderMarkdown("# 快取")).toBe(first);
  expect(await renderMarkdown("# 另一篇")).toContain("另一篇");
});
