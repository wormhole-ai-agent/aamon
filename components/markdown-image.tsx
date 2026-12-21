import { env } from "cloudflare:workers";
import Image from "next/image";
import type { ComponentProps } from "react";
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
    <Image
      src={src}
      alt={alt ?? ""}
      title={title}
      width={width}
      height={height}
      sizes="(min-width: 42rem) 42rem, 100vw"
      priority={rest["data-first"] === "true"}
      className="h-auto max-w-full"
    />
  );
}
