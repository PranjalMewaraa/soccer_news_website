"use server";

import { redirect } from "next/navigation";
import {
  isPasswordValid,
  setSessionCookie,
  clearSessionCookie,
} from "@/lib/auth";

export async function loginAction(
  _prev: { error?: string } | undefined,
  formData: FormData
): Promise<{ error?: string }> {
  const password = String(formData.get("password") ?? "");
  const from = String(formData.get("from") ?? "/admin");

  if (!isPasswordValid(password)) {
    return { error: "Incorrect password. Try again." };
  }

  await setSessionCookie();
  // Only allow internal redirects.
  redirect(from.startsWith("/admin") ? from : "/admin");
}

export async function logoutAction(): Promise<void> {
  await clearSessionCookie();
  redirect("/admin/login");
}
