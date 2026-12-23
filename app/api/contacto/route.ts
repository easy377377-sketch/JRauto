import { db } from "@/lib/db";
import { fail, guard } from "@/lib/forms";
import { notify } from "@/lib/mail";
import { newRef } from "@/lib/security";
import { contactSchema } from "@/lib/validation";

export async function POST(req: Request) {
  const g = await guard(req);
  if ("res" in g) return g.res;
  const parsed = contactSchema.safeParse(Object.fromEntries(g.form));
  if (!parsed.success) return fail(parsed.error.issues[0].message);
  const d = parsed.data;
  const ref = newRef("MSG");
  try {
    await db().query("insert into messages (ref,name,email,phone,message) values ($1,$2,$3,$4,$5)", [ref, d.name, d.email, d.phone || null, d.message]);
  } catch (e) {
    console.error(e);
    return fail("Não foi possível guardar a mensagem. Tente novamente ou contacte-nos por telefone.", 500);
  }
  const sent = await notify(`Mensagem do website ${ref}`, [["Nome", d.name], ["Email", d.email], ["Telefone", d.phone || "-"], ["Mensagem", d.message]], d.email);
  if (sent) await db().query("update messages set email_sent=true where ref=$1", [ref]);
  return Response.json({ ok: true, ref });
}
