import { Delete, Shell } from "@/components/Admin";
import UploadForm from "@/components/UploadForm";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";

export default async function Page({ searchParams }: { searchParams: Promise<{ ok?: string; erro?: string }> }) {
  await requireAdmin();
  const { ok, erro } = await searchParams;
  const { rows } = await db().query("select id, category, caption from gallery order by created_at desc");
  return (
    <Shell title="Galeria">
      {ok && <p role="status" className="mb-4 border-l-4 border-green-500 p-3">Fotografia publicada.</p>}
      {erro && <p role="alert" className="mb-4 border-l-4 border-red p-3">{erro === "imagem" ? "Não foi possível ler a imagem (use JPG, PNG ou WebP)." : "Preencha todos os campos."}</p>}
      <UploadForm />
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {rows.map((p) => (
          <li key={p.id} className="card !p-3">
            <img src={`/api/fotos/${p.id}`} alt={p.caption} className="aspect-square w-full object-cover" />
            <p className="mt-2">{p.caption}<br /><span className="text-sm text-metal">{p.category}</span></p>
            <Delete table="gallery" id={p.id} />
          </li>
        ))}
      </ul>
    </Shell>
  );
}
