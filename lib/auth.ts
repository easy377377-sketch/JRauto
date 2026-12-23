import "server-only";
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createSession, verifySession, COOKIE } from "./session";

export async function checkPassword(email: string, password: string) {
  const { ADMIN_EMAIL, ADMIN_PASSWORD_HASH_B64 } = process.env;
  if (!ADMIN_EMAIL || !ADMIN_PASSWORD_HASH_B64) return false;
  const hash = Buffer.from(ADMIN_PASSWORD_HASH_B64, "base64").toString();
  const match = await bcrypt.compare(password, hash);
  return match && email.trim().toLowerCase() === ADMIN_EMAIL.toLowerCase();
}

export async function startSession() {
  (await cookies()).set(COOKIE, await createSession(), {
    httpOnly: true, sameSite: "strict", secure: process.env.NODE_ENV === "production" && !process.env.INSECURE_COOKIES,
    path: "/", maxAge: 8 * 3600,
  });
}

export async function endSession() { (await cookies()).delete(COOKIE); }

export async function requireAdmin() {
  if (!(await verifySession((await cookies()).get(COOKIE)?.value))) redirect("/admin/login");
}
