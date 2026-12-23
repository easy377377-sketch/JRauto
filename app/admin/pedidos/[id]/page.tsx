import { notFound } from "next/navigation";
import { Delete, NotSent, Shell, when } from "@/components/Admin";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { formatPhone, QUOTE_STATUS } from "@/lib/content";
import { setQuoteStatus } from "../../actions";

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const id = Number((await params).id);
  if (!Number.isInteger(id) || id < 1 || id > 2_000_000_000) notFound();
  const q = (await db().query("select * from quotes where id=$1", [id])).rows[0];
  if (!q) notFound();
  const photos = (await db().query("select id from quote_photos where quote_id=$1 order by id", [id])).rows;
  const Row = ({ k, v }: { k: string; v: React.ReactNode }) => (<div className="border-b border-line py-2"><dt className="text-sm text-metal">{k}</dt><dd className="break-words whitespace-pre-line">{v}</dd></div>);
  return (
    <Shell title={q.ref}>
      <form action={setQuoteStatus} className="mb-8 flex flex-wrap items-end gap-3">
        <input type="hidden" name="id" value={q.id} />
        <label><span className="label">Estado</span>
          <select name="status" defaultValue={q.status} key={q.status} className="field">{Object.entries(QUOTE_STATUS).map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select>
        </label>
        <button className="btn btn-red">Guardar estado</button>
      </form>
      {!q.email_sent && <NotSent />}
      <div className="grid gap-8 md:grid-cols-2">
        <dl><h2 className="legend">Cliente</h2>
          <Row k="Nome" v={q.name} />
          <Row k="Telemóvel" v={<a className="underline" href={`tel:${q.phone}`}>{formatPhone(q.phone)}</a>} />
          <Row k="Email" v={<a className="underline" href={`mailto:${q.email}?subject=Orçamento ${q.ref}`}>{q.email}</a>} />
          <Row k="Local" v={`${q.locality}, ${q.district}`} />
          <Row k="Recebido" v={when(q.created_at)} />
        </dl>
        <dl><h2 className="legend">Veículo</h2>
          <Row k="Marca e modelo" v={`${q.brand} ${q.model}`} /><Row k="Ano" v={q.year} /><Row k="Motorização" v={q.engine} /><Row k="Matrícula" v={q.plate || "Não indicada"} />
        </dl>
      </div>
      <dl className="mt-8"><h2 className="legend">Serviço</h2><Row k="Pretendido" v={q.services.join(", ")} /><Row k="Descrição" v={q.description} /></dl>
      {photos.length > 0 && (
        <div className="mt-8"><h2 className="legend">Fotografias</h2>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">{photos.map((p) => <a key={p.id} href={`/api/admin/fotos/${p.id}`} target="_blank"><img src={`/api/admin/fotos/${p.id}`} alt="Fotografia enviada pelo cliente" className="aspect-square w-full object-cover" /></a>)}</div>
        </div>
      )}
      <Delete table="quotes" id={q.id} />
    </Shell>
  );
}
