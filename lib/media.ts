import type { ErrorCode } from "./i18n/dictionaries";
import { detectImageFormat } from "./image-format";
import type { ImageMeasurer } from "./image-size";

const ALLOWED_TYPES: Record<string, string> = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/webp": "webp",
  "image/gif": "gif",
};

export const MAX_IMAGE_BYTES = 5 * 1024 * 1024;

export type UploadResult =
  { ok: true; key: string } | { ok: false; error: ErrorCode };

export async function uploadImage(
  bucket: R2Bucket,
  file: File,
  measure: ImageMeasurer | null = null,
): Promise<UploadResult> {
  const extension = ALLOWED_TYPES[file.type];
  if (!extension) {
    return { ok: false, error: "unsupported-type" };
  }
  if (file.size > MAX_IMAGE_BYTES) {
    return { ok: false, error: "too-large" };
  }

  const bytes = await file.arrayBuffer();
  const detected = detectImageFormat(new Uint8Array(bytes));
  if (detected?.type !== file.type) {
    return { ok: false, error: "unsupported-type" };
  }

  const size = measure ? await measure(new Blob([bytes]).stream()) : null;
  const key = `images/${crypto.randomUUID()}.${extension}`;
  await bucket.put(key, bytes, {
    customMetadata: size
      ? { width: String(size.width), height: String(size.height) }
      : undefined,
    httpMetadata: {
      contentType: detected.type,
      cacheControl: "public, max-age=31536000, immutable",
    },
  });
  return { ok: true, key };
}
