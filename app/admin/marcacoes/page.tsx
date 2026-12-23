import { Delete, NotSent, Shell, when } from "@/components/Admin";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { BOOKING_STATUS, formatPhone } from "@/lib/content";
import { setBookingStatus } from "../actions";

export default async function Page() {
  await requireAdmin();
  const { rows } = await db().query("select *, to_char(preferred_date,'DD/MM/YYYY') d from bookings order by (status='pendente') desc, preferred_date desc limit 200");
  return (
    <Shell title="Marcações">
      <p className="lead mb-6 !text-base">Ao alterar o estado, o cliente não é avisado automaticamente: contacte-o por telefone, SMS ou email.</p>
      {!rows.length && <p className="card text-metal">Sem pedidos de marcação.</p>}
      <ul className="space-y-4">
        {rows.map((b) => (
          <li key={b.id} className="card">
            <p className="display text-2xl">{b.d} · {b.preferred_time}</p>
            <p className="mt-2"><strong>{b.name}</strong> · <a className="underline" href={`tel:${b.phone}`}>{formatPhone(b.phone)}</a>{b.email && <> · <a className="underline" href={`mailto:${b.email}`}>{b.email}</a></>}</p>
            <p>{b.service} · {b.vehicle} · {b.locality}, {b.district}</p>
            {b.notes && <p className="mt-2 whitespace-pre-line text-neutral-300">{b.notes}</p>}
            <p className="mt-2 text-sm text-metal">{b.ref} · recebido {when(b.created_at)}</p>
            {!b.email_sent && <NotSent />}
            <form action={setBookingStatus} className="mt-4 flex flex-wrap items-end gap-3">
              <input type="hidden" name="id" value={b.id} />
              <select name="status" aria-label="Estado" defaultValue={b.status} key={b.status} className="field !w-auto">{Object.entries(BOOKING_STATUS).map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select>
              <button className="btn btn-red">Guardar</button>
            </form>
            <Delete table="bookings" id={b.id} />
          </li>
        ))}
      </ul>
    </Shell>
  );
}
