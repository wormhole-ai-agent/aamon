import { expect, test } from "vitest";
import { generateImage, IMAGE_KINDS } from "../lib/image-gen";
import type { ImageGenerator } from "../lib/image-gen";

const PNG_BASE64 = btoa(String.fromCharCode(0x89, 0x50, 0x4e, 0x47, 1, 2));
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

test("非 png 檔頭視為 jpeg", async () => {
  const file = await generateImage(async () => JPEG_BASE64, "x", "inline");
  expect(file.type).toBe("image/jpeg");
});
