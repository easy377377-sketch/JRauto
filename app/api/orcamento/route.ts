import { db } from "@/lib/db";
import { fail, guard } from "@/lib/forms";
import { cleanImage } from "@/lib/images";
import { notify } from "@/lib/mail";
import { newRef } from "@/lib/security";
import { quoteSchema } from "@/lib/validation";
import { getServices } from "@/lib/data";

export async function POST(req: Request) {
  const g = await guard(req);
  if ("res" in g) return g.res;
  const { form } = g;
  const parsed = quoteSchema.safeParse({ ...Object.fromEntries(form), services: form.getAll("services") });
  if (!parsed.success) return fail(parsed.error.issues[0].message);
  const d = parsed.data;

  const known = new Set((await getServices()).map((s) => s.name));
  if (!d.services.every((s) => known.has(s))) return fail("Serviço inválido. Atualize a página.");

  const files = form.getAll("photos").filter((f): f is File => f instanceof File && f.size > 0);
  if (files.length > 5) return fail("Pode anexar até 5 fotografias.");
  let photos: Buffer[];
  try { photos = await Promise.all(files.map((f) => cleanImage(f))); }
  catch { return fail("Não foi possível ler uma das fotografias. Use JPG, PNG ou WebP."); }

  const ref = newRef("ORC");
  const client = await db().connect();
  let id: number;
  try {
    await client.query("begin");
    const r = await client.query(
      `insert into quotes (ref,name,phone,email,district,locality,brand,model,year,engine,plate,services,description)
       values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13) returning id`,
      [ref, d.name, d.phone, d.email, d.district, d.locality, d.brand, d.model, d.year, d.engine, d.plate || null, d.services, d.description],
    );
    id = r.rows[0].id;
    for (const p of photos) await client.query("insert into quote_photos (quote_id,data) values ($1,$2)", [id, p]);
    await client.query("commit");
  } catch (e) {
    await client.query("rollback");
    console.error(e);
    return fail("Não foi possível guardar o pedido. Tente novamente ou contacte-nos por telefone.", 500);
  } finally {
    client.release();
  }

  const sent = await notify(`Novo pedido de orçamento ${ref}`, [
    ["Referência", ref], ["Nome", d.name], ["Telemóvel", d.phone], ["Email", d.email],
    ["Local", `${d.locality}, distrito de ${d.district}`],
    ["Veículo", `${d.brand} ${d.model} (${d.year}), ${d.engine}`], ["Matrícula", d.plate || "não indicada"],
    ["Serviços", d.services.join(", ")], ["Descrição", d.description], ["Fotografias", String(photos.length)],
  ], d.email, photos);
  if (sent) await db().query("update quotes set email_sent=true where id=$1", [id]);
  return Response.json({ ok: true, ref });
}
