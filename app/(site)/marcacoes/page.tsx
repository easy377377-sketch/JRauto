import { BookingForm } from "@/components/Forms";
import { PageHead } from "@/components/Sections";
import { getServices } from "@/lib/data";
import { todayLisbon } from "@/lib/validation";

export const metadata = { title: "Marcar serviço", description: "Peça a marcação de um serviço automóvel ao domicílio em Lisboa e Setúbal.", alternates: { canonical: "/marcacoes" } };

export default async function Page() {
  const services = await getServices();
  return (
    <>
      <PageHead title="Marcar serviço" intro="Indique quando e onde lhe dá mais jeito." />
      <div className="wrap max-w-3xl py-14"><BookingForm services={services.map((s) => s.name)} today={todayLisbon()} /></div>
    </>
  );
}
