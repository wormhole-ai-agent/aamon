const ALLOWED_TYPES: Record<string, string> = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/webp": "webp",
  "image/gif": "gif",
};

export const MAX_IMAGE_BYTES = 5 * 1024 * 1024;

export type UploadResult =
  { ok: true; key: string } | { ok: false; error: string };

export async function uploadImage(
  bucket: R2Bucket,
  file: File,
): Promise<UploadResult> {
  const extension = ALLOWED_TYPES[file.type];
  if (!extension) {
    return { ok: false, error: "僅支援 PNG / JPEG / WebP / GIF" };
  }
  if (file.size > MAX_IMAGE_BYTES) {
    return { ok: false, error: "圖片不可超過 5 MB" };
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
