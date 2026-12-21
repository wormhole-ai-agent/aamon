export type ImageSize = { width: number; height: number };

export type ImageSizeResolver = (url: string) => Promise<ImageSize | null>;

export type ImageMeasurer = (
  stream: ReadableStream<Uint8Array>,
) => Promise<ImageSize | null>;

const KEY_PATTERN = /^images\/[\w-]+\.\w+$/;

export function imagesBindingMeasurer(
  images: ImagesBinding | undefined,
): ImageMeasurer | null {
  if (!images) {
    return null;
  }
  return async (stream) => {
    const info = await images.info(stream);
    return "width" in info && "height" in info
      ? { width: info.width, height: info.height }
      : null;
  };
}

function toSize(
  metadata: Record<string, string> | undefined,
): ImageSize | null {
  const width = Number(metadata?.width);
  const height = Number(metadata?.height);
  return Number.isInteger(width) &&
    Number.isInteger(height) &&
    width > 0 &&
    height > 0
    ? { width, height }
    : null;
}

export function r2ImageSizeResolver(
  bucket: R2Bucket,
  mediaBaseUrl: string,
  measure: ImageMeasurer | null,
): ImageSizeResolver {
  const cache = new Map<string, ImageSize | null>();
  return async (url) => {
    const prefix = `${mediaBaseUrl}/`;
    const key = url.startsWith(prefix) ? url.slice(prefix.length) : "";
    if (!KEY_PATTERN.test(key)) {
      return null;
    }
    if (cache.has(key)) {
      return cache.get(key) ?? null;
    }
    const object = await bucket.get(key);
    const size =
      toSize(object?.customMetadata) ??
      (object && measure
        ? await measure(new Blob([await object.arrayBuffer()]).stream())
        : null);
    cache.set(key, size);
    return size;
  };
}
