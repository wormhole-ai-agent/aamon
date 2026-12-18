import { isAdminAuthorized } from "@/lib/access";
import { createAdminApi } from "@/server/admin-api";

const app = createAdminApi({ isAdmin: isAdminAuthorized });

const handle = (request: Request) => app.fetch(request);

export const GET = handle;
export const POST = handle;
export const PUT = handle;
