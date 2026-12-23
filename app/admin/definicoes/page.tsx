import { Shell } from "@/components/Admin";
import { requireAdmin } from "@/lib/auth";
import { getSettings } from "@/lib/data";
import type { Settings } from "@/lib/content";
import { saveSettings } from "../actions";

const ERR: Record<string, string> = { numero: "Número inválido (9 dígitos).", iguais: "O número de chamadas e o de WhatsApp têm de ser diferentes.", email: "Email inválido." };
const FIELDS: [keyof Settings, string, boolean?][] = [
  ["phone", "Telefone para chamadas e SMS (visível no site)"], ["whatsapp", "Número de WhatsApp (nunca é mostrado)"], ["email", "Email de contacto (visível no site)"],
  ["whatsappMessage", "Mensagem inicial do WhatsApp", true], ["notice", "Aviso no topo do site (opcional)"],
  ["legalName", "Nome legal do prestador"], ["nif", "NIF"], ["address", "Morada ou sede (para os textos legais)"], ["ralEntity", "Entidade de resolução de litígios"],
  ["financingPartner", "Financiamento: entidade parceira"], ["financingText", "Financiamento: condições e informação legal", true],
];

export default async function Page({ searchParams }: { searchParams: Promise<{ ok?: string; erro?: string }> }) {
  await requireAdmin();
  const s = await getSettings();
  const { ok, erro } = await searchParams;
  return (
    <Shell title="Definições">
      {ok && <p role="status" className="mb-4 border-l-4 border-green-500 p-3">Alterações guardadas.</p>}
      {erro && <p role="alert" className="mb-4 border-l-4 border-red p-3">{ERR[erro]}</p>}
      <form action={saveSettings} className="max-w-2xl space-y-4">
        {FIELDS.map(([k, label, area]) => (
          <label key={k} className="block"><span className="label">{label}</span>
            {area ? <textarea name={k} defaultValue={String(s[k])} rows={3} className="field" /> : <input name={k} defaultValue={String(s[k])} className="field" />}
          </label>
        ))}
        <label className="flex gap-3 text-sm"><input type="checkbox" name="financingEnabled" defaultChecked={s.financingEnabled} className="size-5 shrink-0 accent-red" />Mostrar a secção de pagamento faseado. Ative apenas com parceria estabelecida e requisitos legais cumpridos.</label>
        <p className="text-sm text-metal">O email que recebe as notificações e o acesso de administrador configuram-se nas variáveis de ambiente do alojamento.</p>
        <button className="btn btn-red">Guardar alterações</button>
      </form>
    </Shell>
  );
}
