import { cookies } from "next/headers";
import { db } from "@/lib/db";
import { COOKIE, verifySession } from "@/lib/session";

// Fotografias anexadas por clientes: só com sessão de administrador.
export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await verifySession((await cookies()).get(COOKIE)?.value))) return new Response(null, { status: 401 });
  const id = Number((await params).id);
  if (!Number.isInteger(id) || id < 1 || id > 2_000_000_000) return new Response(null, { status: 404 });
  const r = await db().query("select data from quote_photos where id=$1", [id]);
  if (!r.rows[0]) return new Response(null, { status: 404 });
  return new Response(new Uint8Array(r.rows[0].data), { headers: { "Content-Type": "image/webp", "Cache-Control": "private, no-store" } });
}
