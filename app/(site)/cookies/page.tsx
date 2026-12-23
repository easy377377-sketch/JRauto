import Legal from "@/components/Legal";

export const metadata = { title: "Política de cookies", alternates: { canonical: "/cookies" } };

export default function Page() {
  return (
    <Legal title="Política de cookies">
      <p>Este site não usa cookies de publicidade, de análise estatística nem de redes sociais. Por isso não apresenta um aviso de consentimento aos visitantes.</p>
      <h2>Cookie estritamente necessário</h2>
      <p><strong>jrauto_admin</strong>: só é criado quando o administrador inicia sessão na área privada. Dura no máximo 8 horas e não é usado para os visitantes.</p>
      <h2>Ligações externas</h2>
      <p>Ao abrir o WhatsApp ou o Livro de Reclamações passa a navegar em serviços de terceiros, com as suas próprias políticas.</p>
      <p>Se no futuro forem adicionadas ferramentas não essenciais, só serão ativadas com o seu consentimento e esta página será atualizada.</p>
    </Legal>
  );
}
