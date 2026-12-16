import { getDb } from "@/db";
import { isAdminAuthorized } from "@/lib/access";
import { updateDraft } from "@/lib/drafts";
import { parseId } from "@/lib/post-input";

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  if (!(await isAdminAuthorized(request.headers))) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }
  const id = parseId((await params).id);
  if (id === null) {
    return Response.json({ error: "not-found" }, { status: 404 });
  }
  const result = await updateDraft(
    getDb(),
    id,
    await request.json().catch(() => null),
  );
  if (!result.ok) {
    return Response.json(
      result.status === 400 ? result.form : { error: result.error },
      { status: result.status },
    );
  }
  return Response.json({
    id: result.id,
    slug: result.slug,
    editUrl: `/admin/posts/${result.id}`,
  });
}
