import { env } from "cloudflare:workers";
import { toHtml } from "hast-util-to-html";
import { expect, test } from "vitest";
import { imagesBindingMeasurer, r2ImageSizeResolver } from "../lib/image-size";
import { markdownToHast } from "../lib/markdown";

const MEDIA = "https://media.test";

async function render(source: string) {
  return toHtml(await markdownToHast(source, MEDIA));
}

test("渲染標題、粗體與 GFM 表格", async () => {
  const html = await render(
    "# 標題\n\n**粗體**\n\n| a | b |\n|---|---|\n| 1 | 2 |",
  );
  expect(html).toContain("<h1>標題</h1>");
  expect(html).toContain("<strong>粗體</strong>");
  expect(html).toContain("<table>");
});

test("消毒：script、事件屬性與 javascript: 連結都被移除", async () => {
  const html = await render(
    '<script>alert(1)</script>\n\n<img src=x onerror="alert(1)">\n\n[x](javascript:alert(1))',
  );
  expect(html).not.toContain("<script");
  expect(html).not.toContain("onerror");
  expect(html).not.toContain("javascript:");
});

test("只保留自家媒體圖片，外站圖片與其空段落被移除", async () => {
  const html = await render(
    `![out](https://evil.test/a.png)\n\ntext\n\n![in](${MEDIA}/images/a.png)`,
  );
  expect(html).not.toContain("evil.test");
  expect(html).not.toContain("<p></p>");
  expect(html).toContain(`${MEDIA}/images/a.png`);
  expect(html).toContain("<p>text</p>");
});

test("只有第一張自家圖標記為優先載入", async () => {
  const html = await render(
    `![out](https://evil.test/a.png)\n\n![a](${MEDIA}/images/a.png)\n\n![b](${MEDIA}/images/b.png)`,
  );
  expect(html.match(/data-first/g)).toHaveLength(1);
  expect(html.indexOf("data-first")).toBeLessThan(html.indexOf("b.png"));
});

test("圖片尺寸：優先讀 R2 customMetadata，缺少時用量測器並快取", async () => {
  await env.MEDIA.put("images/a.png", new Uint8Array([1]), {
    customMetadata: { width: "800", height: "600" },
  });
  await env.MEDIA.put("images/b.png", new Uint8Array([1]));
  let measured = 0;
  const resolve = r2ImageSizeResolver(
    env.MEDIA,
    "https://media.test",
    async () => {
      measured += 1;
      return { width: 10, height: 20 };
    },
  );
  expect(await resolve("https://media.test/images/a.png")).toEqual({
    width: 800,
    height: 600,
  });
  expect(await resolve("https://media.test/images/b.png")).toEqual({
    width: 10,
    height: 20,
  });
  expect(await resolve("https://media.test/images/b.png")).toEqual({
    width: 10,
    height: 20,
  });
  expect(measured).toBe(1);
  expect(await resolve("https://other.test/images/a.png")).toBeNull();
  expect(await resolve("https://media.test/images/../secret")).toBeNull();
});

test("圖片無法解碼時回 null 而不拋錯，之後可重新量測", async () => {
  await env.MEDIA.put("images/broken.png", new Uint8Array([1]));
  let failing = true;
  const resolve = r2ImageSizeResolver(
    env.MEDIA,
    MEDIA,
    imagesBindingMeasurer({
      info: async () => {
        if (failing) {
          throw new Error("decode failed");
        }
        return { format: "image/png", fileSize: 1, width: 3, height: 4 };
      },
    }),
  );
  expect(await resolve(`${MEDIA}/images/broken.png`)).toBeNull();
  failing = false;
  expect(await resolve(`${MEDIA}/images/broken.png`)).toEqual({
    width: 3,
    height: 4,
  });
});
