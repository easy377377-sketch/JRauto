import Link from "next/link";
import { Shell, when } from "@/components/Admin";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { QUOTE_STATUS } from "@/lib/content";

export default async function Page({ searchParams }: { searchParams: Promise<{ estado?: string }> }) {
  await requireAdmin();
  const { estado } = await searchParams;
  const filter = estado && estado in QUOTE_STATUS ? estado : null;
  const { rows } = await db().query(
    "select id, ref, created_at, name, phone, locality, brand, model, status from quotes where $1::text is null or status=$1 order by created_at desc limit 200", [filter]);
  return (
    <Shell title="Pedidos de orçamento">
      <div className="mb-6 flex flex-wrap gap-2">
        {[["", "Todos"], ...Object.entries(QUOTE_STATUS)].map(([k, l]) => (
          <Link key={k} href={k ? `/admin?estado=${k}` : "/admin"} className={`min-h-11 border px-4 py-2.5 text-sm ${(filter ?? "") === k ? "border-red bg-red" : "border-line"}`}>{l}</Link>
        ))}
      </div>
      {!rows.length && <p className="card text-metal">Sem pedidos.</p>}
      <ul className="space-y-3">
        {rows.map((q) => (
          <li key={q.id}>
            <Link href={`/admin/pedidos/${q.id}`} className="card flex flex-wrap justify-between gap-2 !p-4 hover:border-red">
              <span><strong>{q.name}</strong> · {q.brand} {q.model}<br /><span className="text-sm text-metal">{q.ref} · {q.locality} · {when(q.created_at)}</span></span>
              <span className="self-center border border-line px-3 py-1 text-sm">{QUOTE_STATUS[q.status]}</span>
            </Link>
          </li>
        ))}
      </ul>
    </Shell>
  );
}
