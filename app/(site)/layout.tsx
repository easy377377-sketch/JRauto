import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Icon from "@/components/Icon";
import { getServices, getSettings, siteUrl } from "@/lib/data";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [settings, services] = await Promise.all([getSettings(), getServices()]);
  const ld = {
    "@context": "https://schema.org", "@type": "AutoRepair", name: "JRauto", slogan: "A mecânica vai até si.",
    description: "Serviço automóvel ao domicílio.", url: siteUrl(), telephone: `+351${settings.phone}`, email: settings.email,
    image: `${siteUrl()}/img/og.jpg`, logo: `${siteUrl()}/img/logo-original.png`,
    areaServed: ["Distrito de Lisboa", "Distrito de Setúbal"].map((name) => ({ "@type": "AdministrativeArea", name })),
    makesOffer: services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.name } })),
  };
  return (
    <>
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-red focus:p-3">Saltar para o conteúdo</a>
      <Header />
      {settings.notice && <p className="bg-red px-5 py-2 text-center text-sm font-medium">{settings.notice}</p>}
      <main id="conteudo">{children}</main>
      <Footer settings={settings} services={services} />
      <a href="/whatsapp" target="_blank" rel="noopener" aria-label="Falar connosco pelo WhatsApp" title="Falar connosco pelo WhatsApp"
        className="fixed right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-30 grid size-14 place-items-center rounded-full bg-[#1faa53] shadow-lg shadow-black/60 transition-transform hover:scale-105">
        <Icon name="chat" className="size-8" />
      </a>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
    </>
  );
}
