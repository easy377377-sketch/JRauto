import { PageHead } from "./Sections";
import { formatPhone, type Settings } from "@/lib/content";

export default function Legal({ title, children }: { title: string; children: React.ReactNode }) {
  return (<><PageHead title={title} /><div className="wrap prose-legal max-w-3xl py-12">{children}</div></>);
}

export function Identity({ s }: { s: Settings }) {
  return (
    <p>
      {s.legalName || "JRauto"}{s.nif && `, NIF ${s.nif}`}{s.address && `, ${s.address}`}.<br />
      Email: <a href={`mailto:${s.email}`}>{s.email}</a>. Telefone: {formatPhone(s.phone)}.
    </p>
  );
}
