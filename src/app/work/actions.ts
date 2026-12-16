"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ACCESS_COOKIE, accessToken, checkPassword } from "@/lib/access";

export async function unlock(formData: FormData) {
  const raw = String(formData.get("next") ?? "/");
  // Only ever send people back to a page on this site.
  const next = raw.startsWith("/") && !raw.startsWith("//") ? raw : "/";
  if (!checkPassword(String(formData.get("password") ?? ""))) {
    redirect(`${next.split("?")[0]}?wrong=1`);
  }
  (await cookies()).set(ACCESS_COOKIE, accessToken(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
  redirect(next);
}
