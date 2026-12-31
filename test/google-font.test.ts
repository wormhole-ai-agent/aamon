import { expect, test, vi } from "vitest";
import { fontFamilies, loadGoogleFont } from "../lib/google-font";

test("簡體中文用含簡體字的字型，避免缺字改用其他字型", () => {
  expect(fontFamilies("zh")).toContain("Noto Sans SC");
  expect(fontFamilies("zh-TW")).toContain("Noto Sans TC");
});

test("依 CSS 內的網址下載字型", async () => {
  const fetched = vi
    .spyOn(globalThis, "fetch")
    .mockResolvedValueOnce(
      new Response("src: url(https://font.test/a.woff2) format('woff2')"),
    )
    .mockResolvedValueOnce(new Response(new Uint8Array([1, 2])));
  expect((await loadGoogleFont("Noto Sans TC", "字"))?.byteLength).toBe(2);
  expect(fetched).toHaveBeenLastCalledWith("https://font.test/a.woff2");
});

test("字型服務斷線或回錯誤時回 null，不讓產圖失敗", async () => {
  vi.spyOn(globalThis, "fetch").mockRejectedValueOnce(new Error("offline"));
  expect(await loadGoogleFont("Noto Sans TC", "字")).toBeNull();
  vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
    new Response("", { status: 503 }),
  );
  expect(await loadGoogleFont("Noto Sans TC", "字")).toBeNull();
});
