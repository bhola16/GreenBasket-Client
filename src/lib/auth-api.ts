import { authClient } from "@/lib/auth-client";

export async function getCurrentSession() {
  const { data: session, error } = await authClient.getSession();

  if (error) {
    throw new Error(error.message || "Failed to get current session.");
  }

  return session;
}
