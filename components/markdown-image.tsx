import { env } from "cloudflare:workers";
import type { ComponentProps } from "react";
import { MediaImage } from "@/components/media-image";
import { imagesBindingMeasurer, r2ImageSizeResolver } from "@/lib/image-size";
import type { ImageSizeResolver } from "@/lib/image-size";

const FALLBACK_SIZE = { width: 1280, height: 720 };

let resolver: ImageSizeResolver | undefined;

function resolveSize(url: string) {
  resolver ??= r2ImageSizeResolver(
    env.MEDIA,
    env.MEDIA_BASE_URL,
    imagesBindingMeasurer(env.IMAGES),
  );
  return resolver(url);
}

export async function MarkdownImage({
  src,
  alt,
  title,
  ...rest
}: ComponentProps<"img"> & { "data-first"?: string }) {
  if (typeof src !== "string") {
    return null;
  }
  const { width, height } = (await resolveSize(src)) ?? FALLBACK_SIZE;
  return (
    <MediaImage
      src={src}
      alt={alt ?? ""}
      title={title}
      width={width}
      height={height}
      eager={rest["data-first"] === "true"}
    />
  );
}
