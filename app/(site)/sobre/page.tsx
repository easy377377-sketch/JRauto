import { Cta, PageHead, Steps, Why } from "@/components/Sections";

export const metadata = { title: "Sobre nós", description: "Conheça a JRauto, serviço automóvel ao domicílio nos distritos de Lisboa e Setúbal.", alternates: { canonical: "/sobre" } };

export default function Page() {
  return (
    <>
      <PageHead title="Sobre nós" />
      <div className="wrap max-w-3xl space-y-5 py-16 text-xl leading-relaxed">
        <p>A JRauto nasceu com o objetivo de tornar a manutenção automóvel mais simples e conveniente.</p>
        <p className="text-neutral-300">Levamos os serviços de manutenção até ao cliente, proporcionando uma experiência prática, personalizada e transparente.</p>
        <p className="text-neutral-300">Trabalhamos com atenção a cada veículo, apresentando sempre um orçamento antes da intervenção.</p>
        <p className="text-neutral-300">Operamos nos distritos de Lisboa e Setúbal.</p>
      </div>
      <Steps /><Why /><Cta />
    </>
  );
}
