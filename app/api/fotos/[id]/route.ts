import { db, hasDb } from "@/lib/db";

// Apenas fotografias da galeria pública.
export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const id = Number((await params).id);
  if (!hasDb() || !Number.isInteger(id) || id < 1 || id > 2_000_000_000) return new Response(null, { status: 404 });
  const r = await db().query("select data from gallery where id=$1", [id]);
  if (!r.rows[0]) return new Response(null, { status: 404 });
  return new Response(new Uint8Array(r.rows[0].data), { headers: { "Content-Type": "image/webp", "Cache-Control": "public, max-age=3600" } });
}
