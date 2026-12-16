import { headers } from "next/headers";
import { isAdminAuthorized } from "./access";

export async function requireAdmin(): Promise<void> {
  if (!(await isAdminAuthorized(await headers()))) {
    throw new Error("Unauthorized");
  }
}
