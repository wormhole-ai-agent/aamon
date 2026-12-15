import { renderOgImage, ogSize } from "@/lib/og-image";
import { SITE_DESCRIPTION } from "@/lib/site";

export const size = ogSize;
export const contentType = "image/png";
export const alt = SITE_DESCRIPTION;

export default function Image() {
  return renderOgImage(SITE_DESCRIPTION);
}
