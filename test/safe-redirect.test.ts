import { expect, test } from "vitest";
import { safeRedirect } from "../lib/safe-redirect";

test("只接受站內相對路徑，其餘用 fallback", () => {
  expect(safeRedirect("/zh-TW/posts/a?x=1", "/")).toBe("/zh-TW/posts/a?x=1");
  expect(safeRedirect("//evil.com", "/")).toBe("/");
  expect(safeRedirect("https://evil.com", "/")).toBe("/");
  expect(safeRedirect(String.raw`/\evil.com`, "/")).toBe("/");
  expect(safeRedirect("/\t/evil.com", "/")).toBe("/");
  expect(safeRedirect("/\n/evil.com", "/")).toBe("/");
  expect(safeRedirect("/\r/evil.com", "/")).toBe("/");
  expect(safeRedirect("/.//evil.com", "/")).toBe("/");
  expect(safeRedirect("/a/..//evil.com", "/")).toBe("/");
  expect(safeRedirect("/%2F/ok", "/")).toBe("/%2F/ok");
  expect(safeRedirect(undefined, "/en")).toBe("/en");
  expect(safeRedirect("", "/en")).toBe("/en");
  expect(safeRedirect(["/a", "/b"], "/en")).toBe("/en");
});
