"use client";

import { createContext, use } from "react";
import type { Dictionary } from "@/lib/i18n/dictionaries";

type AdminMessages = Pick<Dictionary, "admin">;

const AdminMessagesContext = createContext<AdminMessages | null>(null);

export function AdminMessagesProvider({
  messages,
  children,
}: {
  messages: AdminMessages;
  children: React.ReactNode;
}) {
  return (
    <AdminMessagesContext value={messages}>{children}</AdminMessagesContext>
  );
}

export function useAdminDictionary(): AdminMessages {
  const messages = use(AdminMessagesContext);
  if (!messages) {
    throw new Error("useAdminDictionary requires AdminMessagesProvider");
  }
  return messages;
}
