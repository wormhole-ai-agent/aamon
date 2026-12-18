import { getAuth } from "@/lib/auth";
import { createApi } from "@/server/api";

const app = createApi({
  getUser: async (request) => {
    const session = await getAuth().api.getSession({
      headers: request.headers,
    });
    return session ? { id: session.user.id } : null;
  },
  handleAuth: (request) => getAuth().handler(request),
});

const handle = (request: Request) => app.fetch(request);

export const GET = handle;
export const POST = handle;
export const PUT = handle;
export const DELETE = handle;
