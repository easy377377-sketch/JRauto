import { ContactForm } from "@/components/Forms";
import { PageHead } from "@/components/Sections";
import Icon from "@/components/Icon";
import { formatPhone } from "@/lib/content";
import { getSettings } from "@/lib/data";

export const metadata = { title: "Contactos", description: "Contacte a JRauto por telefone, SMS, WhatsApp ou email. Serviço ao domicílio em Lisboa e Setúbal.", alternates: { canonical: "/contactos" } };

export default async function Page() {
  const s = await getSettings();
  return (
    <>
      <PageHead title="Contactos" intro="Serviço ao domicílio nos distritos de Lisboa e Setúbal." />
      <div className="wrap grid gap-12 py-14 lg:grid-cols-2">
        <div className="space-y-4">
          <div className="card">
            <h2 className="text-metal">Telefone (chamadas e SMS)</h2>
            <p className="display my-2 text-5xl">{formatPhone(s.phone)}</p>
            <div className="flex flex-col gap-3 px-1 sm:flex-row">
              <a href={`tel:+351${s.phone}`} className="btn btn-red"><Icon name="phone" className="size-5" />Ligar agora</a>
              <a href={`sms:+351${s.phone}`} className="btn btn-line">Enviar SMS</a>
            </div>
          </div>
          <div className="card">
            <h2 className="text-metal">Email</h2>
            <p className="my-2 text-xl break-all">{s.email}</p>
            <a href={`mailto:${s.email}`} className="btn btn-line"><Icon name="mail" className="size-5" />Enviar email</a>
          </div>
          <div className="card">
            <h2 className="mb-3 text-metal">WhatsApp</h2>
            <a href="/whatsapp" target="_blank" rel="noopener" className="btn btn-line"><Icon name="chat" className="size-5" />Falar connosco pelo WhatsApp</a>
          </div>
        </div>
        <div><h2 className="h2 mb-6">Envie uma mensagem</h2><ContactForm /></div>
      </div>
    </>
  );
}
