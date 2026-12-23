"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { DISTRICTS, TIME_SLOTS } from "@/lib/content";

type State = { status: "idle" | "sending" } | { status: "ok"; ref: string } | { status: "error"; error: string };

function useSubmit(url: string, prepare?: (f: FormData) => Promise<void>) {
  const [state, set] = useState<State>({ status: "idle" });
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    set({ status: "sending" });
    try {
      await prepare?.(data);
      const res = await fetch(url, { method: "POST", body: data });
      const json = await res.json();
      set(json.ok ? { status: "ok", ref: json.ref } : { status: "error", error: json.error });
    } catch {
      set({ status: "error", error: "Não foi possível enviar. Verifique a ligação à internet e tente novamente." });
    }
  }
  return { state, onSubmit };
}

function Done({ refCode, title, text }: { refCode: string; title: string; text: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => { ref.current?.focus(); ref.current?.scrollIntoView({ block: "center" }); }, []);
  return (
    <div ref={ref} tabIndex={-1} role="status" className="card border-red text-center">
      <h2 className="h2">{title}</h2>
      <p className="mt-5 text-metal">Número de referência</p>
      <p className="mt-1 text-2xl font-bold tracking-wide select-all">{refCode}</p>
      <p className="mx-auto mt-4 max-w-md text-neutral-300">{text}</p>
      <Link href="/" className="btn btn-line mt-6">Voltar ao início</Link>
    </div>
  );
}

type F = React.InputHTMLAttributes<HTMLInputElement> & { label: string; name: string };
const Field = ({ label, ...p }: F) => (
  <label className="block"><span className="label">{label}{p.required ? " *" : ""}</span><input className="field" {...p} /></label>
);
const District = () => (
  <label className="block"><span className="label">Distrito *</span>
    <select name="district" required defaultValue="" className="field"><option value="" disabled>Escolha</option>{DISTRICTS.map((d) => <option key={d}>{d}</option>)}</select>
  </label>
);
const Honeypot = () => (
  <div aria-hidden="true" className="absolute -left-[9999px]"><label>Não preencher<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
);
const Consent = () => (
  <label className="flex cursor-pointer gap-3 text-sm text-neutral-300">
    <input type="checkbox" name="consent" required className="mt-0.5 size-5 shrink-0 accent-red" />
    <span>Li a <Link href="/privacidade" target="_blank" className="underline">Política de Privacidade</Link> e aceito que a JRauto use estes dados para responder ao meu pedido. *</span>
  </label>
);
const Submit = ({ state, children }: { state: State; children: string }) => (
  <>
    {state.status === "error" && <p role="alert" className="border-l-4 border-red bg-red/10 p-4">{state.error}</p>}
    <button type="submit" disabled={state.status === "sending"} className="btn btn-red w-full">{state.status === "sending" ? "A enviar…" : children}</button>
  </>
);

/** Reduz as fotografias no telemóvel antes de enviar (envio mais rápido e dentro do limite do servidor). */
async function shrink(file: File): Promise<File> {
  const bmp = await createImageBitmap(file);
  const scale = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
  const c = document.createElement("canvas");
  c.width = Math.round(bmp.width * scale); c.height = Math.round(bmp.height * scale);
  c.getContext("2d")!.drawImage(bmp, 0, 0, c.width, c.height);
  const blob = await new Promise<Blob | null>((r) => c.toBlob(r, "image/jpeg", 0.8));
  return blob ? new File([blob], "foto.jpg", { type: "image/jpeg" }) : file;
}

export function QuoteForm({ services, preselected }: { services: string[]; preselected?: string }) {
  const [fileError, setFileError] = useState("");
  const { state, onSubmit } = useSubmit("/api/orcamento", async (data) => {
    // lê diretamente do campo, para não perder fotografias escolhidas antes de a página acabar de carregar
    const files = data.getAll("picker").filter((f): f is File => f instanceof File && f.size > 0).slice(0, 5);
    data.delete("picker");
    for (const f of files) data.append("photos", await shrink(f).catch(() => f));
  });
  if (state.status === "ok") return <Done refCode={state.ref} title="Pedido recebido" text="Guarde a referência. A JRauto vai analisar o pedido e contactá-lo com o orçamento." />;
  return (
    <form method="post" onSubmit={onSubmit} className="space-y-10">
      <Honeypot />
      <fieldset><legend className="legend">Os seus dados</legend>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Nome completo" name="name" required autoComplete="name" />
          <Field label="Número de telemóvel" name="phone" type="tel" required autoComplete="tel" inputMode="tel" />
          <Field label="Email" name="email" type="email" required autoComplete="email" />
          <District />
          <Field label="Localidade" name="locality" required autoComplete="address-level2" />
        </div>
      </fieldset>
      <fieldset><legend className="legend">O seu automóvel</legend>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Marca" name="brand" required />
          <Field label="Modelo" name="model" required />
          <Field label="Ano" name="year" type="number" inputMode="numeric" min={1950} max={new Date().getFullYear() + 1} required />
          <Field label="Motorização" name="engine" required placeholder="Ex.: 2.0 diesel" />
          <Field label="Matrícula (opcional)" name="plate" maxLength={12} autoCapitalize="characters" />
        </div>
      </fieldset>
      <fieldset><legend className="legend">O serviço</legend>
        <p className="label">Serviços pretendidos (pode escolher vários) *</p>
        <div className="mb-5 grid gap-2 sm:grid-cols-2">
          {services.map((s) => (
            <label key={s} className="flex min-h-12 cursor-pointer items-center gap-3 border border-line px-3 py-2 has-checked:border-red has-checked:bg-red/10">
              <input type="checkbox" name="services" value={s} defaultChecked={s === preselected} className="size-5 shrink-0 accent-red" />{s}
            </label>
          ))}
        </div>
        <label className="block"><span className="label">Descrição do problema ou trabalho *</span>
          <textarea name="description" required minLength={10} maxLength={2000} rows={5} className="field" />
        </label>
        <label className="mt-5 block"><span className="label">Fotografias (opcional, até 5)</span>
          <input type="file" name="picker" accept="image/jpeg,image/png,image/webp" multiple className="field file:mr-3 file:border-0 file:bg-red file:px-3 file:py-1.5 file:text-white"
            onChange={(e) => {
              setFileError((e.target.files?.length ?? 0) > 5 ? "Só serão enviadas as primeiras 5 fotografias." : "");
            }} />
        </label>
        {fileError && <p role="alert" className="mt-2 text-sm">{fileError}</p>}
      </fieldset>
      <Consent />
      <Submit state={state}>Enviar pedido de orçamento</Submit>
    </form>
  );
}

export function BookingForm({ services, today }: { services: string[]; today: string }) {
  const { state, onSubmit } = useSubmit("/api/marcacao");
  if (state.status === "ok") return <Done refCode={state.ref} title="Aguarda confirmação" text="Recebemos o seu pedido de marcação. A data e o horário ainda NÃO estão confirmados: a JRauto vai contactá-lo para validar." />;
  return (
    <form method="post" onSubmit={onSubmit} className="space-y-5">
      <Honeypot />
      <p className="border-l-4 border-red bg-red/10 p-4"><strong>Isto é um pedido, não uma marcação confirmada.</strong> A data e o horário só ficam confirmados após validação da JRauto.</p>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Nome" name="name" required autoComplete="name" />
        <Field label="Número de telemóvel" name="phone" type="tel" required autoComplete="tel" />
        <Field label="Email (opcional)" name="email" type="email" autoComplete="email" />
        <label className="block"><span className="label">Serviço pretendido *</span>
          <select name="service" required defaultValue="" className="field"><option value="" disabled>Escolha</option>{services.map((s) => <option key={s}>{s}</option>)}</select>
        </label>
        <Field label="Veículo (marca, modelo, ano)" name="vehicle" required />
        <District />
        <Field label="Localidade" name="locality" required autoComplete="address-level2" />
        <Field label="Data preferencial" name="date" type="date" min={today} required />
        <label className="block"><span className="label">Horário preferencial *</span>
          <select name="time" required className="field">{TIME_SLOTS.map((t) => <option key={t}>{t}</option>)}</select>
        </label>
      </div>
      <label className="block"><span className="label">Observações</span><textarea name="notes" rows={4} maxLength={1000} className="field" /></label>
      <Consent />
      <Submit state={state}>Pedir marcação</Submit>
    </form>
  );
}

export function ContactForm() {
  const { state, onSubmit } = useSubmit("/api/contacto");
  if (state.status === "ok") return <Done refCode={state.ref} title="Mensagem recebida" text="Obrigado. A JRauto vai responder-lhe assim que possível." />;
  return (
    <form method="post" onSubmit={onSubmit} className="space-y-4">
      <Honeypot />
      <Field label="Nome" name="name" required autoComplete="name" />
      <Field label="Email" name="email" type="email" required autoComplete="email" />
      <Field label="Telefone (opcional)" name="phone" type="tel" autoComplete="tel" />
      <label className="block"><span className="label">Mensagem *</span><textarea name="message" required minLength={10} maxLength={2000} rows={5} className="field" /></label>
      <Consent />
      <Submit state={state}>Enviar mensagem</Submit>
    </form>
  );
}
