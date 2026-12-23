import Link from "next/link";
import Icon from "./Icon";
import type { Service, Settings } from "@/lib/content";

export function PageHead({ title, intro }: { title: string; intro?: string }) {
  return (
    <div className="relative border-b border-line">
      <div className="absolute inset-0 bg-[radial-gradient(60%_120%_at_90%_0%,rgb(229_9_20/.22),transparent_70%)]" />
      <div className="wrap rise relative py-14 sm:py-20">
        <h1 className="display text-5xl sm:text-7xl">{title}</h1>
        {intro && <p className="lead mt-4 max-w-2xl">{intro}</p>}
      </div>
    </div>
  );
}

export function ServiceGrid({ services }: { services: Service[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {services.map((s) => (
        <li key={s.id} className="card reveal group flex flex-col transition-colors hover:border-red">
          <span className="grid h-14 w-16 place-items-center rounded-md border-2 border-red text-white transition-shadow group-hover:shadow-[0_0_24px_rgb(229_9_20/.45)]"><Icon name={s.icon} className="size-9" /></span>
          <h3 className="display mt-5 text-2xl">{s.name}</h3>
          <p className="mt-2 mb-6 flex-1 text-metal">{s.description}</p>
          <Link href={`/orcamento?servico=${encodeURIComponent(s.name)}`} className="btn btn-line self-start !text-base" aria-label={`Pedir orçamento: ${s.name}`}>Pedir orçamento</Link>
        </li>
      ))}
    </ul>
  );
}

export function Why() {
  const items = [
    ["home", "Comodidade", "Serviço ao domicílio: a manutenção vai até onde está o seu automóvel."],
    ["doc", "Transparência", "Recebe um orçamento antes de qualquer intervenção."],
    ["user", "Atendimento personalizado", "Cada pedido é analisado de acordo com o seu veículo."],
    ["euro", "Preços competitivos", "Procuramos uma boa relação entre qualidade e preço."],
    ["phone", "Contacto fácil", "Telefone, SMS, WhatsApp, email ou formulário: escolha o que prefere."],
    ["heart", "Atenção ao cliente", "Explique-nos o que precisa. Ouvimos e esclarecemos."],
  ];
  return (
    <section className="wrap py-20">
      <h2 className="h2 mb-10">Porquê escolher a <span className="text-red">JRauto</span>?</h2>
      <ul className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {items.map(([i, t, d]) => (
          <li key={t} className="bg-ink p-7"><Icon name={i} className="size-9 text-red" /><h3 className="display mt-4 text-2xl">{t}</h3><p className="mt-2 text-metal">{d}</p></li>
        ))}
      </ul>
    </section>
  );
}

export function Steps() {
  const steps = [
    ["Contacte-nos", "Indique a marca, o modelo e a motorização do veículo."],
    ["Explique o serviço", "Descreva o que precisa. Pode juntar fotografias."],
    ["Receba o orçamento", "Sempre antes da intervenção."],
    ["Agende", "No local mais conveniente, após confirmação da JRauto."],
  ];
  return (
    <section className="border-y border-line bg-panel py-20">
      <div className="wrap">
        <h2 className="h2 mb-10">Como funciona</h2>
        <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([t, d], i) => (
            <li key={t} className="reveal border-t-2 border-red pt-4">
              <span className="display text-6xl text-red" aria-hidden="true">{i + 1}</span>
              <h3 className="display mt-3 text-2xl">{t}</h3><p className="mt-2 text-metal">{d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Só aparece quando há parceiro e condições legais preenchidos e a opção está ativa. */
export function Financing({ s }: { s: Settings }) {
  if (!s.financingEnabled || !s.financingPartner || !s.financingText) return null;
  return (
    <section className="wrap py-16">
      <div className="card"><h2 className="h2">Pagamento faseado</h2><p className="mt-4 whitespace-pre-line text-neutral-300">{s.financingText}</p><p className="mt-3 text-sm text-metal">Parceiro financeiro: {s.financingPartner}</p></div>
    </section>
  );
}

export function Cta() {
  return (
    <section className="bg-red">
      <div className="wrap flex flex-col items-start gap-6 py-12 lg:flex-row lg:items-center lg:justify-between">
        <h2 className="h2">O seu carro precisa de atenção?</h2>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Link href="/orcamento" className="btn bg-black">Pedir orçamento</Link>
          <Link href="/marcacoes" className="btn border border-white">Marcar serviço</Link>
        </div>
      </div>
    </section>
  );
}
