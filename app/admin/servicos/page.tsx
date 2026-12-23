import { Shell } from "@/components/Admin";
import { requireAdmin } from "@/lib/auth";
import { getServices } from "@/lib/data";
import { ICONS, type Service } from "@/lib/content";
import { saveService } from "../actions";

function Form({ s }: { s?: Service }) {
  return (
    <form action={saveService} className="card grid gap-3 sm:grid-cols-2" key={s ? JSON.stringify(s) : "new"}>
      {s && <input type="hidden" name="id" value={s.id} />}
      <label><span className="label">Nome</span><input name="name" defaultValue={s?.name} required maxLength={100} className="field" /></label>
      <label><span className="label">Ícone</span><select name="icon" defaultValue={s?.icon ?? "tools"} className="field">{ICONS.map((i) => <option key={i}>{i}</option>)}</select></label>
      <label className="sm:col-span-2"><span className="label">Descrição</span><textarea name="description" defaultValue={s?.description} required maxLength={300} rows={2} className="field" /></label>
      <label><span className="label">Ordem</span><input type="number" name="sort" defaultValue={s?.sort ?? 100} className="field" /></label>
      <label className="flex min-h-12 items-center gap-2 self-end"><input type="checkbox" name="active" defaultChecked={s?.active ?? true} className="size-5 accent-red" />Visível no site</label>
      <button className="btn btn-red sm:col-span-2">{s ? "Guardar" : "Adicionar serviço"}</button>
    </form>
  );
}

export default async function Page() {
  await requireAdmin();
  const services = await getServices(true);
  return (
    <Shell title="Serviços">
      <div className="space-y-4">{services.map((s) => <Form key={s.id} s={s} />)}<h2 className="legend pt-6">Novo serviço</h2><Form /></div>
    </Shell>
  );
}
