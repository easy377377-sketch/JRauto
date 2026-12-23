import { Cta, PageHead, ServiceGrid } from "@/components/Sections";
import { getServices } from "@/lib/data";

export const metadata = { title: "Serviços: óleo, filtros e travões ao domicílio", description: "Mudança de óleo e filtros, líquidos, discos e pastilhas de travão, escovas, manutenção e diagnóstico básico ao domicílio em Lisboa e Setúbal.", alternates: { canonical: "/servicos" } };

export default async function Page() {
  return (
    <>
      <PageHead title="Serviços" intro="Todos os serviços estão sujeitos a avaliação prévia e disponibilidade. O valor é sempre comunicado no orçamento, antes da intervenção." />
      <div className="wrap py-16"><ServiceGrid services={await getServices()} /></div>
      <Cta />
    </>
  );
}
