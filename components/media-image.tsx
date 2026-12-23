"use client";

import Image from "next/image";

const WIDTHS = [384, 640, 828, 1080, 1344];
const SIZES = "(min-width: 42rem) 42rem, 100vw";

function resizedUrl(src: string, width: number, quality = 75): string {
  const { origin, pathname } = new URL(src);
  return `${origin}/cdn-cgi/image/width=${width},quality=${quality},format=auto${pathname}`;
}

function loader({
  src,
  width,
  quality,
}: {
  src: string;
  width: number;
  quality?: number;
}): string {
  return resizedUrl(src, Math.min(width, Math.max(...WIDTHS)), quality);
}

export function MediaImage({
  src,
  alt,
  title,
  width,
  height,
  eager,
}: {
  src: string;
  alt: string;
  title?: string;
  width: number;
  height: number;
  eager: boolean;
}) {
  const largest = Math.min(width, Math.max(...WIDTHS));
  const widths = [
    ...WIDTHS.filter((candidate) => candidate < largest),
    largest,
  ];
  const responsive = {
    srcSet: widths
      .map((candidate) => `${resizedUrl(src, candidate)} ${candidate}w`)
      .join(", "),
  };
  return (
    <Image
      loader={loader}
      src={src}
      {...responsive}
      sizes={SIZES}
      alt={alt}
      title={title}
      width={width}
      height={height}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
      className="h-auto max-w-full"
    />
  );
}
