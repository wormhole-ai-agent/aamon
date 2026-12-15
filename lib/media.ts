import type { ErrorCode } from "./i18n/dictionaries";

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
): Promise<UploadResult> {
  const extension = ALLOWED_TYPES[file.type];
  if (!extension) {
    return { ok: false, error: "unsupported-type" };
  }
  if (file.size > MAX_IMAGE_BYTES) {
    return { ok: false, error: "too-large" };
  }

  const key = `images/${crypto.randomUUID()}.${extension}`;
  await bucket.put(key, file.stream(), {
    httpMetadata: {
      contentType: file.type,
      cacheControl: "public, max-age=31536000, immutable",
    },
  });
  return { ok: true, key };
}
