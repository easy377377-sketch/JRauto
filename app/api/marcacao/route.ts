import { db } from "@/lib/db";
import { fail, guard } from "@/lib/forms";
import { notify } from "@/lib/mail";
import { newRef } from "@/lib/security";
import { bookingSchema } from "@/lib/validation";
import { getServices } from "@/lib/data";

export async function POST(req: Request) {
  const g = await guard(req);
  if ("res" in g) return g.res;
  const parsed = bookingSchema.safeParse(Object.fromEntries(g.form));
  if (!parsed.success) return fail(parsed.error.issues[0].message);
  const d = parsed.data;
  if (!(await getServices()).some((s) => s.name === d.service)) return fail("Serviço inválido. Atualize a página.");

  const ref = newRef("MAR");
  try {
    // o estado é sempre "pendente": só o administrador confirma
    await db().query(
      `insert into bookings (ref,name,phone,email,district,locality,vehicle,service,preferred_date,preferred_time,notes)
       values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)`,
      [ref, d.name, d.phone, d.email || null, d.district, d.locality, d.vehicle, d.service, d.date, d.time, d.notes || null],
    );
  } catch (e) {
    console.error(e);
    return fail("Não foi possível guardar o pedido. Tente novamente ou contacte-nos por telefone.", 500);
  }
  const sent = await notify(`Pedido de marcação ${ref} (por confirmar)`, [
    ["Referência", ref], ["Nome", d.name], ["Telemóvel", d.phone], ["Email", d.email || "não indicado"],
    ["Local", `${d.locality}, distrito de ${d.district}`], ["Veículo", d.vehicle], ["Serviço", d.service],
    ["Data preferencial", d.date.split("-").reverse().join("/")], ["Horário", d.time], ["Observações", d.notes || "-"],
  ], d.email || undefined);
  if (sent) await db().query("update bookings set email_sent=true where ref=$1", [ref]);
  return Response.json({ ok: true, ref });
}
