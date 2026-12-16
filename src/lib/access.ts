import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export const ACCESS_COOKIE = "case_access";

/** The password visitors type. If it isn't set, case studies are open (handy for local work). */
const password = () => process.env.CASES_PASSWORD ?? "";

export const gateEnabled = () => Boolean(password());

/** Cookie value for the current password. Changing the password logs everyone out. */
export function accessToken() {
  return createHmac("sha256", (process.env.CASES_KEY ?? "") + "|access").update(password()).digest("hex");
}

function same(a: string, b: string) {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

export function checkPassword(input: string) {
  return gateEnabled() && same(input.trim(), password());
}

export async function isUnlocked() {
  if (!gateEnabled()) return true;
  const v = (await cookies()).get(ACCESS_COOKIE)?.value ?? "";
  return same(v, accessToken());
}
