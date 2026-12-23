import { QuoteForm } from "@/components/Forms";
import { PageHead } from "@/components/Sections";
import { getServices } from "@/lib/data";

export const metadata = { title: "Pedir orçamento", description: "Peça um orçamento para manutenção automóvel ao domicílio em Lisboa e Setúbal.", alternates: { canonical: "/orcamento" } };

export default async function Page({ searchParams }: { searchParams: Promise<{ servico?: string }> }) {
  const { servico } = await searchParams;
  const services = await getServices();
  return (
    <>
      <PageHead title="Pedir orçamento" intro="Diga-nos que carro tem e o que precisa. Recebe o orçamento antes de qualquer intervenção." />
      <div className="wrap max-w-3xl py-14"><QuoteForm key={servico ?? ""} services={services.map((s) => s.name)} preselected={servico} /></div>
    </>
  );
}
