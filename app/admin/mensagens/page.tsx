import { Delete, NotSent, Shell, when } from "@/components/Admin";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";

export default async function Page() {
  await requireAdmin();
  const { rows } = await db().query("select * from messages order by created_at desc limit 200");
  return (
    <Shell title="Mensagens">
      {!rows.length && <p className="card text-metal">Sem mensagens.</p>}
      <ul className="space-y-4">
        {rows.map((m) => (
          <li key={m.id} className="card">
            <p><strong>{m.name}</strong> · <a className="underline" href={`mailto:${m.email}`}>{m.email}</a> {m.phone && <>· {m.phone}</>}</p>
            <p className="mt-3 whitespace-pre-line">{m.message}</p>
            <p className="mt-3 text-sm text-metal">{m.ref} · {when(m.created_at)}</p>
            {!m.email_sent && <NotSent />}
            <Delete table="messages" id={m.id} />
          </li>
        ))}
      </ul>
    </Shell>
  );
}
