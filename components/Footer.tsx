import Link from "next/link";
import { NAV, COVERAGE, formatPhone, type Service, type Settings } from "@/lib/content";

export default function Footer({ settings: s, services }: { settings: Settings; services: Service[] }) {
  const a = "inline-block py-1.5 text-neutral-300 hover:text-white";
  const h = "display mb-3 text-xl";
  return (
    <footer className="border-t-2 border-red bg-black pt-12 pb-28">
      <div className="wrap grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <img src="/img/logo.webp" alt="JRauto" width={800} height={543} loading="lazy" className="w-52" />
          <p className="display mt-4 text-2xl">A mecânica vai até si.</p>
          <p className="mt-2 text-metal">Qualidade, confiança e preços competitivos.</p>
          <p className="mt-2 text-metal">Serviço ao domicílio nos {COVERAGE}.</p>
        </div>
        <div>
          <h2 className={h}>Navegação</h2>
          <ul>{[...NAV, { href: "/orcamento", label: "Pedir orçamento" }, { href: "/marcacoes", label: "Marcar serviço" }].map((n) => <li key={n.href}><Link className={a} href={n.href}>{n.label}</Link></li>)}</ul>
        </div>
        <div>
          <h2 className={h}>Serviços</h2>
          <ul>{services.map((x) => <li key={x.id}><Link className={a} href={`/orcamento?servico=${encodeURIComponent(x.name)}`}>{x.name}</Link></li>)}</ul>
        </div>
        <div>
          <h2 className={h}>Contactos</h2>
          <ul>
            <li><a className={a} href={`tel:+351${s.phone}`}>Chamadas e SMS: {formatPhone(s.phone)}</a></li>
            <li><a className={`${a} break-all`} href={`mailto:${s.email}`}>{s.email}</a></li>
            <li><a className={a} href="/whatsapp" target="_blank" rel="noopener">Falar connosco pelo WhatsApp</a></li>
          </ul>
          <a href="https://www.livroreclamacoes.pt/Inicio/" target="_blank" rel="noopener" className="mt-4 inline-block border border-line px-4 py-3 text-sm hover:border-red">Livro de Reclamações Eletrónico</a>
        </div>
      </div>
      <div className="wrap mt-10 flex flex-col gap-3 border-t border-line pt-6 text-sm text-metal sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} JRauto. Os serviços estão sujeitos a avaliação prévia e disponibilidade.</p>
        <p className="flex flex-wrap gap-x-5 gap-y-2">
          <Link href="/privacidade" className="hover:text-white">Política de privacidade</Link>
          <Link href="/cookies" className="hover:text-white">Política de cookies</Link>
          <Link href="/termos" className="hover:text-white">Termos e condições</Link>
        </p>
      </div>
    </footer>
  );
}
