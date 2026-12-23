import Link from "next/link";
import { PageHead } from "@/components/Sections";

export const metadata = { title: "Perguntas frequentes", description: "Orçamentos, marcações, materiais e deslocação ao domicílio em Lisboa e Setúbal.", alternates: { canonical: "/perguntas-frequentes" } };

const FAQ: [string, string][] = [
  ["Como posso pedir um orçamento?", "Preencha o formulário de pedido de orçamento neste site, ligue ou envie SMS, fale connosco pelo WhatsApp ou envie um email."],
  ["Que informações devo fornecer sobre o meu veículo?", "Marca, modelo, ano e motorização. A matrícula é opcional, mas pode ajudar a identificar as peças certas."],
  ["A JRauto desloca-se ao domicílio?", "Sim. O serviço é prestado ao domicílio nos distritos de Lisboa e Setúbal, sujeito a disponibilidade. Indique a sua localidade no pedido."],
  ["Os materiais estão incluídos nos orçamentos?", "Depende do pedido. O orçamento que receber indica o que está e o que não está incluído. Em caso de dúvida, pergunte antes de aceitar."],
  ["Como posso marcar um serviço?", "Envie um pedido de marcação com a data e o horário que prefere. A marcação só fica confirmada depois de a JRauto a validar e de o contactar."],
  ["Posso enviar fotografias do problema?", "Sim. O formulário de orçamento permite anexar até 5 fotografias. Também pode enviá-las pelo WhatsApp."],
  ["Todos os serviços podem ser realizados ao domicílio?", "Nem sempre. Depende do tipo de intervenção, do veículo e das condições do local. Cada pedido é avaliado antes de ser aceite."],
];

export default function Page() {
  const ld = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) };
  return (
    <>
      <PageHead title="Perguntas frequentes" />
      <div className="wrap max-w-3xl py-16">
        {FAQ.map(([q, a]) => (
          <details key={q} className="group border-b border-line">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-medium [&::-webkit-details-marker]:hidden">
              {q}<span className="text-3xl leading-none text-red transition-transform group-open:rotate-45" aria-hidden="true">+</span>
            </summary>
            <p className="pb-5 text-neutral-300">{a}</p>
          </details>
        ))}
        <p className="mt-8 text-metal">Ficou com dúvidas? <Link href="/contactos" className="text-white underline">Contacte-nos</Link>.</p>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </>
  );
}
