import { expect, test } from "vitest";
import source from "../article/cybersecurity/nmap/article.en.md?raw";
import { toXArticle } from "../lib/x-article";

test("第一行圖片抽成封面並從內文移除", async () => {
  const { html, coverUrl, images } = await toXArticle(
    "![封面](https://m/c.jpg)\n\n內文",
  );
  expect(coverUrl).toBe("https://m/c.jpg");
  expect(html).not.toContain("<img");
  expect(html).toContain("內文");
  expect(images).toEqual([]);
});

test("標題只剩兩級，其餘圖片換成佔位並收集", async () => {
  const { html, images } = await toXArticle(
    "## 大\n\n### 小\n\n![圖一](https://m/1.jpg)",
  );
  expect(html).toContain("<h1>大</h1>");
  expect(html).toContain("<h2>小</h2>");
  expect(html).toContain("[圖片：圖一]");
  expect(images).toEqual([{ url: "https://m/1.jpg", alt: "圖一" }]);
});

test("程式碼區塊變引言，行內程式碼變純文字，分隔線變佔位", async () => {
  const { html } = await toXArticle(
    "```\nnmap -sn\n\nnmap -sV\n```\n\n用 `nmap` 掃\n\n---",
  );
  expect(html).toContain("<blockquote>");
  expect(html).toContain("<p>nmap -sn</p>");
  expect(html).toContain("<p>nmap -sV</p>");
  expect(html).not.toContain("<code");
  expect(html).not.toContain("<pre");
  expect(html).not.toContain("<hr");
  expect(html).toContain("[分隔線]");
});

test("保留粗體、連結、條列與刪除線，並維持消毒", async () => {
  const { html } = await toXArticle(
    '**粗**\n\n[a](https://x.com)\n\n- 一\n- 二\n\n~~刪~~\n\n<script>alert(1)</script>\n\n<img src=x onerror="alert(1)">',
  );
  expect(html).toContain("<strong>粗</strong>");
  expect(html).toContain('<a href="https://x.com">a</a>');
  expect(html).toContain("<li>一</li>");
  expect(html).toContain("<del>刪</del>");
  expect(html).not.toContain("<script");
  expect(html).not.toContain("onerror");
});

test("nmap 文章轉出後沒有 X 不支援的標籤", async () => {
  const { html, coverUrl } = await toXArticle(source);
  expect(coverUrl).toMatch(/^https:\/\//);
  for (const tag of ["<pre", "<code", "<img", "<hr", "<table", "<h3", "<h4"]) {
    expect(html).not.toContain(tag);
  }
});
