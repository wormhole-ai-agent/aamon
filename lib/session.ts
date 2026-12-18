import { headers } from "next/headers";
import { cache } from "react";
import { getDb } from "../db";
import { getAuth } from "./auth";
import { listFavoriteIds } from "./favorites";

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

export type FavoriteState = { signedIn: boolean; ids: Set<number> };

export async function getFavoriteState(): Promise<FavoriteState> {
  const viewer = await getViewer();
  return {
    signedIn: viewer !== null,
    ids: viewer ? await listFavoriteIds(getDb(), viewer.id) : new Set(),
  };
}
