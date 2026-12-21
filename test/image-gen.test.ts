import { expect, test } from "vitest";
import { generateImage, IMAGE_KINDS } from "../lib/image-gen";
import type { ImageGenerator } from "../lib/image-gen";

const PNG_BASE64 = btoa(String.fromCharCode(0x89, 0x50, 0x4e, 0x47, 1, 2));
const WEBP_BASE64 = btoa(
  String.fromCharCode(
    0x52,
    0x49,
    0x46,
    0x46,
    0,
    0,
    0,
    0,
    0x57,
    0x45,
    0x42,
    0x50,
  ),
);
const JPEG_BASE64 = btoa(String.fromCharCode(0xff, 0xd8, 0xff, 1));

test("依 kind 帶入尺寸，並依檔頭判斷 png", async () => {
  const requests: Array<Parameters<ImageGenerator>[0]> = [];
  const file = await generateImage(
    async (request) => {
      requests.push(request);
      return PNG_BASE64;
    },
    "a lighthouse",
    "cover",
  );
  expect(requests).toEqual([{ prompt: "a lighthouse", ...IMAGE_KINDS.cover }]);
  expect(file.type).toBe("image/png");
  expect(file.name).toBe("cover.png");
  expect(file.size).toBe(6);
});

test("jpeg 與 webp 依檔頭判斷", async () => {
  const jpeg = await generateImage(async () => JPEG_BASE64, "x", "inline");
  expect(jpeg.type).toBe("image/jpeg");
  const webp = await generateImage(async () => WEBP_BASE64, "x", "inline");
  expect(webp.type).toBe("image/webp");
  expect(webp.name).toBe("inline.webp");
});

test("無法辨識的資料或無效 base64 會拋錯", async () => {
  await expect(
    generateImage(async () => btoa("hello"), "x", "inline"),
  ).rejects.toThrow("invalid-image-data");
  await expect(generateImage(async () => "%%%", "x", "inline")).rejects.toThrow(
    "invalid-image-data",
  );
});
