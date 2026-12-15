import { env } from "cloudflare:workers";
import { isAdminAuthorized } from "@/lib/access";
import { uploadImage } from "@/lib/media";

export async function POST(request: Request) {
  if (!(await isAdminAuthorized(request.headers))) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }
  const form = await request.formData().catch(() => null);
  const file = form?.get("file");
  if (file === undefined || file === null || typeof file === "string") {
    return Response.json({ error: "no-file" }, { status: 400 });
  }
  const result = await uploadImage(env.MEDIA, file);
  if (!result.ok) {
    return Response.json({ error: result.error }, { status: 400 });
  }
  return Response.json({ url: `${env.MEDIA_BASE_URL}/${result.key}` });
}
