import Link from "next/link";
import { logout, remove } from "@/app/admin/actions";

const LINKS = [["/admin", "Orçamentos"], ["/admin/marcacoes", "Marcações"], ["/admin/mensagens", "Mensagens"], ["/admin/galeria", "Galeria"], ["/admin/servicos", "Serviços"], ["/admin/definicoes", "Definições"]];

export function Shell({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <>
      <header className="border-b-2 border-red bg-black">
        <div className="wrap flex items-center justify-between py-3">
          <Link href="/"><img src="/img/logo.webp" alt="JRauto" className="h-14" /></Link>
          <form action={logout}><button className="min-h-11 cursor-pointer border border-line px-4">Terminar sessão</button></form>
        </div>
        <nav className="wrap flex flex-wrap gap-x-5 pb-2" aria-label="Administração">
          {LINKS.map(([h, l]) => <Link key={h} href={h} className="py-2 text-neutral-300 hover:text-white">{l}</Link>)}
        </nav>
      </header>
      <main className="wrap py-10"><h1 className="h2 mb-8">{title}</h1>{children}</main>
    </>
  );
}

export function Delete({ table, id }: { table: string; id: number }) {
  return (
    <form action={remove} className="mt-4 flex flex-wrap items-center gap-3 border-t border-line pt-4 text-sm text-metal">
      <input type="hidden" name="table" value={table} /><input type="hidden" name="id" value={id} />
      <label className="flex min-h-11 items-center gap-2"><input type="checkbox" name="confirm" required className="size-5 accent-red" />Confirmo que quero apagar</label>
      <button className="min-h-11 cursor-pointer border border-red px-4 text-white">Apagar</button>
    </form>
  );
}

export const when = (d: Date) => new Intl.DateTimeFormat("pt-PT", { dateStyle: "short", timeStyle: "short", timeZone: "Europe/Lisbon" }).format(d);
export const NotSent = () => <p className="mt-2 text-sm text-red">O email de notificação não foi enviado. Verifique a configuração SMTP.</p>;
