import Link from "next/link";
import { getImageProps } from "next/image";
import { Cta, Financing, ServiceGrid, Steps, Why } from "@/components/Sections";
import { getServices, getSettings } from "@/lib/data";

export const metadata = { alternates: { canonical: "/" } };

export default async function Home() {
  const [services, settings] = await Promise.all([getServices(), getSettings()]);
  const { props: hero } = getImageProps({ src: "/img/hero.webp", alt: "BMW preto num ambiente escuro com fumo vermelho", width: 1592, height: 762, sizes: "(min-width: 1024px) 62vw, 100vw", priority: true, quality: 75 });
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="glow absolute top-1/4 right-0 h-2/3 w-2/3 bg-[radial-gradient(closest-side,rgb(229_9_20/.35),transparent)]" />
        <div className="relative mx-auto max-w-7xl lg:min-h-[620px]">
          <img {...hero} className="rise h-auto w-full [mask-image:linear-gradient(to_bottom,transparent,black_16%,black_68%,transparent),linear-gradient(to_right,transparent,black_18%,black_82%,transparent)] [mask-composite:intersect] lg:absolute lg:top-1/2 lg:right-0 lg:w-[66%] lg:-translate-y-1/2 lg:![animation:none]" />
          <div className="wrap relative -mt-6 pb-16 sm:-mt-16 lg:mt-0 lg:flex lg:min-h-[620px] lg:max-w-7xl lg:flex-col lg:justify-center lg:pb-0">
            <div className="lg:max-w-[36rem]">
              <p className="rise mb-4 inline-block border-l-4 border-red pl-3 font-medium text-neutral-200">Ao domicílio nos distritos de Lisboa e Setúbal</p>
              <h1 className="display rise text-[clamp(3.4rem,15vw,7.2rem)] [animation-delay:.08s]">A mecânica<br />vai até <span className="text-red">si.</span></h1>
              <p className="lead rise mt-5 max-w-md !text-neutral-300 [animation-delay:.16s]">Manutenção e assistência automóvel ao domicílio, com comodidade, confiança e preços competitivos.</p>
              <div className="rise mt-8 flex flex-col gap-3 px-1 [animation-delay:.24s] sm:flex-row">
                <Link href="/orcamento" className="btn btn-red">Pedir orçamento</Link>
                <Link href="/servicos" className="btn btn-line">Conhecer serviços</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-line py-20">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.3fr]">
          <h2 className="h2">Sobre a <span className="text-red">JRauto</span></h2>
          <div className="space-y-4">
            <p className="text-xl leading-relaxed">A JRauto nasceu com o objetivo de tornar a manutenção automóvel mais simples e conveniente.</p>
            <p className="lead">Levamos os serviços de manutenção até ao cliente, proporcionando uma experiência prática, personalizada e transparente.</p>
            <p className="lead">Trabalhamos com atenção a cada veículo, apresentando sempre um orçamento antes da intervenção.</p>
            <Link href="/sobre" className="inline-block py-2 underline decoration-red decoration-2 underline-offset-4">Saber mais sobre nós</Link>
          </div>
        </div>
      </section>

      <section className="wrap py-10 pb-20">
        <h2 className="h2 mb-10">Serviços disponíveis</h2>
        <ServiceGrid services={services} />
      </section>
      <Steps />
      <Why />
      <Financing s={settings} />
      <Cta />
    </>
  );
}
