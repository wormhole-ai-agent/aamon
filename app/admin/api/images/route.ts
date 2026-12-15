import { env } from "cloudflare:workers";
import { isAdminAuthorized } from "@/lib/access";
import {
  generateImage,
  imageRequestSchema,
  workersAiImageGenerator,
} from "@/lib/image-gen";
import { uploadImage } from "@/lib/media";

export async function POST(request: Request) {
  if (!(await isAdminAuthorized(request.headers))) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }
  const parsed = imageRequestSchema.safeParse(
    await request.json().catch(() => null),
  );
  if (!parsed.success) {
    return Response.json({ error: "invalid" }, { status: 400 });
  }
  const ai = "AI" in env ? env.AI : undefined;
  if (!ai) {
    return Response.json({ error: "image-failed" }, { status: 500 });
  }
  try {
    const file = await generateImage(
      workersAiImageGenerator(ai),
      parsed.data.prompt,
      parsed.data.kind,
    );
    const result = await uploadImage(env.MEDIA, file);
    if (!result.ok) {
      return Response.json({ error: result.error }, { status: 400 });
    }
    return Response.json({ url: `${env.MEDIA_BASE_URL}/${result.key}` });
  } catch {
    return Response.json({ error: "image-failed" }, { status: 500 });
  }
}
