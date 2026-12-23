import Legal, { Identity } from "@/components/Legal";
import { getSettings } from "@/lib/data";

export const metadata = { title: "Termos e condições", alternates: { canonical: "/termos" } };

export default async function Page() {
  const s = await getSettings();
  return (
    <Legal title="Termos e condições">
      <h2>Identificação</h2><Identity s={s} />
      <h2>O site</h2><p>Este site apresenta os serviços da JRauto e permite enviar pedidos de orçamento, de marcação e mensagens. Enviar um pedido não cria, por si só, qualquer contrato.</p>
      <h2>Orçamentos</h2><p>O orçamento é apresentado antes da intervenção, após avaliação do pedido. A intervenção só avança depois de o cliente o aceitar. Se forem detetadas necessidades adicionais, são comunicadas antes de serem executadas.</p>
      <h2>Marcações</h2><p>A data e o horário indicados são preferências e só ficam confirmados após validação pela JRauto.</p>
      <h2>Disponibilidade</h2><p>Os serviços são prestados nos distritos de Lisboa e Setúbal, sujeitos a avaliação prévia, disponibilidade e condições do local.</p>
      <h2>Direitos do consumidor</h2><p>Nada nestes termos limita os direitos previstos na lei portuguesa, incluindo os relativos a garantias.</p>
      <h2>Reclamações e resolução de litígios</h2>
      <p>Pode reclamar através do <a href="https://www.livroreclamacoes.pt/Inicio/" target="_blank" rel="noopener">Livro de Reclamações Eletrónico</a>. Em caso de litígio de consumo, pode recorrer a uma entidade de resolução alternativa de litígios{s.ralEntity ? `: ${s.ralEntity}` : ""}. Lista disponível no <a href="https://www.consumidor.gov.pt" target="_blank" rel="noopener">Portal do Consumidor</a>.</p>
    </Legal>
  );
}
