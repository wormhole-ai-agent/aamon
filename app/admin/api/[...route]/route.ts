import { revalidatePath } from "next/cache";
import { isAdminAuthorized } from "@/lib/access";
import { createAdminApi } from "@/server/admin-api";

const app = createAdminApi({
  isAdmin: isAdminAuthorized,
  onPublished: () => revalidatePath("/", "layout"),
});

const handle = (request: Request) => app.fetch(request);

export const GET = handle;
export const POST = handle;
export const PUT = handle;
