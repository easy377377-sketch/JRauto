import "server-only";
import { createHash, randomBytes } from "node:crypto";
import { db } from "./db";

export function clientIp(h: Headers) {
  return h.get("x-nf-client-connection-ip") || h.get("cf-connecting-ip") || h.get("x-forwarded-for")?.split(",")[0].trim() || "desconhecido";
}

/** true se ainda está dentro do limite. O IP nunca é guardado em claro. */
export async function rateLimit(scope: string, id: string, max: number, minutes: number) {
  const key = scope + ":" + createHash("sha256").update((process.env.SESSION_SECRET ?? "") + id).digest("hex").slice(0, 32);
  await db().query("delete from rate_limits where at < now() - interval '1 day'");
  await db().query("insert into rate_limits (key) values ($1)", [key]);
  const r = await db().query("select count(*)::int n from rate_limits where key=$1 and at > now() - make_interval(mins => $2)", [key, minutes]);
  return r.rows[0].n <= max;
}

export const newRef = (prefix: string) => {
  const day = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Lisbon" }).format(new Date()).replaceAll("-", "");
  return `${prefix}-${day}-${randomBytes(3).toString("hex").toUpperCase()}`;
};
