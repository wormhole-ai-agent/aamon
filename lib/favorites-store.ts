import { useSyncExternalStore } from "react";
import { apiClient } from "./api-client";
import { authClient } from "./auth-client";

type State = {
  userId: string | null;
  ids: ReadonlySet<number>;
  loaded: boolean;
};

const SIGNED_OUT: State = { userId: null, ids: new Set(), loaded: true };

let state = SIGNED_OUT;
let stopSession: (() => void) | null = null;
const listeners = new Set<() => void>();

function emit(next: State) {
  state = next;
  for (const listener of listeners) {
    listener();
  }
}

async function fetchFavoriteIds(): Promise<ReadonlySet<number>> {
  try {
    const response = await apiClient.api.favorites.$get();
    if (!response.ok) {
      return new Set();
    }
    const { postIds } = await response.json();
    return new Set(postIds);
  } catch {
    return new Set();
  }
}

async function load(userId: string) {
  const ids = await fetchFavoriteIds();
  if (state.userId === userId) {
    emit({ userId, ids, loaded: true });
  }
}

function follow({ data }: { data?: { user: { id: string } } | null }) {
  const userId = data?.user.id ?? null;
  if (userId === state.userId) {
    return;
  }
  emit(userId ? { userId, ids: new Set(), loaded: false } : SIGNED_OUT);
  if (userId) {
    void load(userId);
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (listeners.size === 1) {
    stopSession = authClient.$store.atoms.session.subscribe(follow);
  }
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) {
      stopSession?.();
      stopSession = null;
    }
  };
}

function setFavorite(postId: number, saved: boolean) {
  if (state.userId === null) {
    return;
  }
  const ids = new Set(state.ids);
  if (saved) {
    ids.add(postId);
  } else {
    ids.delete(postId);
  }
  emit({ userId: state.userId, ids, loaded: state.loaded });
}

export function useFavorites() {
  const current = useSyncExternalStore(
    subscribe,
    () => state,
    () => SIGNED_OUT,
  );
  return {
    signedIn: current.userId !== null,
    ready: current.loaded,
    has: (postId: number) => current.ids.has(postId),
    set: setFavorite,
  };
}
