import { headers } from "next/headers";
import { cache } from "react";
import { getAuth } from "./auth";

export type Viewer = {
  id: string;
  name: string;
  email: string;
  image: string | null;
};

export const getViewer = cache(async (): Promise<Viewer | null> => {
  const session = await getAuth().api.getSession({ headers: await headers() });
  if (!session) {
    return null;
  }
  const { id, name, email, image } = session.user;
  return { id, name, email, image: image ?? null };
});
