import { env } from "cloudflare:workers";
import { expect, test } from "vitest";
import { MAX_IMAGE_BYTES, uploadImage } from "../lib/media";

test("合法圖片存入 R2 並帶 content-type", async () => {
  const file = new File(
    [new Uint8Array([0x89, 0x50, 0x4e, 0x47, 1])],
    "a.png",
    {
      type: "image/png",
    },
  );
  const result = await uploadImage(env.MEDIA, file);
  expect(result.ok).toBe(true);
  if (!result.ok) {
    return;
  }
  expect(result.key).toMatch(/^images\/[0-9a-f-]+\.png$/);
  const stored = await env.MEDIA.head(result.key);
  expect(stored?.httpMetadata?.contentType).toBe("image/png");
});

test("拒絕非圖片類型與過大的檔案", async () => {
  const html = new File(["<b>x</b>"], "x.html", { type: "text/html" });
  expect(await uploadImage(env.MEDIA, html)).toEqual({
    ok: false,
    error: "unsupported-type",
  });
  const disguised = new File(["<b>x</b>"], "x.png", { type: "image/png" });
  expect(await uploadImage(env.MEDIA, disguised)).toEqual({
    ok: false,
    error: "unsupported-type",
  });
  const wave = new File(["RIFFxxxxWAVE"], "x.webp", { type: "image/webp" });
  const notRiff = new File(["xxxxxxxxWEBP"], "x.webp", { type: "image/webp" });
  for (const file of [wave, notRiff]) {
    expect(await uploadImage(env.MEDIA, file)).toEqual({
      ok: false,
      error: "unsupported-type",
    });
  }
  const big = new File([new Uint8Array(MAX_IMAGE_BYTES + 1)], "b.png", {
    type: "image/png",
  });
  expect(await uploadImage(env.MEDIA, big)).toEqual({
    ok: false,
    error: "too-large",
  });
});
