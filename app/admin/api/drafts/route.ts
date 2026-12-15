import { getDb } from "@/db";
import { isAdminAuthorized } from "@/lib/access";
import { createDraft } from "@/lib/drafts";

export async function POST(request: Request) {
  if (!(await isAdminAuthorized(request.headers))) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }
  const result = await createDraft(
    getDb(),
    await request.json().catch(() => null),
  );
  if (!result.ok) {
    return Response.json(
      result.status === 400 ? result.form : { error: result.error },
      { status: result.status },
    );
  }
  return Response.json(
    {
      id: result.id,
      slug: result.slug,
      editUrl: `/admin/posts/${result.id}`,
    },
    { status: 201 },
  );
}
