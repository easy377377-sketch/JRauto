import Legal, { Identity } from "@/components/Legal";
import { getSettings } from "@/lib/data";

export const metadata = { title: "Política de privacidade", alternates: { canonical: "/privacidade" } };

export default async function Page() {
  const s = await getSettings();
  return (
    <Legal title="Política de privacidade">
      <h2>Responsável pelo tratamento</h2><Identity s={s} />
      <h2>Que dados recolhemos</h2>
      <ul>
        <li>Orçamentos: nome, telemóvel, email, distrito, localidade, dados do veículo (incluindo matrícula, se a indicar), serviços, descrição e fotografias.</li>
        <li>Marcações: nome, telemóvel, email (opcional), local, veículo, serviço, data e horário preferidos e observações.</li>
        <li>Contacto: nome, email, telefone (opcional) e mensagem.</li>
        <li>Segurança: um código derivado do endereço IP, guardado no máximo cerca de um dia, para limitar envios abusivos.</li>
      </ul>
      <p>Evite enviar fotografias com pessoas ou documentos. Os dados de localização incluídos nas fotografias são removidos.</p>
      <h2>Para quê e com que fundamento</h2>
      <p>Para responder ao seu pedido, preparar orçamentos e agendar serviços (diligências pré-contratuais e execução de contrato), cumprir obrigações legais e proteger o site contra abusos (interesse legítimo). Não vendemos dados nem os usamos para publicidade.</p>
      <h2>Quem os trata por nossa conta</h2>
      <p>Os fornecedores de alojamento do site, de base de dados e de email, apenas na medida necessária para o funcionamento do serviço. Se algum tratar dados fora do Espaço Económico Europeu, a transferência tem de assentar nas garantias previstas no RGPD. Se usar o WhatsApp, aplica-se também a política de privacidade desse serviço.</p>
      <h2>Durante quanto tempo</h2>
      <p>Pedidos que não resultem em serviço: até 12 meses. Dados de serviços realizados: durante os prazos exigidos por lei, nomeadamente fiscais e de garantia.</p>
      <h2>Os seus direitos</h2>
      <p>Pode pedir acesso, retificação, apagamento, limitação, portabilidade ou opor-se ao tratamento, escrevendo para <a href={`mailto:${s.email}`}>{s.email}</a>. Pode também reclamar junto da Comissão Nacional de Proteção de Dados (<a href="https://www.cnpd.pt" target="_blank" rel="noopener">cnpd.pt</a>).</p>
    </Legal>
  );
}
