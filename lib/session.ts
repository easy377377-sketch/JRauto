import { SignJWT, jwtVerify } from "jose";

export const COOKIE = "jrauto_admin";
const secret = () => {
  const s = process.env.SESSION_SECRET;
  return s && s.length >= 32 ? new TextEncoder().encode(s) : null;
};

export async function createSession() {
  const k = secret();
  if (!k) throw new Error("SESSION_SECRET em falta");
  return new SignJWT({ role: "admin" }).setProtectedHeader({ alg: "HS256" }).setIssuedAt().setExpirationTime("8h").sign(k);
}

export async function verifySession(token?: string) {
  const k = secret();
  if (!k || !token) return false;
  try { return (await jwtVerify(token, k, { algorithms: ["HS256"] })).payload.role === "admin"; }
  catch { return false; }
}
