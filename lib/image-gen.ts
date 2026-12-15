import { z } from "zod";

export const IMAGE_MODEL = "@cf/black-forest-labs/flux-2-klein-4b";

export const IMAGE_KINDS = {
  cover: { width: 1600, height: 640 },
  inline: { width: 1280, height: 720 },
} as const;

export type ImageKind = keyof typeof IMAGE_KINDS;

export const imageRequestSchema = z.object({
  prompt: z.string().trim().min(1).max(2000),
  kind: z.enum(["cover", "inline"]),
});

const outputSchema = z.object({ image: z.string().min(1) });

export type ImageGenerator = (request: {
  prompt: string;
  width: number;
  height: number;
}) => Promise<string>;

export function workersAiImageGenerator(ai: Ai): ImageGenerator {
  return async ({ prompt, width, height }) => {
    const form = new FormData();
    form.append("prompt", prompt);
    form.append("width", String(width));
    form.append("height", String(height));
    const request = new Response(form);
    const output = outputSchema.parse(
      await ai.run(IMAGE_MODEL, {
        multipart: {
          body: request.body ?? undefined,
          contentType: request.headers.get("content-type") ?? undefined,
        },
      }),
    );
    return output.image;
  };
}

export async function generateImage(
  generate: ImageGenerator,
  prompt: string,
  kind: ImageKind,
): Promise<File> {
  const base64 = await generate({ prompt, ...IMAGE_KINDS[kind] });
  const bytes = Uint8Array.from(atob(base64), (char) => char.charCodeAt(0));
  const isPng = bytes[0] === 0x89 && bytes[1] === 0x50;
  return new File([bytes], `${kind}.${isPng ? "png" : "jpg"}`, {
    type: isPng ? "image/png" : "image/jpeg",
  });
}
